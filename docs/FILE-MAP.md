# File Map

> Every file created in this repository must be listed here with its purpose and originating task.

| Path | Purpose | Created in task |
|---|---|---|
| `.gitignore` | Git ignore rules for Node, Next.js static export (`out/`), reports, and editor files | Task 0.1 |
| `docs/PROGRESS.md` | Phase and task checklist with status, dates, commit hashes, and verification evidence | Task 0.1 |
| `docs/DECISIONS.md` | Architecture and design decision log with alternatives, rationale, and sources | Task 0.1 |
| `docs/RESOURCE-LOG.md` | Complete inventory of libraries, fonts, icon sets, tools, assets, and references | Task 0.1 |
| `docs/FILE-MAP.md` | Registry of every file in the repository and the task that created it | Task 0.1 |
| `docs/CHANGELOG.md` | Chronological log of repository additions, changes, and removals | Task 0.1 |
| `docs/ARCHITECTURE.md` | System architecture, folder layout, content flow, section registry, and motion engine | Task 0.1 |
| `docs/DESIGN.md` | Design tokens, visual rules, light/dark palette, typography, and provenance | Task 0.1 (seeded & adapted in Phase 1) |
| `docs/CONTENT-GUIDE.md` | Owner-friendly guide for editing content, adding projects/sections, and checking placeholders | Task 0.1 (finalized in Phase 8) |
| `package.json` | Project manifest with exact pinned dependencies and verification scripts | Task 1.2 |
| `package-lock.json` | Deterministic npm lockfile for pinned dependencies | Task 1.2 |
| `tsconfig.json` | Strict TypeScript configuration (`strict`, `noUncheckedIndexedAccess`, path aliases) | Task 1.2 |
| `next.config.ts` | Next.js configuration with `output: "export"` and `images: { unoptimized: true }` | Task 1.2 |
| `eslint.config.mjs` | Flat ESLint configuration using `eslint-config-next` core-web-vitals and typescript rules | Task 1.2 |
| `.prettierrc` | Prettier code formatting configuration | Task 1.2 |
| `.prettierignore` | Paths excluded from Prettier formatting checks | Task 1.2 |
| `src/app/layout.tsx` | Root App Router layout component | Task 1.2 |
| `src/app/page.tsx` | Root home page entry component | Task 1.2 |
| `postcss.config.mjs` | PostCSS config for Tailwind CSS v4 | Task 1.3 |
| `src/app/globals.css` | Tailwind v4 import, design token CSS variables, theme layer | Task 1.3 |
| `components.json` | shadcn/ui configuration schema for project paths and style | Task 1.4 |
| `src/lib/utils.ts` | Classname merging helper `cn()` via `clsx` and `tailwind-merge` | Task 1.4 |
| `src/components/ui/button.tsx` | shadcn/ui Button primitive with `@radix-ui/react-slot` | Task 1.4 |
| `src/components/ui/badge.tsx` | shadcn/ui Badge / Tag primitive with token variants | Task 1.4 |
| `src/components/ui/card.tsx` | shadcn/ui Card primitive with token surfaces and borders | Task 1.4 |
| `types/content.ts` | Strict TypeScript schema interfaces for all content modules | Task 2.1 |
| `content/site.config.ts` | Global site metadata, theme accent tokens, and section registry ordering | Task 2.1 |
| `content/profile.ts` | Candidate career profile, bio paragraphs, photo path, location, and resume | Task 2.1 |
| `content/projects.ts` | Projects array with full case study schemas (problem, stack, results, learnings) | Task 2.1 |
| `content/skills.ts` | Grouped technical competencies (ML/Data, Software, Tools) without proficiency bars | Task 2.1 |
| `content/learning.ts` | Currently learning / active technical exploration strip data | Task 2.1 |
| `content/education.ts` | Academic degrees, BCA semester details, coursework, and honors | Task 2.1 |
| `content/experience.ts` | Industry / internship experience with dedicated empty-state schema | Task 2.1 |
| `content/certifications.ts` | Verified certifications and course credentials | Task 2.1 |
| `content/achievements.ts` | Technical achievements, hackathons, and honors | Task 2.1 |
| `content/notes.ts` | Technical writings / engineering notes schema (disabled by default) | Task 2.1 |
| `content/contact.ts` | Contact methods, availability note, email, and social profiles | Task 2.1 |
| `scripts/content-check.mjs` | Automated audit script scanning `content/` for `[PLACEHOLDER]` tags | Task 2.2 |
| `src/lib/motion/reveal.ts` | anime.js v4 reveal engine, IntersectionObserver, MutationObserver & reduced-motion | Task 3.1 |
| `src/components/motion/motion-provider.tsx` | Client MotionProvider mounting RevealController and route navigation re-scan | Task 3.1 |
| `src/components/layout/section.tsx` | Reusable `<Section>` wrapper wiring layout grid and zero-code `data-reveal` attributes | Task 3.2 |
| `src/components/layout/container.tsx` | Centered responsive `<Container>` wrapper (`narrow`, `default`, `wide` widths) | Task 4.1 |
| `src/components/ui/tag.tsx` | Monospace `<Tag>` pill primitive wired to surface, border, and accent tokens | Task 4.1 |
| `src/components/layout/theme-toggle.tsx` | Accessible light/dark `<ThemeToggle>` synced with `localStorage` and `.dark` class | Task 4.2 |
| `src/components/icons/social-icon.tsx` | Shared stroke social icon component (`github`, `linkedin`, `mail`, fallback) | Task 4.3 |
| `src/components/layout/header.tsx` | Sticky navigation `<Header>` with config-driven links and accessible mobile drawer | Task 4.3 |
| `src/components/layout/footer.tsx` | Config-driven `<Footer>` with quick section links, social links, and back-to-top anchor | Task 4.3 |
| `public/icons/tech/cplusplus.svg` | Self-hosted monochrome `devicons/devicon@2.18.0` SVG logo for C / C++ | Task 5.1 |
| `public/icons/tech/git.svg` | Self-hosted monochrome `devicons/devicon@2.18.0` SVG logo for Git | Task 5.1 |
| `public/icons/tech/html5.svg` | Self-hosted monochrome `devicons/devicon@2.18.0` SVG logo for HTML5 | Task 5.1 |
| `public/icons/tech/java.svg` | Self-hosted monochrome `devicons/devicon@2.18.0` SVG logo for Java | Task 5.1 |
| `public/icons/tech/jupyter.svg` | Self-hosted monochrome `devicons/devicon@2.18.0` SVG logo for Jupyter | Task 5.1 |
| `public/icons/tech/linux.svg` | Self-hosted monochrome `devicons/devicon@2.18.0` SVG logo for Linux | Task 5.1 |
| `public/icons/tech/matplotlib.svg` | Self-hosted monochrome `devicons/devicon@2.18.0` SVG logo for Matplotlib | Task 5.1 |
| `public/icons/tech/numpy.svg` | Self-hosted monochrome `devicons/devicon@2.18.0` SVG logo for NumPy | Task 5.1 |
| `public/icons/tech/pandas.svg` | Self-hosted monochrome `devicons/devicon@2.18.0` SVG logo for Pandas | Task 5.1 |
| `public/icons/tech/postgresql.svg` | Self-hosted monochrome `devicons/devicon@2.18.0` SVG logo for SQL / PostgreSQL | Task 5.1 |
| `public/icons/tech/python.svg` | Self-hosted monochrome `devicons/devicon@2.18.0` SVG logo for Python | Task 5.1 |
| `public/icons/tech/scikitlearn.svg` | Self-hosted monochrome `devicons/devicon@2.18.0` SVG logo for scikit-learn | Task 5.1 |
| `public/icons/tech/typescript.svg` | Self-hosted monochrome `devicons/devicon@2.18.0` SVG logo for TypeScript | Task 5.1 |
| `public/icons/tech/vscode.svg` | Self-hosted monochrome `devicons/devicon@2.18.0` SVG logo for VS Code | Task 5.1 |
| `public/images/profile-placeholder.svg` | Neutral SVG portrait placeholder asset for About section | Task 5.1 |
| `public/images/projects/project-one-hero.svg` | Neutral SVG placeholder thumbnail for Project 1 | Task 5.1 |
| `public/images/projects/project-two-hero.svg` | Neutral SVG placeholder thumbnail for Project 2 | Task 5.1 |
| `public/images/projects/project-three-hero.svg` | Neutral SVG placeholder thumbnail for Project 3 | Task 5.1 |
| `public/documents/resume-placeholder.pdf` | Minimal placeholder PDF resume target preventing 404s | Task 5.1 |
| `src/components/icons/tech-icon.tsx` | Self-hosted Devicon SVG mask renderer (`currentColor`) with Lucide fallback | Task 5.1 |
| `src/components/sections/hero-section.tsx` | Hero section driven by `profileData` and `contactData` (no photo in Hero) | Task 5.2 |
| `src/components/sections/about-section.tsx` | About section with bio paragraphs, framed photo slot, and location | Task 5.2 |
| `src/components/sections/skills-section.tsx` | Grouped skills section with Devicon logos and zero proficiency bars | Task 5.2 |
| `src/components/sections/learning-section.tsx` | Currently learning & exploring strip driven by `learningData` | Task 5.2 |
| `src/components/projects/projects-filter-grid.tsx` | Interactive category-filtered projects grid scaling from 1 to 15+ projects | Task 5.3 |
| `src/components/sections/projects-section.tsx` | Projects section wrapper reading `projectsData` | Task 5.3 |
| `src/app/projects/[slug]/page.tsx` | Static case study detail pages generated via `generateStaticParams()` | Task 5.3 |
| `src/components/sections/education-section.tsx` | Education section driven by `educationData` | Task 5.4 |
| `src/components/sections/experience-section.tsx` | Experience section with dedicated clean empty state from `experienceData` | Task 5.4 |
| `src/components/sections/certifications-section.tsx` | Certifications section driven by `certificationsData` | Task 5.4 |
| `src/components/sections/achievements-section.tsx` | Achievements section driven by `achievementsData` | Task 5.4 |
| `src/components/sections/notes-section.tsx` | Optional Notes section (disabled by default in `site.config.ts`) | Task 5.4 |
| `src/components/sections/contact-section.tsx` | Contact section with direct email CTA and social links from `contactData` | Task 5.4 |
| `src/lib/sections.ts` | Section registry mapping `siteConfig.sections` keys to components | Task 5.4 |
| `src/lib/seo.ts` | Placeholder-safe site origin, canonical URL, and skill-derived keyword helpers | Task 6.1 |
| `src/components/seo/json-ld-person.tsx` | Schema.org `Person` JSON-LD script driven strictly by `content/` | Task 6.1 |
| `src/app/sitemap.ts` | Static XML sitemap generator (`/` + all `/projects/[slug]` routes) | Task 6.2 |
| `src/app/robots.ts` | Static `robots.txt` generator pointing to canonical sitemap | Task 6.2 |
| `src/app/manifest.ts` | Web app manifest driven by `siteConfig` and `profileData` | Task 6.2 |
| `src/app/opengraph-image.tsx` | Build-time 1200x630 Open Graph PNG generated from `profileData` & `siteConfig` | Task 6.2 |
| `src/app/icon.svg` | Restrained vector favicon supporting light/dark media preferences | Task 6.2 |
| `src/app/icon.tsx` | Build-time 32x32 PNG favicon derived from `profileData.name` & `siteConfig.accent` | Task 6.2 |
| `src/app/apple-icon.tsx` | Build-time 180x180 Apple Touch Icon PNG | Task 6.2 |
| `public/favicon.ico` | 32x32 `.ico` favicon generated from `icon.tsx` PNG output | Task 6.2 |
| `scripts/quality-audit.mjs` | Automated Lighthouse (mobile), axe-core, pa11y, responsive, and reduced-motion runner | Task 7.1 |
| `README.md` | Project overview, quick start, available scripts, structure, and guide links | Task 8.1 |
| `docs/DEPLOYMENT.md` | Step-by-step static deployment guide for Vercel & Cloudflare Pages (owner repo/domain) | Task 8.3 |
| `docs/PLACEHOLDER.md` | Detailed line-by-line guide for replacing all `[PLACEHOLDER]` entries and media assets | Task 8.4 |
