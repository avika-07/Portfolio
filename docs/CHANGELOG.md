# Changelog

> Chronological log of all notable changes per task.

## Format

```markdown
## YYYY-MM-DD — Task N.N — short summary
- Added / Changed / Removed:
```

---

## 2026-11-30 — Task 0.1 — Initialize repository and tracking scaffold
- Added: `.gitignore` and the complete `docs/` tracking scaffold (`PROGRESS.md`, `DECISIONS.md`, `RESOURCE-LOG.md`, `FILE-MAP.md`, `CHANGELOG.md`, `ARCHITECTURE.md`, `DESIGN.md`, `CONTENT-GUIDE.md`).
- Added: Planned tech stack entries in `docs/RESOURCE-LOG.md` (no dependencies installed yet).

## 2026-11-30 — Task 1.1 — Verify dependencies and adapt `DESIGN.md`
- Changed: `docs/DESIGN.md` seeded from `VoltAgent/awesome-design-md/design-md/vercel/DESIGN.md` (MIT) and adapted to an independent neutral + single-accent (`#005fcc` / `#60a5fa`) light/dark design system.
- Changed: `docs/RESOURCE-LOG.md` updated with exact pinned dependency versions verified >= 14 days old against npm registry timestamps.
- Added: `D-007` in `docs/DECISIONS.md` documenting TypeScript `5.9.3` peer compatibility and 14-day release-age filtering.

## 2026-11-30 — Task 1.2 — Initialize Next.js static export, strict TypeScript, ESLint, and Prettier
- Added: `package.json`, `package-lock.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `.prettierrc`, `.prettierignore`, `src/app/layout.tsx`, and `src/app/page.tsx`.
- Verified: `npm run lint`, `npm run type-check`, `npm run format:check`, and `npm run build` (`out/` static export) all pass cleanly.

## 2026-11-30 — Task 1.3 — Configure Tailwind CSS design tokens, self-hosted fonts, and theme support
- Added: `postcss.config.mjs`, `src/app/globals.css` with CSS custom properties for light (`:root`) and dark (`.dark`) modes, single accent token (`--accent`), and Tailwind theme mappings.
- Added: Self-hosted `geist` package integration (`GeistSans` and `GeistMono` CSS variables), flash-free theme initialization script in `layout.tsx`.
- Changed: Updated `.prettierrc` with `prettier-plugin-tailwindcss`.

## 2026-11-30 — Task 1.4 — Initialize shadcn/ui primitives and verify foundation build
- Added: `components.json`, `src/lib/utils.ts` (`cn`), and shadcn/ui primitives (`src/components/ui/button.tsx`, `src/components/ui/badge.tsx`, `src/components/ui/card.tsx`) wired to design tokens.
- Added: `D-008` and `D-009` in `docs/DECISIONS.md`.
- Verified: `npm run lint`, `npx tsc --noEmit`, `npm run format:check`, and `npm run build` all pass cleanly.

## 2026-11-30 — Task 2.1 — Implement strict TypeScript content schemas and typed content modules
- Added: `types/content.ts` with strict TypeScript interfaces for all portfolio sections (Profile, Projects with full Case Study, Skills, Learning, Education, Experience empty state, Certifications, Achievements, Notes, Contact, SiteConfig).
- Added: All 11 typed content files in `content/` (`site.config.ts`, `profile.ts`, `projects.ts`, `skills.ts`, `learning.ts`, `education.ts`, `experience.ts`, `certifications.ts`, `achievements.ts`, `notes.ts`, `contact.ts`) using standard `[PLACEHOLDER: ...]` syntax and zero fabricated facts.
- Added: `@/types/*` path mapping in `tsconfig.json`.

## 2026-11-30 — Task 2.2 — Implement content placeholder audit script (`npm run content:check`)
- Added: `scripts/content-check.mjs` scanning all files in `content/` for `[PLACEHOLDER]` tags and reporting a structured per-file and per-line audit checklist.
- Added: `content:check` script in `package.json`.
- Added: `D-010` in `docs/DECISIONS.md`.
- Verified: `npm run content:check`, `npm run lint`, `npx tsc --noEmit`, and `npm run build` all pass cleanly with 0 errors.

## 2026-11-30 — Task 3.1 — Install anime.js v4 and build reveal controller
- Added: Installed exact pinned `animejs@4.5.0` (logged first in `docs/RESOURCE-LOG.md`).
- Added: `src/lib/motion/reveal.ts` featuring `RevealController` with `IntersectionObserver`, `MutationObserver`, reduced-motion check, and `animate`/`stagger` orchestration.
- Added: `src/components/motion/motion-provider.tsx` mounting the controller and re-scanning on Next.js App Router pathname changes.
- Added: Progressive enhancement CSS rules in `src/app/globals.css` ensuring full visibility without JavaScript and immediate display under reduced-motion.
- Added: `D-012` in `docs/DECISIONS.md`.

## 2026-11-30 — Task 3.2 — Implement `<Section>` wrapper and acceptance test
- Added: `src/components/layout/section.tsx` wiring vertical rhythm, container constraints, anchor IDs, and declarative `data-reveal` attributes.
- Added: Acceptance test in `src/app/page.tsx` demonstrating that a new section (`#acceptance-test`) with card children animates automatically with zero component-level animation code.
- Verified: `npm run format:check`, `npm run lint`, `npx tsc --noEmit`, and `npm run build` pass cleanly.

## 2026-12-16 — Task 3.3 — Zero-flash `<head>` reveal init, observer cleanup, and browser verification
- Changed: Added synchronous `revealInitScript` in `src/app/layout.tsx` `<head>` to apply `html.reveal-ready` before first paint (eliminating pre-hydration visible-to-hidden flash) when motion is allowed.
- Changed: Added runtime `matchMedia("(prefers-reduced-motion: reduce)")` listener, `data-reveal-once="false"` reset handling, and full observer/listener cleanup in `src/lib/motion/reveal.ts`.
- Verified: Headless Chrome CDP verification against `out/` confirmed acceptance test animations, `CLS = 0`, full visibility with JS disabled, zero animation under `prefers-reduced-motion: reduce`, and `tsc`/`eslint`/`next build` pass cleanly.

## 2026-12-16 — Task 4.1 — Build Container, Tag, and refine Section, Card, and Button primitives
- Added: `src/components/layout/container.tsx` (`Container`) and `src/components/ui/tag.tsx` (`Tag`).
- Changed: Refactored `src/components/layout/section.tsx` to compose `Container` and add `scroll-mt-16` sticky-header offset.
- Changed: Updated `src/components/ui/button.tsx` (`h-10` >= 40px touch target, `accent` variant) and `src/components/ui/card.tsx` (`interactive` border hover state).

## 2026-12-16 — Task 4.2 — Implement accessible ThemeToggle component
- Added: `src/components/layout/theme-toggle.tsx` using `useSyncExternalStore`, `lucide-react` (`Sun`/`Moon`), `localStorage` persistence, and CSS dark-variant icon switching with zero hydration flash.

## 2026-12-16 — Task 4.3 — Build Header with mobile menu, Footer, and SocialIcon
- Added: `src/components/icons/social-icon.tsx`, `src/components/layout/header.tsx`, and `src/components/layout/footer.tsx` driven strictly by `content/site.config.ts`, `content/profile.ts`, and `content/contact.ts`.
- Added: `D-013` in `docs/DECISIONS.md`.

## 2026-12-16 — Task 4.4 — Wire root layout shell and verify Phase 4
- Changed: Updated `src/app/layout.tsx` to read metadata from `siteConfig.meta` and render skip-to-content link, `<Header />`, `#main-content` wrapper, and `<Footer />` inside `<MotionProvider>`.
- Changed: Updated `src/app/page.tsx` to showcase `Container`, `Section`, `Card` (`interactive`), `Tag`, `Badge`, and `Button` driven by `content/profile.ts` and `content/projects.ts`.
- Changed: Added `"endOfLine": "auto"` to `.prettierrc` for cross-platform Windows CRLF compatibility.
- Changed: Added `Tab`/`Shift+Tab` focus trapping, initial focus shift to first mobile nav link, and `>= 1024px` resize auto-close in `src/components/layout/header.tsx`.
- Verified: Headless Chrome checks at 320px/768px/1280px confirmed zero horizontal overflow, working `ThemeToggle` with zero first-paint flash, skip link + keyboard focus visibility, mobile menu focus trap + `Escape` close, new-section animation acceptance check, zero console errors, and clean `tsc`/`eslint`/`prettier`/`next build`.

## 2026-12-16 — Task 5.1 — Vendor Devicon SVGs, placeholder media assets, and TechIcon
- Added: 14 monochrome `-plain.svg` icons from `devicons/devicon@2.18.0` (MIT) in `public/icons/tech/` and logged in `docs/RESOURCE-LOG.md`.
- Added: `src/components/icons/tech-icon.tsx` using CSS `mask-image` + `currentColor` with Lucide `Code2` fallback.
- Added: Local placeholder assets (`public/images/profile-placeholder.svg`, `public/images/projects/project-{one,two,three}-hero.svg`, `public/documents/resume-placeholder.pdf`) and `D-014` in `docs/DECISIONS.md`.
- Changed: Updated `content/skills.ts` with `icon` keys and `content/profile.ts` to reference `/images/profile-placeholder.svg`.

## 2026-12-16 — Task 5.2 — Implement Hero, About, Skills, and Currently Learning sections
- Added: `hero-section.tsx`, `about-section.tsx`, `skills-section.tsx`, and `learning-section.tsx` under `src/components/sections/`, driven strictly by `content/`.

## 2026-12-16 — Task 5.3 — Implement Projects filter grid and static case study pages
- Added: `src/components/projects/projects-filter-grid.tsx`, `src/components/sections/projects-section.tsx`, and `src/app/projects/[slug]/page.tsx` (`generateStaticParams` + conditional rendering hiding empty optional fields).

## 2026-12-16 — Task 5.4 — Implement remaining sections, Section Registry, and wire home page
- Added: `education-section.tsx`, `experience-section.tsx`, `certifications-section.tsx`, `achievements-section.tsx`, `notes-section.tsx`, and `contact-section.tsx` under `src/components/sections/`.
- Added: `src/lib/sections.ts` (`SECTION_REGISTRY` and `getEnabledSections()`).
- Changed: Updated `src/app/page.tsx` to render enabled sections dynamically in configured order.

## 2026-12-16 — Task 5.5 — Verify 1/3/15 projects, content swaps, empty states, and 320px responsiveness
- Changed: Added `min-w-0`, `break-words`, and email CTA wrapping fixes across `hero-section.tsx`, `about-section.tsx`, `skills-section.tsx`, `learning-section.tsx`, `projects-filter-grid.tsx`, `certifications-section.tsx`, `achievements-section.tsx`, and `contact-section.tsx` to guarantee zero horizontal overflow at `320px`.
- Verified: Headless Chrome checks confirmed 1, 3, and 15 projects + category filtering, 6-section content swaps, empty optional case-study field omission, Experience empty state, Notes toggle, and 320/768/1280px zero overflow.

## 2026-12-16 — Task 6.1 — Implement SEO helpers, Metadata API config, and JSON-LD Person
- Added: `src/lib/seo.ts` (`getSiteOrigin`, `getCanonicalUrl`, `getSeoKeywords`) and `src/components/seo/json-ld-person.tsx` (Schema.org `Person` from `content/`).
- Added: `D-015` in `docs/DECISIONS.md`.
- Changed: Enhanced root metadata in `src/app/layout.tsx` (`metadataBase`, Open Graph, Twitter, canonical, robots, keywords) and article metadata in `src/app/projects/[slug]/page.tsx`.

## 2026-12-16 — Task 6.2 — Add Open Graph image, sitemap, robots, manifest, and favicon set
- Added: `src/app/opengraph-image.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/manifest.ts`, `src/app/icon.svg`, `src/app/icon.tsx`, `src/app/apple-icon.tsx`, and `public/favicon.ico` (all configured for `output: "export"` via `dynamic = "force-static"` and driven by `content/`).

## 2026-12-16 — Task 7.1 — Pin quality audit tools and add `scripts/quality-audit.mjs`
- Added: Pinned `axe-core@4.14.1`, `pa11y@10.0.0`, and `lighthouse@13.6.0` in `package.json` `devDependencies` (logged in `docs/RESOURCE-LOG.md`).
- Added: `scripts/quality-audit.mjs` and `npm run quality:audit` script.

## 2026-12-16 — Task 7.2 — Run baseline Phase 7 quality audits
- Added: Recorded Before-fix Lighthouse, `pa11y`, `axe-core`, responsive, and `prefers-reduced-motion` results in `docs/PROGRESS.md`.

## 2026-12-16 — Task 7.3 — Remediate WCAG contrast, crawlable placeholder links, and case-study mobile LCP
- Changed: Removed `opacity-80` from active project filter counts in `src/components/projects/projects-filter-grid.tsx`.
- Changed: Updated placeholder links in `content/projects.ts` and `content/certifications.ts` to valid RFC 2606 `https://example.com/[PLACEHOLDER: ...]` URLs.
- Changed: Removed `data-reveal` from above-the-fold case-study elements and added `fetchPriority="high"` + `decoding="sync"` on hero `<img>` in `src/app/projects/[slug]/page.tsx`.
- Changed: Switched `src/lib/motion/reveal.ts` to dynamic `import("animejs")` on reveal trigger.
- Changed: Enabled standard `gzip` compression and added CDP keyboard navigation verification in `scripts/quality-audit.mjs`.
- Added: `D-016` in `docs/DECISIONS.md`.

## 2026-12-16 — Task 7.4 — Harden long-text wrapping, expand audit suite, and verify Phase 7 targets
- Changed: Added defensive wrapping/truncation guards (`shrink-0`, `min-w-0`, `break-words`, `whitespace-normal`) across `header.tsx`, `hero-section.tsx`, and `about-section.tsx` for very long titles and bios.
- Changed: Extended `scripts/quality-audit.mjs` with dark-mode `pa11y` runs, `Shift+Tab` backward traversal, and mobile menu `Escape` restoration tests.
- Verified: All mobile Lighthouse categories >= 95 (`/` `99/100/100/100`, `/projects/ml-predictive-pipeline` `96/100/100/100`), `0` `pa11y` issues (light/dark), `0` `axe-core` violations (light/dark), `0` horizontal overflow at `320/768/1280px` (standard + long title/bio stress test), `prefers-reduced-motion` pass, and keyboard traversal with zero traps.

## 2026-12-16 — Task 8.1 — Add `README.md` and update `docs/ARCHITECTURE.md`
- Added: Root `README.md` with project overview, quick start, scripts, folder layout, and guide links.
- Changed: Updated `docs/ARCHITECTURE.md` to reflect the completed directory structure and implemented subsystems.

## 2026-12-16 — Task 8.2 — Finalize plain-language `docs/CONTENT-GUIDE.md`
- Changed: Rewrote `docs/CONTENT-GUIDE.md` for non-developer maintenance and added the complete 69-item data-swap checklist driven by `npm run content:check`.

## 2026-12-16 — Task 8.3 — Add `docs/DEPLOYMENT.md`
- Added: `docs/DEPLOYMENT.md` covering Vercel and Cloudflare Pages static-export deployment with owner-held GitHub repository and custom domain instructions.

## 2026-12-16 — Task 8.4 — Audit `FILE-MAP.md` & `RESOURCE-LOG.md` and run final verification
- Changed: Expanded all 14 `public/icons/tech/*.svg` paths explicitly in `docs/FILE-MAP.md` (`94/94` repository files mapped).
- Changed: Added local asset, Schema.org `Person`, and local audit Chrome entries to `docs/RESOURCE-LOG.md` (`23/23` npm dependencies verified pinned and logged).
- Verified: `format:check`, `tsc --noEmit`, `lint`, `build`, and `content:check` all pass cleanly.

## 2026-12-16 — Post-Phase 8 — Add `docs/PLACEHOLDER.md`
- Added: `docs/PLACEHOLDER.md` with a detailed line-by-line placeholder replacement reference for all `content/*.ts` files and `public/` assets.
