import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const CONTENT_DIR = path.resolve(process.cwd(), "content");
const PLACEHOLDER_REGEX = /\[PLACEHOLDER(?::\s*([^\]]+))?\]/g;

/**
 * Audit all .ts files under `content/` for placeholder patterns.
 */
function scanContentFiles() {
  if (!fs.existsSync(CONTENT_DIR)) {
    console.error(`Error: Content directory not found at ${CONTENT_DIR}`);
    process.exit(1);
  }

  const files = fs
    .readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith(".ts"))
    .sort();

  console.log("\n=======================================================");
  console.log("            CONTENT LAYER PLACEHOLDER AUDIT            ");
  console.log("=======================================================\n");

  let totalPlaceholders = 0;
  const auditReport = [];

  for (const file of files) {
    const filePath = path.join(CONTENT_DIR, file);
    const content = fs.readFileSync(filePath, "utf-8");
    const lines = content.split(/\r?\n/);

    const occurrences = [];

    lines.forEach((lineText, index) => {
      let match;
      while ((match = PLACEHOLDER_REGEX.exec(lineText)) !== null) {
        occurrences.push({
          line: index + 1,
          description: match[1]?.trim() || "Unspecified Placeholder",
          context: lineText.trim(),
        });
        totalPlaceholders++;
      }
    });

    auditReport.push({
      file,
      count: occurrences.length,
      occurrences,
    });
  }

  for (const report of auditReport) {
    const statusIcon = report.count === 0 ? "✓ [READY]" : `⚠ [${report.count} TO FILL]`;
    console.log(`${statusIcon} content/${report.file}`);

    if (report.count > 0) {
      for (const item of report.occurrences) {
        console.log(
          `    Line ${item.line.toString().padStart(3, " ")}: ${item.description}`
        );
      }
      console.log("");
    }
  }

  console.log("-------------------------------------------------------");
  if (totalPlaceholders === 0) {
    console.log("🎉 All placeholder content has been replaced with real data!");
    console.log("The content layer is 100% production-ready.\n");
  } else {
    console.log(
      `Summary: Found ${totalPlaceholders} remaining placeholder(s) across content/ files.`
    );
    console.log("Replace all entries above with real information before final launch.\n");
  }

  return { totalPlaceholders, auditReport };
}

scanContentFiles();
