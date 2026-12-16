import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import zlib from "node:zlib";

import axe from "axe-core";
import lighthouse from "lighthouse";
import pa11y from "pa11y";

const ROOT = process.cwd();
const OUT_DIR = path.resolve(ROOT, "out");
const CHROME_PATH =
  process.env.CHROME_PATH || "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".json": "application/json",
  ".xml": "application/xml; charset=utf-8",
  ".pdf": "application/pdf",
  ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json",
};

const COMPRESSIBLE_EXTS = new Set([
  ".html",
  ".js",
  ".css",
  ".svg",
  ".json",
  ".xml",
  ".txt",
  ".webmanifest",
]);

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
      let filePath = path.join(OUT_DIR, urlPath === "/" ? "index.html" : urlPath);
      if (fs.existsSync(filePath + ".html")) {
        filePath += ".html";
      } else if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, "index.html");
      }
      if (!fs.existsSync(filePath)) {
        res.writeHead(404);
        res.end("Not found");
        return;
      }
      const ext = path.extname(filePath);
      let contentType = MIME_TYPES[ext];
      if (
        !contentType &&
        ["opengraph-image", "icon", "apple-icon"].includes(path.basename(filePath))
      ) {
        contentType = "image/png";
      }
      const headers = {
        "Content-Type": contentType || "application/octet-stream",
        Vary: "Accept-Encoding",
      };
      const acceptEncoding = req.headers["accept-encoding"] || "";
      if (COMPRESSIBLE_EXTS.has(ext) && /\bgzip\b/.test(acceptEncoding)) {
        headers["Content-Encoding"] = "gzip";
        res.writeHead(200, headers);
        fs.createReadStream(filePath).pipe(zlib.createGzip()).pipe(res);
      } else {
        res.writeHead(200, headers);
        fs.createReadStream(filePath).pipe(res);
      }
    });
    server.listen(0, "127.0.0.1", () => {
      resolve({ server, port: server.address().port });
    });
  });
}

function launchChrome(userDataDir) {
  return new Promise((resolve, reject) => {
    const proc = spawn(
      CHROME_PATH,
      [
        "--headless=new",
        "--disable-gpu",
        "--no-first-run",
        "--no-default-browser-check",
        "--remote-debugging-port=0",
        `--user-data-dir=${userDataDir}`,
        "about:blank",
      ],
      { stdio: ["ignore", "pipe", "pipe"] }
    );
    let stderr = "";
    const onData = (chunk) => {
      stderr += chunk.toString();
      const match = stderr.match(/DevTools listening on ws:\/\/127\.0\.0\.1:(\d+)\//);
      if (match) {
        proc.stderr.off("data", onData);
        resolve({ proc, cdpPort: Number(match[1]) });
      }
    };
    proc.stderr.on("data", onData);
    proc.on("error", reject);
    setTimeout(() => reject(new Error("Chrome launch timeout: " + stderr)), 12000);
  });
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
  }
  connect() {
    return new Promise((resolve, reject) => {
      this.ws.addEventListener("open", resolve);
      this.ws.addEventListener("error", reject);
      this.ws.addEventListener("message", (evt) => {
        const msg = JSON.parse(evt.data.toString());
        if (msg.id && this.pending.has(msg.id)) {
          const { resolve, reject } = this.pending.get(msg.id);
          this.pending.delete(msg.id);
          if (msg.error) reject(new Error(msg.error.message));
          else resolve(msg.result);
        }
      });
    });
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async eval(expression) {
    const res = await this.send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (res.exceptionDetails) {
      throw new Error(JSON.stringify(res.exceptionDetails));
    }
    return res.result?.value;
  }
  close() {
    this.ws.close();
  }
}

async function runAxeOnRoute(cdp, url, darkMode) {
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: 1280,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await cdp.send("Page.navigate", { url });
  for (let i = 0; i < 40; i++) {
    if ((await cdp.eval("document.readyState")) === "complete") break;
    await new Promise((r) => setTimeout(r, 100));
  }
  await cdp.eval(`
    (async () => {
      document.documentElement.classList.toggle("dark", ${darkMode});
      document.querySelectorAll("[data-reveal]").forEach((el) => {
        el.setAttribute("data-revealed", "true");
        el.style.opacity = "1";
        el.style.transform = "none";
      });
      await new Promise((r) => setTimeout(r, 200));
    })()
  `);
  await cdp.eval(axe.source);
  const results = await cdp.eval(`
    window.axe.run(document, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] }
    })
  `);
  return {
    passes: results.passes.length,
    violations: results.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      description: v.description,
      nodes: v.nodes.slice(0, 5).map((n) => ({
        target: n.target,
        failureSummary: n.failureSummary,
      })),
    })),
  };
}

async function main() {
  if (!fs.existsSync(OUT_DIR)) {
    console.error("Error: out/ directory not found. Run npm run build first.");
    process.exit(1);
  }

  const { server, port } = await startStaticServer();
  const baseUrl = `http://127.0.0.1:${port}`;
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "quality-audit-"));
  const { proc, cdpPort } = await launchChrome(userDataDir);

  let cdp;
  try {
    // 1. Mobile Lighthouse on / and /projects/ml-predictive-pipeline
    const lhUrls = [`${baseUrl}/`, `${baseUrl}/projects/ml-predictive-pipeline`];
    const lighthouseResults = {};
    for (const url of lhUrls) {
      const runnerResult = await lighthouse(url, {
        port: cdpPort,
        output: "json",
        logLevel: "error",
        onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
        formFactor: "mobile",
        screenEmulation: {
          mobile: true,
          width: 390,
          height: 844,
          deviceScaleFactor: 2,
          disabled: false,
        },
      });
      const lhr = runnerResult.lhr;
      const scores = Object.fromEntries(
        Object.entries(lhr.categories).map(([k, v]) => [
          k,
          Math.round((v.score ?? 0) * 100),
        ])
      );
      const failingAudits = Object.values(lhr.audits)
        .filter(
          (a) =>
            a.score !== null &&
            a.score < 0.9 &&
            a.scoreDisplayMode !== "notApplicable" &&
            a.scoreDisplayMode !== "informative"
        )
        .map((a) => ({
          id: a.id,
          title: a.title,
          score: a.score,
          displayValue: a.displayValue,
        }));
      lighthouseResults[url.replace(baseUrl, "") || "/"] = { scores, failingAudits };
    }

    // 2. pa11y WCAG2AA (light + dark) on / and /projects/ml-predictive-pipeline
    const pa11yResults = {};
    for (const [key, url, dark] of [
      ["homeLight", `${baseUrl}/`, false],
      ["homeDark", `${baseUrl}/`, true],
      ["caseStudyLight", `${baseUrl}/projects/ml-predictive-pipeline`, false],
      ["caseStudyDark", `${baseUrl}/projects/ml-predictive-pipeline`, true],
    ]) {
      const res = await pa11y(url, {
        standard: "WCAG2AA",
        chromeLaunchConfig: {
          executablePath: CHROME_PATH,
          args: ["--no-sandbox"],
        },
        actions: dark ? ["click element button[aria-pressed]"] : [],
        wait: 400,
      });
      pa11yResults[key] = {
        issueCount: res.issues.length,
        issues: res.issues.slice(0, 10).map((i) => ({
          code: i.code,
          type: i.type,
          message: i.message,
          selector: i.selector,
        })),
      };
    }

    // 3. axe-core (light + dark) + responsive + reduced-motion via CDP
    const targets = await (await fetch(`http://127.0.0.1:${cdpPort}/json/list`)).json();
    cdp = new CDPClient(targets.find((t) => t.type === "page").webSocketDebuggerUrl);
    await cdp.connect();
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");

    const axeResults = {
      homeLight: await runAxeOnRoute(cdp, `${baseUrl}/`, false),
      homeDark: await runAxeOnRoute(cdp, `${baseUrl}/`, true),
      caseStudyLight: await runAxeOnRoute(
        cdp,
        `${baseUrl}/projects/ml-predictive-pipeline`,
        false
      ),
      caseStudyDark: await runAxeOnRoute(
        cdp,
        `${baseUrl}/projects/ml-predictive-pipeline`,
        true
      ),
    };

    // Responsive 320 / 768 / 1280
    const responsive = [];
    for (const width of [320, 768, 1280]) {
      await cdp.send("Emulation.setDeviceMetricsOverride", {
        width,
        height: 900,
        deviceScaleFactor: 1,
        mobile: false,
      });
      await cdp.send("Page.navigate", { url: `${baseUrl}/` });
      for (let i = 0; i < 40; i++) {
        if ((await cdp.eval("document.readyState")) === "complete") break;
        await new Promise((r) => setTimeout(r, 100));
      }
      await new Promise((r) => setTimeout(r, 250));
      responsive.push(
        await cdp.eval(`({
          width: window.innerWidth,
          scrollWidth: document.documentElement.scrollWidth,
          horizontalOverflow: document.documentElement.scrollWidth > window.innerWidth,
        })`)
      );
    }

    // Reduced-motion check
    await cdp.send("Emulation.setEmulatedMedia", {
      features: [{ name: "prefers-reduced-motion", value: "reduce" }],
    });
    await cdp.send("Page.navigate", { url: `${baseUrl}/` });
    for (let i = 0; i < 40; i++) {
      if ((await cdp.eval("document.readyState")) === "complete") break;
      await new Promise((r) => setTimeout(r, 100));
    }
    await new Promise((r) => setTimeout(r, 200));
    const reducedMotion = await cdp.eval(`({
      matches: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      htmlHasRevealReady: document.documentElement.classList.contains("reveal-ready"),
      allVisible: Array.from(document.querySelectorAll("[data-reveal]")).every(
        (el) => getComputedStyle(el).opacity === "1" && getComputedStyle(el).transform === "none"
      ),
    })`);

    // Keyboard navigation check (skip link + Tab order + focus-visible ring)
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1280,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await cdp.send("Page.navigate", { url: `${baseUrl}/` });
    for (let i = 0; i < 40; i++) {
      if ((await cdp.eval("document.readyState")) === "complete") break;
      await new Promise((r) => setTimeout(r, 100));
    }
    await new Promise((r) => setTimeout(r, 200));

    async function pressKey(key, code, windowsVirtualKeyCode, modifiers = 0) {
      await cdp.send("Input.dispatchKeyEvent", {
        type: "keyDown",
        key,
        code,
        windowsVirtualKeyCode,
        modifiers,
      });
      await cdp.send("Input.dispatchKeyEvent", {
        type: "keyUp",
        key,
        code,
        windowsVirtualKeyCode,
        modifiers,
      });
    }

    await pressKey("Tab", "Tab", 9);
    const skipFocused = await cdp.eval(`(() => {
      const el = document.activeElement;
      if (!el) return null;
      const cs = getComputedStyle(el);
      return {
        tag: el.tagName,
        text: el.textContent?.trim(),
        href: el.getAttribute("href"),
        focusVisible: el.matches(":focus-visible"),
        outlineStyle: cs.outlineStyle,
        outlineWidth: cs.outlineWidth,
      };
    })()`);

    await pressKey("Enter", "Enter", 13);
    await new Promise((r) => setTimeout(r, 100));
    const mainFocusedId = await cdp.eval("document.activeElement?.id ?? null");

    const tabStops = [];
    for (let i = 0; i < 12; i++) {
      await pressKey("Tab", "Tab", 9);
      tabStops.push(
        await cdp.eval(`(() => {
          const el = document.activeElement;
          if (!el) return null;
          const cs = getComputedStyle(el);
          return {
            tag: el.tagName,
            text: el.textContent?.trim().slice(0, 40) || el.getAttribute("aria-label") || "",
            focusVisible: el.matches(":focus-visible"),
            outlineStyle: cs.outlineStyle,
            outlineWidth: cs.outlineWidth,
          };
        })()`)
      );
    }

    // Shift+Tab backward traversal to confirm zero keyboard traps
    await pressKey("Tab", "Tab", 9, 8);
    const shiftTabTarget = await cdp.eval(
      'document.activeElement?.textContent?.trim().slice(0, 40) || document.activeElement?.getAttribute("aria-label") || null'
    );

    // Mobile drawer Escape test at 320px
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 320,
      height: 700,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await cdp.send("Page.navigate", { url: `${baseUrl}/` });
    for (let i = 0; i < 40; i++) {
      if ((await cdp.eval("document.readyState")) === "complete") break;
      await new Promise((r) => setTimeout(r, 100));
    }
    await new Promise((r) => setTimeout(r, 200));
    await cdp.eval(
      'document.querySelector("button[aria-controls=mobile-navigation]")?.click()'
    );
    await new Promise((r) => setTimeout(r, 100));
    const mobileFocusInsideMenu = await cdp.eval(
      'Boolean(document.querySelector("#mobile-navigation")?.contains(document.activeElement))'
    );
    await pressKey("Escape", "Escape", 27);
    await new Promise((r) => setTimeout(r, 100));
    const mobileMenuClosedAndReturned = await cdp.eval(`({
      menuOpen: Boolean(document.querySelector("#mobile-navigation")),
      focusReturnedToToggle:
        document.activeElement?.getAttribute("aria-controls") === "mobile-navigation",
    })`);

    const keyboard = {
      skipLinkFocused: skipFocused?.href === "#main-content",
      skipFocused,
      mainFocusedAfterEnter: mainFocusedId === "main-content",
      tabStopCount: tabStops.length,
      tabStops,
      allTabStopsHaveVisibleFocus: tabStops.every(
        (t) =>
          t && t.focusVisible && t.outlineStyle !== "none" && t.outlineWidth !== "0px"
      ),
      shiftTabMovedBackward:
        shiftTabTarget !== null && shiftTabTarget === tabStops[tabStops.length - 2]?.text,
      shiftTabTarget,
      mobileFocusInsideMenu,
      mobileMenuClosedAndReturned,
    };

    const summary = {
      lighthouseResults,
      pa11yResults,
      axeResults,
      responsive,
      reducedMotion,
      keyboard,
    };

    console.log(JSON.stringify(summary, null, 2));
  } finally {
    cdp?.close();
    proc.kill();
    server.close();
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {}
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
