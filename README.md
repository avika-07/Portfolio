# Career Portfolio Website

A clean, typographic, static-first career portfolio built for an aspiring **AI/ML & Software Engineering** undergraduate (BCA). All personal information, projects, skills, education, certifications, and metadata live strictly inside typed TypeScript files under `content/`, allowing the owner to update any section—or add new projects and sections—without modifying UI components.

---

## Key Features

- **Data-Driven Content Layer (`content/` + `types/content.ts`):** Zero hardcoded personal data in components. Includes `npm run content:check` to scan for remaining `[PLACEHOLDER]` markers before launch.
- **Static Case Studies (`/projects/[slug]`):** Pre-rendered at build time via `generateStaticParams()`, featuring category filters (`All`, `AI / ML`, `Web`, `Data`, `Software`) that scale cleanly from 1 to 15+ projects and automatically hide empty optional fields.
- **Section Registry (`content/site.config.ts` & `src/lib/sections.ts`):** Enable, disable (e.g., `notes` off by default, `experience` with a clean empty state), or reorder sections from config.
- **Progressive-Enhancement Motion (`animejs` v4):** Attribute-driven `data-reveal` animations powered by `IntersectionObserver`, `MutationObserver`, and route-change re-scans. Content remains 100% visible with JavaScript disabled or `prefers-reduced-motion: reduce` active, with `CLS = 0`.
- **Light & Dark Design System:** Neutral Geist-inspired surface hierarchy with a single accent colour (`#005fcc` light / `#60a5fa` dark), flash-free theme persistence, and WCAG 2.1 AA contrast across both themes.
- **Zero Runtime Third-Party Requests:** Self-hosted `Geist` / `Geist Mono` fonts (`geist`), local monochrome Devicon SVGs, static Open Graph image, `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, favicon set, and Schema.org `Person` JSON-LD.

---

## Tech Stack

| Area                 | Choice                                                                                                         |
| :------------------- | :------------------------------------------------------------------------------------------------------------- |
| Framework            | Next.js `16.4.6` (App Router, `output: "export"`) + React `19.3.1` + strict TypeScript `5.9.3`                 |
| Styling & Primitives | Tailwind CSS `4.3.5` + CSS design tokens + shadcn/ui (`@radix-ui/react-slot`, `clsx`, `tailwind-merge`, `cva`) |
| Fonts & Icons        | `geist` (Geist Sans + Geist Mono), `lucide-react` (UI), self-hosted `devicons/devicon@2.18.0` SVGs             |
| Motion               | `animejs` `4.5.0` (dynamic ES module import via `src/lib/motion/reveal.ts`)                                    |
| Quality & Auditing   | ESLint `10.15.0`, Prettier `3.10.1`, `axe-core` `4.14.1`, `pa11y` `10.0.0`, `lighthouse` `13.6.0`              |

_(All dependency versions are exact-pinned in `package.json` and documented in [docs/RESOURCE-LOG.md](docs/RESOURCE-LOG.md).)_

---

## Quick Start

### Prerequisites

- **Node.js** `20.x` or `22.x` LTS (or newer)
- **npm** (bundled with Node.js)

### Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start local dev server
npm run dev
```

Open `http://localhost:3000` in your browser.

### Available Scripts

| Command                                   | Purpose                                                                                                                                                      |
| :---------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`                             | Start Next.js local development server                                                                                                                       |
| `npm run build`                           | Build static export bundle into `out/` (`next build --webpack`)                                                                                              |
| `npm run content:check`                   | Scan `content/` for remaining `[PLACEHOLDER]` items and print a checklist                                                                                    |
| `npm run lint`                            | Run ESLint across all workspace files                                                                                                                        |
| `npm run type-check`                      | Run strict TypeScript checking (`tsc --noEmit`)                                                                                                              |
| `npm run format` / `npm run format:check` | Format or verify formatting with Prettier + Tailwind class sorting                                                                                           |
| `npm run quality:audit`                   | Run mobile Lighthouse, `pa11y` (light/dark), `axe-core` (light/dark), 320/768/1280px overflow, reduced-motion, and keyboard navigation checks against `out/` |

---

## Folder Structure

```text
├── content/          # All editable career data & site config (start here!)
├── docs/             # Owner guide, deployment guide, architecture, decisions, logs
├── public/           # Local images, resume PDF, self-hosted tech SVG icons, favicon.ico
├── scripts/          # content-check.mjs & quality-audit.mjs
├── src/
│   ├── app/          # Next.js App Router pages, metadata assets, global CSS tokens
│   ├── components/   # Layout, motion, section, project, SEO, and UI primitives
│   └── lib/          # Section registry, SEO helpers, motion reveal controller, cn()
├── types/            # Strict TypeScript definitions for all content/* files
├── next.config.ts    # Static export (output: "export", images.unoptimized: true)
└── package.json      # Exact pinned dependencies and scripts
```

---

## Documentation & Guides

- **Replacing placeholders & maintaining your site (non-developer guide):** [docs/CONTENT-GUIDE.md](docs/CONTENT-GUIDE.md)
- **Publishing to Vercel or Cloudflare Pages (with your own repo & domain):** [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
- **Architecture & design system:** [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [docs/DESIGN.md](docs/DESIGN.md)
- **Project tracking logs:** [docs/PROGRESS.md](docs/PROGRESS.md), [docs/DECISIONS.md](docs/DECISIONS.md), [docs/RESOURCE-LOG.md](docs/RESOURCE-LOG.md), [docs/FILE-MAP.md](docs/FILE-MAP.md), [docs/CHANGELOG.md](docs/CHANGELOG.md)
