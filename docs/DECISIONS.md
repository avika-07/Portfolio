# Architectural & Design Decisions

> Record every non-trivial decision before or as it is made.

## Entry Template

```markdown
### D-### Decision title
- Date: YYYY-MM-DD
- Decision:
- Alternatives considered:
- Reason:
- Influenced by: (repo / doc / resource, with URL)
```

---

### D-001 Documentation-first tracked build workflow and Git discipline
- Date: 2026-11-30
- Decision: Maintain 8 synchronized tracking documents under `docs/`, use one Git branch per phase (`phase-N-<slug>`), one conventional commit per task, and halt at every phase gate for explicit approval.
- Alternatives considered: Informal ad-hoc commits or tracking changes only at the end of a phase.
- Reason: Ensures full auditability, prevents unlogged dependencies or files, and keeps the multi-phase skeleton maintainable for 2–3 years.
- Influenced by: Project specification (Section 6 & Section 7).

### D-002 Static export architecture with strict content/presentation separation
- Date: 2026-11-30
- Decision: Configure Next.js App Router with `output: 'export'` and `images: { unoptimized: true }`. Store 100% of personal/career data in typed TypeScript modules under `content/` validated against `types/content.ts`, with zero hard-coded personal data in UI components.
- Alternatives considered: Server-rendered Next.js with a headless CMS, or MDX-only content scattered across route files.
- Reason: Static export hosts cleanly for free on Vercel or Cloudflare Pages with zero runtime dependencies or third-party requests, and typed `content/*.ts` files give the owner autocomplete, compile-time safety, and an automated `npm run content:check` placeholder audit.
- Influenced by: Project specification (Section 4 & Section 5.1).

### D-003 Attribute-driven `data-reveal` animation system powered by anime.js v4
- Date: 2026-11-30
- Decision: Build a lightweight client-side reveal controller using `animejs` v4 (`animate`, `stagger`), `IntersectionObserver`, `MutationObserver`, and Next.js App Router pathname re-scans, applying hidden pre-reveal styles only via a JS-enabled root class and disabling animations when `prefers-reduced-motion: reduce` is active.
- Alternatives considered: Using AOS, GSAP, or Framer Motion.
- Reason: Respects the strict dependency boundary (no AOS/GSAP), ensures progressive enhancement (content visible without JS), prevents layout shift, and allows any new section to animate with zero extra animation code.
- Influenced by: Project specification (Section 4 & Section 5.3).

### D-004 Design system seed & single accent colour
- Date: 2026-11-30
- Decision: Seed `docs/DESIGN.md` from `VoltAgent/awesome-design-md/design-md/vercel/DESIGN.md` (MIT), adapting it into an independent neutral monochrome surface ladder with full light (`:root`) and dark (`.dark`) parity, **zero** multi-stop gradients, WCAG AA darkened muted text (`#595959` light / `#a1a1aa` dark), and **one** precision-blue accent (`#005fcc` light / `#60a5fa` dark).
- Alternatives considered: Seeding from `linear.app/DESIGN.md` (dark-first with purple accents) or authoring tokens without a reference seed.
- Reason: The Vercel seed provides high-readability editorial typography, 4px spacing precision, and crisp hairline elevation that adapt cleanly to a light/dark career portfolio without visual gimmicks.
- Influenced by: `VoltAgent/awesome-design-md` (`https://raw.githubusercontent.com/VoltAgent/awesome-design-md/main/design-md/vercel/DESIGN.md`).

### D-005 Self-hosted typography pairing (`geist`)
- Date: 2026-11-30
- Decision: Use the `geist` npm package (`1.9.2`, MIT) for self-hosted `Geist` sans and `Geist Mono` monospace fonts.
- Alternatives considered: `@fontsource-variable/inter` + `@fontsource-variable/jetbrains-mono`.
- Reason: Directly matches the adapted Geist typographic scale, bundles locally into the static export with zero third-party network calls, and exposes native Next.js CSS variables (`--font-geist-sans`, `--font-geist-mono`).
- Influenced by: Project specification (Section 3 & Section 4) and `vercel/DESIGN.md`.

### D-006 Git default branch naming (`main`) and repo-local author placeholder
- Date: 2026-11-30
- Decision: Initialize the repository with `main` as the primary branch, branch each phase as `phase-N-<name>`, and configure repo-local git author as `Portfolio Maintainer <maintainer@localhost>` until the owner sets their own identity.
- Alternatives considered: Keeping Git's Windows default `master` or guessing owner email metadata.
- Reason: Matches modern hosting defaults and preserves commit traceability without fabricating personal details.
- Influenced by: Project specification (Section 7.3 & Section 9).

### D-007 Pin TypeScript `5.9.3` and enforce >= 14-day package stability window
- Date: 2026-11-30
- Decision: Pin `typescript@5.9.3` (instead of `7.0.2`), `@types/node@26.6.6`, `@types/react@19.3.0`, `eslint@10.15.0`, `lucide-react@1.73.0`, and `tailwind-merge@3.7.0`.
- Alternatives considered: Installing `latest` tags (`typescript@7.0.2`, `@types/node@26.6.11`, `@types/react@19.3.3`, `eslint@10.16.0`, `lucide-react@1.84.0`, `tailwind-merge@3.7.1`).
- Reason: All selected pins were published on or before `2026-11-16` (>= 14 days prior to `2026-11-30`), and `typescript@5.9.3` satisfies `eslint-config-next@16.4.6` -> `typescript-eslint@8.56.0` peer constraint (`>=4.8.4 <6.0.0`).
- Influenced by: `npm view` registry metadata and project specification (Section 4 dependency rules).

### D-008 shadcn/ui component architecture and Tailwind v4 token mapping
- Date: 2026-11-30
- Decision: Initialized `components.json` with new-york style and copied required primitives (`Button` with `@radix-ui/react-slot`, `Badge`, `Card`, and `cn` helper via `clsx` + `tailwind-merge`) directly into `src/components/ui/` and `src/lib/utils.ts`. Wired all component styles to CSS custom property design tokens defined in `src/app/globals.css`.
- Alternatives considered: Running interactive `npx shadcn init` CLI in headless automation or relying on third-party prebuilt component libraries.
- Reason: The project specification explicitly requires component source copied into the repository on Radix primitives. Direct initialization ensures full control, avoids CLI interactive prompts, guarantees strict alignment with `docs/DESIGN.md` CSS variables, and enables clean static export.
- Influenced by: Project specification (Section 4 & Section 8 Phase 1) and shadcn/ui official structure.

### D-009 Webpack bundler flag for Next.js 16 static export build
- Date: 2026-11-30
- Decision: Configured `npm run build` as `next build --webpack`.
- Alternatives considered: Turbopack default (`next build`).
- Reason: Next.js 16.4.6 default Turbopack compiler encountered a process connection panic during font CSS module transformation (`geist/dist/geistmono_*.module.css`) on Windows. The stable webpack bundler (`next build --webpack`) compiles cleanly and produces the exact static HTML export (`out/`).
- Influenced by: Next.js build output diagnostics.

### D-010 Strict typed content schema and zero-fabrication placeholder taxonomy
- Date: 2026-11-30
- Decision: Defined comprehensive TypeScript schemas in `types/content.ts` requiring rich case study structures (`problem`, `dataset`, `approach`, `stack`, `results` as key-value metrics, `learnings`, and `nextSteps`), an explicit empty state model for `experience.ts`, grouped skills without percentage bars, and standard `[PLACEHOLDER: ...]` syntax across all content fields.
- Alternatives considered: Loose untyped JSON files or hardcoding default demo text.
- Reason: Ensures 100% decoupling between content and UI, prevents accidental fabrication of candidate facts, provides strict compile-time type validation, and enables automated CLI audits via `npm run content:check`.
- Influenced by: Project specification (Section 2, Section 5.1 & Section 9).

### D-011 Single authoritative types root at project level (`types/content.ts`)
- Date: 2026-11-30
- Decision: Enforce `types/content.ts` as the sole canonical source for content data types. Removed the ephemeral empty `src/types/` directory to prevent type schema duplication and ensure clear path separation between application code (`src/`), content schemas (`types/`), and data files (`content/`).
- Alternatives considered: Keeping schemas inside `src/types/` or maintaining a re-export layer in both locations.
- Reason: The project architectural specification explicitly defines `types/content.ts` at the root alongside `content/`. Consolidating schemas at the root matches the specification exactly and keeps `@/types/*` and `@schema/*` paths clean.
- Influenced by: Project specification (Section 5.1 content layer architecture).

### D-012 Zero-layout-shift anime.js v4 reveal engine with progressive enhancement
- Date: 2026-11-30 (refined 2026-12-16)
- Decision: Implemented the `data-reveal` viewport animation system using `animejs@4.5.0` (`animate`, `stagger`), native `IntersectionObserver`, and `MutationObserver` without any external scroll or AOS dependencies. Added a synchronous `revealInitScript` in `<head>` of `src/app/layout.tsx` to apply `html.reveal-ready` before first paint when JS is enabled and `prefers-reduced-motion: reduce` is false, plus runtime `matchMedia` change listener and full observer cleanup in `RevealController.destroy()`.
- Alternatives considered: AOS, Framer Motion, GSAP, CSS `@keyframes` scroll-timeline, or adding `html.reveal-ready` only inside `useEffect()`.
- Reason: Adding `html.reveal-ready` in `<head>` eliminates the first-paint flash where content renders visible before snapping to `opacity: 0` on hydration, while keeping content 100% visible when JS is disabled (`revealInitScript` does not run) and skipping animations under `prefers-reduced-motion: reduce`. Animating only `opacity` and `transform` preserves layout geometry (`CLS = 0`).
- Influenced by: Project specification (Section 4 & Section 5.3).

### D-013 Accessible disclosure-based mobile menu with focus trapping and shared inline SVG brand icons
- Date: 2026-12-16
- Decision: Implemented the mobile navigation menu in `src/components/layout/header.tsx` as an accessible disclosure panel (`aria-expanded`, `aria-controls`, initial focus on first menu link, `Tab`/`Shift+Tab` focus trap within `<header>`, `Escape` close with focus return to toggle button, and auto-close on `>= 1024px` desktop resize) without adding `@radix-ui/react-dialog`, and created `src/components/icons/social-icon.tsx` for GitHub/LinkedIn stroke marks alongside `lucide-react` UI icons.
- Alternatives considered: Installing `@radix-ui/react-dialog` for a full-screen mobile portal or using `lucide-react` deprecated/removed brand exports (`Github`, `Linkedin`).
- Reason: Keeps bundle size minimal with zero unnecessary dependencies while meeting WCAG keyboard/focus-trap behavior; `lucide-react@1.73.0` removed brand icons (`Github`/`Linkedin`), so a shared stroke `SocialIcon` component avoids duplication across Footer, Hero, and Contact.
- Influenced by: TypeScript compile diagnostics on `lucide-react@1.73.0` and WCAG 2.1 AA disclosure/focus-trap patterns.

### D-014 Self-hosted Devicon SVG assets with CSS mask-image tinting
- Date: 2026-12-16
- Decision: Vendor the 14 required `devicons/devicon@2.18.0` (`MIT`) `-plain.svg` icons locally under `public/icons/tech/` and render them via `src/components/icons/tech-icon.tsx` using CSS `mask-image` + `bg-current` (with a Lucide `Code2` fallback for conceptual skills like Data Structures & Algorithms).
- Alternatives considered: Installing the full `devicon` npm package (~139 MB unpacked, heavy icon font CSS) or loading Devicon from a third-party CDN at runtime.
- Reason: Eliminates third-party runtime requests, avoids 139 MB dependency bloat and icon font FOUT/CLS, and renders monochrome logos in `currentColor` for guaranteed WCAG contrast across both light and dark modes.
- Influenced by: Project specification (Section 4 no runtime third-party requests & Devicon requirement) and `npm view devicon@2.18.0 dist`.

### D-015 Placeholder-safe canonical origin fallback (`getSiteOrigin`)
- Date: 2026-12-16
- Decision: Implemented `getSiteOrigin()` in `src/lib/seo.ts` to read `siteConfig.meta.siteUrl`, falling back safely to RFC 2606 `https://example.com` whenever `siteUrl` still contains a `[PLACEHOLDER...]` marker or fails `new URL()` parsing.
- Alternatives considered: Passing `siteConfig.meta.siteUrl` directly to `new URL(...)` (throws `ERR_INVALID_URL` on `"https://[PLACEHOLDER: your-domain.com]"`) or hardcoding a real domain.
- Reason: Keeps `next build` working cleanly with obvious placeholders while guaranteeing that `metadataBase`, Open Graph URLs, `sitemap.xml`, `robots.txt`, and JSON-LD `Person.url` switch automatically as soon as the owner enters their domain in `content/site.config.ts`.
- Influenced by: Project specification (Section 2 zero fabricated data & Section 5.5 SEO basics).

### D-016 Phase 7 quality remediations: filter-count contrast, valid placeholder URLs, and dynamic `animejs` import
- Date: 2026-12-16
- Decision: Applied three targeted remediations during the Phase 7 quality audit: (1) removed `opacity-80` from category count spans inside active filter pills in `src/components/projects/projects-filter-grid.tsx`; (2) changed external placeholder URLs in `content/projects.ts` and `content/certifications.ts` from unresolvable hostnames (`https://[PLACEHOLDER: ...]`) to valid RFC 2606 URLs (`https://example.com/[PLACEHOLDER: ...]`); and (3) deferred `animejs` loading via dynamic `import("animejs")` inside `src/lib/motion/reveal.ts` while omitting `data-reveal` on above-the-fold case-study elements (`src/app/projects/[slug]/page.tsx`) and serving `gzip`-compressed static assets in `scripts/quality-audit.mjs`.
- Alternatives considered: Altering `--accent` palette hue, rewriting placeholder links to `#`, or adjusting Lighthouse throttling settings.
- Reason: Removing `opacity-80` raised pill count contrast from `3.8:1`/`4.22:1` to full WCAG AA compliance (`0` axe-core violations); RFC 2606 `example.com` placeholder paths preserve `[PLACEHOLDER: ...]` visibility for `npm run content:check` while fixing Lighthouse `crawlable-anchors` (SEO `92 -> 100`); and lazy-loading `animejs` plus standard `gzip` transfer compression in the local static server mirrors production static hosting (Vercel / Cloudflare Pages) and brought case-study mobile LCP from `5.5 s` (`Performance: 80`) down to `2.7 s` (`Performance: 96`).
- Influenced by: Baseline Phase 7 `axe-core`, Lighthouse mobile (`/` and `/projects/ml-predictive-pipeline`), and WCAG 2.1 AA audits.
