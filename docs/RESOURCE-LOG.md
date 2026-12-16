# Resource Log

> **Hard rule:** Every library, font, icon set, tool, asset, and external reference MUST be logged here **before** installation or use.
> All npm dependencies must use exact pinned versions (no `^` or `~`) and must be stable releases at least 14 days old at the time of installation (verified against `2026-11-30`, cutoff `<= 2026-11-16`).

## Installed / Pinned Dependencies (Phase 1)

| Resource | Source / URL | Version | Licence | Used in (file paths) | Purpose | How it is used |
|---|---|---|---|---|---|---|
| `next` | https://www.npmjs.com/package/next | `16.4.6` (pub `2026-11-09`) | MIT | `package.json`, `next.config.ts`, `src/app/` | React framework with App Router and static export | Static site generation (`output: 'export'`) and routing |
| `react` | https://www.npmjs.com/package/react | `19.3.1` (pub `2026-10-14`) | MIT | `package.json`, `src/` | UI component library | Renders pages, layout wrappers, and interactive islands |
| `react-dom` | https://www.npmjs.com/package/react-dom | `19.3.1` (pub `2026-10-14`) | MIT | `package.json`, `src/` | DOM renderer for React | Hydrates static export bundles in browser |
| `typescript` | https://www.npmjs.com/package/typescript | `5.9.3` (pub `2025-09-30`) | Apache-2.0 | `package.json`, `tsconfig.json`, `src/`, `types/`, `content/` | Static type checker (`<6.0.0` for `eslint-config-next` peer compatibility) | Runs strict `tsc --noEmit` across app and content schemas |
| `@types/node` | https://www.npmjs.com/package/@types/node | `26.6.6` (pub `2026-10-28`) | MIT | `package.json`, `tsconfig.json` | TypeScript definitions for Node.js | Types build configs and Node scripts |
| `@types/react` | https://www.npmjs.com/package/@types/react | `19.3.0` (pub `2026-09-09`) | MIT | `package.json`, `src/` | TypeScript definitions for React | Strict typing for React 19 components |
| `@types/react-dom` | https://www.npmjs.com/package/@types/react-dom | `19.3.0` (pub `2026-09-09`) | MIT | `package.json`, `src/` | TypeScript definitions for React DOM | Types DOM mounting and refs |
| `eslint` | https://www.npmjs.com/package/eslint | `10.15.0` (pub `2026-11-13`) | MIT | `package.json`, `eslint.config.mjs` | Static JS/TS linter | Enforces Next.js, React, Hooks, and a11y rules |
| `eslint-config-next` | https://www.npmjs.com/package/eslint-config-next | `16.4.6` (pub `2026-11-09`) | MIT | `package.json`, `eslint.config.mjs` | Official Next.js ESLint preset | Configures Core Web Vitals, TypeScript, and React lint rules |
| `prettier` | https://www.npmjs.com/package/prettier | `3.10.1` (pub `2026-11-12`) | MIT | `package.json`, `.prettierrc` | Opinionated code formatter | Formats TS/TSX/CSS/JSON/MD consistently |
| `prettier-plugin-tailwindcss` | https://www.npmjs.com/package/prettier-plugin-tailwindcss | `0.8.1` (pub `2026-07-15`) | MIT | `package.json`, `.prettierrc` | Tailwind CSS class sorter | Sorts Tailwind utility classes canonically |
| `tailwindcss` | https://www.npmjs.com/package/tailwindcss | `4.3.5` (pub `2026-11-06`) | MIT | `package.json`, `src/app/globals.css` | Utility-first CSS framework | Maps CSS custom property tokens via `@theme` |
| `@tailwindcss/postcss` | https://www.npmjs.com/package/@tailwindcss/postcss | `4.3.5` (pub `2026-11-06`) | MIT | `package.json`, `postcss.config.mjs` | PostCSS plugin for Tailwind v4 | Compiles Tailwind CSS utilities during Next.js build |
| `geist` | https://www.npmjs.com/package/geist | `1.9.2` (pub `2026-11-06`) | OFL-1.1 | `package.json`, `src/app/layout.tsx` | Self-hosted `Geist` + `Geist Mono` fonts | Bundles sans & mono fonts locally with CSS font variables |
| `lucide-react` | https://www.npmjs.com/package/lucide-react | `1.73.0` (pub `2026-11-14`) | ISC | `package.json`, `src/components/` | Interface stroke icon library | Crisp UI icons (theme toggle, navigation, links) |
| `clsx` | https://www.npmjs.com/package/clsx | `2.1.1` (pub `2024-04-23`) | MIT | `package.json`, `src/lib/utils.ts` | Conditional className builder | Used inside `cn()` utility for shadcn/ui primitives |
| `tailwind-merge` | https://www.npmjs.com/package/tailwind-merge | `3.7.0` (pub `2026-09-12`) | MIT | `package.json`, `src/lib/utils.ts` | Tailwind utility conflict resolver | Merges Tailwind classes cleanly inside `cn()` |
| `class-variance-authority` | https://www.npmjs.com/package/class-variance-authority | `0.7.1` (pub `2024-11-26`) | Apache-2.0 | `package.json`, `src/components/ui/` | Component variant styling helper | Powers `buttonVariants` and `badgeVariants` |
| `@radix-ui/react-slot` | https://www.npmjs.com/package/@radix-ui/react-slot | `1.5.0` (pub `2026-10-12`) | MIT | `package.json`, `src/components/ui/button.tsx` | Radix Slot primitive | Enables `asChild` polymorphic composition in `Button` |
| `animejs` | https://www.npmjs.com/package/animejs | `4.5.0` (pub `2026-06-22`) | MIT | `package.json`, `src/lib/motion/`, `src/components/motion/` | Viewport reveal animation engine | Powers declarative `data-reveal` viewport reveals via ES modules `animate` and `stagger` |
| `devicons/devicon` (local curated SVGs) | https://github.com/devicons/devicon/tree/v2.18.0 | `2.18.0` (pub `2026-10-25`) | MIT | `public/icons/tech/*.svg`, `content/skills.ts`, `src/components/icons/tech-icon.tsx` | Technology logos in Skills section | Self-hosted monochrome `-plain.svg` files masked with `currentColor` for light/dark contrast and zero runtime CDN requests |
| `axe-core` | https://www.npmjs.com/package/axe-core | `4.14.1` (pub `2026-11-16`) | MPL-2.0 | `package.json`, `scripts/quality-audit.mjs` | Automated accessibility engine | Runs WCAG 2.0/2.1 AA rule checks across built static pages |
| `pa11y` | https://www.npmjs.com/package/pa11y | `10.0.0` (pub `2026-08-28`) | LGPL-3.0-only | `package.json`, `scripts/quality-audit.mjs` | Automated WCAG2AA page auditor | Verifies zero WCAG2AA errors on `/` and case-study pages |
| `lighthouse` | https://www.npmjs.com/package/lighthouse | `13.6.0` (pub `2026-10-27`) | Apache-2.0 | `package.json`, `scripts/quality-audit.mjs` | Mobile Performance, Accessibility, Best Practices, SEO audit | Verifies mobile Lighthouse scores >= 95 across all 4 categories |

## Planned Resources (Upcoming Phases — Not Yet Installed)

| Resource | Source / URL | Version | Licence | Used in (file paths) | Purpose | How it is used |
|---|---|---|---|---|---|---|
| *(None remaining — all planned stack dependencies pinned and logged)* | — | — | — | — | — | — |

## Design & Reference Sources

| Resource | Source / URL | Version | Licence | Used in (file paths) | Purpose | How it is used |
|---|---|---|---|---|---|---|
| `VoltAgent/awesome-design-md` (`design-md/vercel/DESIGN.md`) | https://raw.githubusercontent.com/VoltAgent/awesome-design-md/main/design-md/vercel/DESIGN.md | Upstream `main` (fetched `2026-11-30`) | MIT | `docs/DESIGN.md`, `src/app/globals.css` | Design system seed reference | Seeded surface ladder, Geist typography rules, and hairline elevation; adapted to single-accent neutral identity |
| Vercel Geist Design Principles | https://vercel.com/geist | N/A (reference) | N/A | `docs/DESIGN.md`, `src/app/globals.css` | Layout, spacing, and typography guidance | Guides 4px spacing grid, typographic scale, and editorial restraint |
| Schema.org `Person` Vocabulary | https://schema.org/Person | N/A (schema spec) | CC BY-SA 3.0 | `src/components/seo/json-ld-person.tsx` | Structured SEO identity markup | Serialized statically into `<script type="application/ld+json">` from `content/` |
| Local Placeholder Media & PDF Assets (self-authored) | Local repository (`public/`) | N/A | Repo MIT | `public/images/profile-placeholder.svg`, `public/images/projects/project-{one,two,three}-hero.svg`, `public/documents/resume-placeholder.pdf`, `public/favicon.ico` | Neutral placeholder media & favicon assets | Prevent 404s prior to owner data swap without any external stock downloads |
| Google Chrome (local headless binary) | https://www.google.com/chrome/ | Local host install | Proprietary (local dev tool only) | `scripts/quality-audit.mjs` | Local headless browser runner | Used only during `npm run quality:audit` by Lighthouse, pa11y, and axe-core; not bundled or deployed |
