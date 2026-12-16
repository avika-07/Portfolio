# Architecture

> Overview of folder structure, static export pipeline, content layer, section registry, and motion system.

## 1. Directory Structure

```text
.
├── content/                  # All editable career/portfolio data (no JSX, strictly typed)
│   ├── site.config.ts        # Site title, accent config, section order, enabled flags
│   ├── profile.ts            # Name, headline, positioning, bio, photo path, location, resume path
│   ├── projects.ts           # Project cards + full case study metadata
│   ├── skills.ts             # Grouped skills (ML/Data, Software, Tools) — no proficiency bars
│   ├── learning.ts           # Currently learning / exploring strip
│   ├── education.ts          # Academic background
│   ├── experience.ts         # Work/internship history (supports clean empty state)
│   ├── certifications.ts     # Verified certifications
│   ├── achievements.ts       # Academic/technical achievements
│   ├── notes.ts              # Optional notes/articles (disabled by default)
│   └── contact.ts            # Email, GitHub, LinkedIn, etc.
├── docs/                     # Mandatory tracking, architecture, design, and owner guides
├── public/                   # Static assets (images, resume PDF, local Devicon SVGs, favicon.ico)
├── scripts/                  # Build-time/audit scripts (content-check.mjs, quality-audit.mjs)
├── src/
│   ├── app/                  # Next.js App Router pages & static metadata routes
│   │   ├── layout.tsx        # Root layout, self-hosted Geist fonts, flash-free theme/reveal scripts, JSON-LD
│   │   ├── page.tsx          # Home page rendering enabled sections from registry
│   │   ├── globals.css       # Tailwind v4 setup + CSS custom property design tokens
│   │   ├── projects/
│   │   │   └── [slug]/
│   │   │       └── page.tsx  # Static case study pages via generateStaticParams()
│   │   ├── opengraph-image.tsx # Build-time 1200x630 Open Graph PNG from content/
│   │   ├── icon.tsx          # Build-time 32x32 PNG favicon
│   │   ├── icon.svg          # Vector favicon supporting light/dark media preferences
│   │   ├── apple-icon.tsx    # Build-time 180x180 Apple Touch Icon
│   │   ├── manifest.ts       # Web app manifest from content/
│   │   ├── sitemap.ts        # Static sitemap.xml generation
│   │   └── robots.ts         # Static robots.txt generation
│   ├── components/
│   │   ├── icons/            # SocialIcon (stroke marks) & TechIcon (masked local Devicons)
│   │   ├── layout/           # Header, Footer, ThemeToggle, Container, Section
│   │   ├── motion/           # Client MotionProvider wrapper
│   │   ├── projects/         # Category-filtered ProjectsFilterGrid
│   │   ├── sections/         # Registry-mounted career sections (Hero, About, Skills, etc.)
│   │   ├── seo/              # Schema.org Person JSON-LD component
│   │   └── ui/               # shadcn/ui primitives (Button, Badge, Card, Tag)
│   └── lib/
│       ├── sections.ts       # Section registry mapping config keys to React components
│       ├── seo.ts            # Placeholder-safe origin, canonical URL, and keyword helpers
│       ├── motion/           # Dynamic-imported anime.js v4 reveal controller
│       └── utils.ts          # Classname merging helper (cn)
├── types/
│   └── content.ts            # Canonical TypeScript interfaces for all content/* files
├── next.config.ts            # Static export (`output: 'export'`, `images: { unoptimized: true }`)
├── package.json
└── tsconfig.json             # Strict TypeScript configuration
```

## 2. Content Layer & Data Flow

1. **Strict Separation:** UI components under `src/components/` and routes under `src/app/` import typed objects exclusively from `content/*.ts`. Components never embed personal text, dates, URLs, or credentials.
2. **Compile-Time Validation:** Every file in `content/` satisfies an interface exported from `types/content.ts`.
3. **Placeholder Audit (`npm run content:check`):** A dedicated script under `scripts/` parses `content/` and outputs a structured checklist of any remaining `[PLACEHOLDER]` or template strings so the owner knows exactly which fields still require real data.
4. **Static Case Study Generation:** `src/app/projects/[slug]/page.tsx` exports `generateStaticParams()` reading slugs from `content/projects.ts`, producing pre-rendered HTML pages at build time.

## 3. Section Registry Pattern

1. `content/site.config.ts` exports an ordered list of section definitions (`id`, `enabled`, `label`, `navVisible`).
2. `src/lib/sections.ts` maps each section `id` to its section component.
3. `src/app/page.tsx` iterates through `siteConfig.sections.filter((s) => s.enabled)` and renders each component inside a shared `<Section>` wrapper.
4. `<Section>` automatically applies consistent vertical rhythm, container alignment, anchor `id`, section heading/eyebrow, and `data-reveal` attributes. Adding a new section requires only creating one component, adding a content file if needed, and registering it in `site.config.ts` and `src/lib/sections.ts`.

## 4. Motion System (`anime.js` v4)

1. **Declarative Attributes:** Elements opt into motion using `data-reveal="fade-up | fade-in | slide-left | slide-right | zoom-in"`, with optional `data-reveal-delay`, `data-reveal-duration`, `data-reveal-stagger`, and `data-reveal-once`.
2. **Progressive Enhancement:** By default in CSS, `[data-reveal]` elements are fully visible (`opacity: 1; transform: none`). Only when JavaScript runs on the client AND `(prefers-reduced-motion: reduce)` is false does the root controller apply a class (e.g., `html.reveal-ready`) that sets pre-reveal initial states for elements not yet revealed.
3. **Observation & Route Re-scan:**
   - `IntersectionObserver` triggers `animejs` (`animate`, `stagger`) when elements enter the viewport.
   - `MutationObserver` watches the DOM for dynamically rendered elements (e.g., filtered project cards or newly mounted sections).
   - A Next.js App Router route listener (`usePathname()`) triggers a re-scan after client-side navigation.
4. **Zero Layout Shift:** Reveals animate compositor-friendly properties (`opacity`, `transform`) only.
