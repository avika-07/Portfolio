# Project Progress

> Track every task across Phases 0–8. Update this file in the same step as the work it describes.
> A task is not done until its changes are verified, logged here, and committed.

## Entry Template

```markdown
### [Phase N / Task N.N] Task name
- Status: planned | in-progress | done | blocked
- Date: YYYY-MM-DD
- Commit: <hash or pending>
- What was done:
- Files touched:
- Verification (commands run + result):
- Notes / follow-ups:
```

---

## Phase Summary

| Phase | Name | Status |
|---|---|---|
| Phase 0 | Tracking scaffold | done |
| Phase 1 | Foundation | done |
| Phase 2 | Content layer | done |
| Phase 3 | Motion system | done |
| Phase 4 | Layout and shared components | done |
| Phase 5 | Sections | done |
| Phase 6 | SEO and metadata | done |
| Phase 7 | Quality pass | in-progress |
| Phase 8 | Handoff | planned |

---

## Phase 0: Tracking Scaffold

### [Phase 0 / Task 0.1] Initialize repository and docs tracking scaffold
- Status: done
- Date: 2026-11-30
- Commit: committed on `phase-0-tracking-scaffold` and fast-forward merged into `main`
- What was done:
  - Initialized Git repository (`main`) and branch `phase-0-tracking-scaffold`.
  - Created `.gitignore` for Node.js, Next.js static export (`out/`), quality reports, and OS/editor files.
  - Created all 8 mandatory tracking and architecture files under `docs/`: `PROGRESS.md`, `DECISIONS.md`, `RESOURCE-LOG.md`, `FILE-MAP.md`, `CHANGELOG.md`, `ARCHITECTURE.md`, `DESIGN.md`, and `CONTENT-GUIDE.md`.
  - Logged the planned technology stack in `docs/RESOURCE-LOG.md` (exact versions verified prior to Phase 1 installation).
  - Obtained Phase 0 approval from user to proceed with Phase 1.
- Files touched:
  - `.gitignore`
  - `docs/PROGRESS.md`
  - `docs/DECISIONS.md`
  - `docs/RESOURCE-LOG.md`
  - `docs/FILE-MAP.md`
  - `docs/CHANGELOG.md`
  - `docs/ARCHITECTURE.md`
  - `docs/DESIGN.md`
  - `docs/CONTENT-GUIDE.md`
- Verification (commands run + result):
  - `node -v; npm -v; git --version` -> Node `v26.12.0`, npm `11.20.0`, Git `2.56.0.windows.2`.
  - `git status; Get-ChildItem -Force docs` -> all 9 Phase 0 files verified on disk and staged.
- Notes / follow-ups:
  - Configured repo-local git author as `Portfolio Maintainer <maintainer@localhost>` (owner can update anytime via `git config user.name` / `user.email`).
  - Branching `phase-1-foundation` from `main` for Phase 1.

---

## Phase 1: Foundation

### [Phase 1 / Task 1.1] Verify dependencies, fetch & adapt `DESIGN.md`
- Status: done
- Date: 2026-11-30
- Commit: `33e1ecd`
- What was done:
  - Verified `VoltAgent/awesome-design-md/design-md` directory names (`vercel`, `linear.app`) and fetched `vercel/DESIGN.md` (MIT).
  - Seeded and adapted `docs/DESIGN.md` with provenance, light/dark neutral tokens, WCAG AA muted text contrast, and a single restrained accent (`#005fcc` light / `#60a5fa` dark).
  - Checked npm registry release timestamps and peerDependencies for all Phase 1 packages against the 14-day cutoff (`<= 2026-11-16`), pinning exact versions in `docs/RESOURCE-LOG.md` before installation.
- Files touched:
  - `docs/DESIGN.md`
  - `docs/RESOURCE-LOG.md`
  - `docs/DECISIONS.md`
  - `docs/CHANGELOG.md`
  - `docs/PROGRESS.md`
- Verification (commands run + result):
  - GitHub API check of `VoltAgent/awesome-design-md/contents/design-md` -> confirmed `vercel` and `linear.app` folders.
  - `npm view` publish-date & peerDependency checks -> confirmed all pinned versions were published on or before `2026-11-14` and `typescript@5.9.3` satisfies `eslint-config-next@16.4.6` peers.
- Notes / follow-ups:
  - Proceed to Task 1.2 (initialize `package.json`, Next.js static export, strict TS, ESLint, Prettier).

### [Phase 1 / Task 1.2] Initialize Next.js (App Router, strict TypeScript, static export) and formatting/linting
- Status: done
- Date: 2026-11-30
- Commit: `8c10eec`
- What was done:
  - Created `package.json` with exact pinned versions (`next@16.4.6`, `react@19.3.1`, `react-dom@19.3.1`, `typescript@5.9.3`, `@types/node@26.6.6`, `@types/react@19.3.0`, `@types/react-dom@19.3.0`, `eslint@10.15.0`, `eslint-config-next@16.4.6`, `prettier@3.10.1`).
  - Configured strict TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`, `noImplicitOverride: true`), Next.js static export (`output: "export"`, `images: { unoptimized: true }`), flat ESLint config, Prettier, and minimal App Router `layout.tsx` / `page.tsx`.
- Files touched:
  - `package.json`, `package-lock.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `.prettierrc`, `.prettierignore`, `src/app/layout.tsx`, `src/app/page.tsx`
  - `docs/FILE-MAP.md`, `docs/CHANGELOG.md`, `docs/PROGRESS.md`
- Verification (commands run + result):
  - `npm run lint` -> passed (0 errors, 0 warnings).
  - `npm run type-check` -> passed (`tsc --noEmit` exit 0).
  - `npm run format:check` -> passed (`All matched files use Prettier code style!`).
  - `npm run build` -> passed (`next build` generated static export routes `/` and `/_not-found` in `out/`).
- Notes / follow-ups:
  - Proceeded to Tasks 1.3 & 1.4.

### [Phase 1 / Task 1.3] Configure Tailwind CSS design tokens, self-hosted fonts, and theme support
- Status: done
- Date: 2026-11-30
- Commit: `521747c`
- What was done:
  - Configured PostCSS and Tailwind CSS v4 `@theme inline` mapping in `src/app/globals.css`.
  - Added CSS custom property tokens for light (`:root`) and dark (`.dark`) modes with single accent (`--accent`).
  - Integrated self-hosted `geist` sans & mono variable fonts in `src/app/layout.tsx` with zero-flash inline theme script.
  - Added `prettier-plugin-tailwindcss` to `.prettierrc`.
- Files touched:
  - `postcss.config.mjs`, `src/app/globals.css`, `src/app/layout.tsx`, `.prettierrc`, `package.json`, `package-lock.json`
- Verification (commands run + result):
  - `npm run format:check` -> passed.
  - `npm run lint` -> passed.
  - `npx tsc --noEmit` -> passed.
- Notes / follow-ups:
  - Completed alongside Task 1.4.

### [Phase 1 / Task 1.4] Initialize shadcn/ui primitives and verify foundation build
- Status: done
- Date: 2026-11-30
- Commit: `521747c`
- What was done:
  - Initialized `components.json` for shadcn/ui (new-york style, CSS variables, `@/components/ui` alias).
  - Installed pinned utility/primitive packages: `clsx@2.1.1`, `tailwind-merge@3.7.0`, `class-variance-authority@0.7.1`, `@radix-ui/react-slot@1.5.0`.
  - Created `src/lib/utils.ts` (`cn`) and foundational shadcn/ui primitives: `Button` (`src/components/ui/button.tsx`), `Badge` (`src/components/ui/badge.tsx`), `Card` (`src/components/ui/card.tsx`), all styled via design tokens.
  - Updated `src/app/page.tsx` with a foundation smoke-test showcase utilizing the card, badges, and buttons.
  - Configured `npm run build` with `--webpack` for reliable static export on Windows.
- Files touched:
  - `components.json`, `src/lib/utils.ts`, `src/components/ui/button.tsx`, `src/components/ui/badge.tsx`, `src/components/ui/card.tsx`, `src/app/page.tsx`, `package.json`, `package-lock.json`, `docs/DECISIONS.md`, `docs/FILE-MAP.md`, `docs/CHANGELOG.md`, `docs/PROGRESS.md`
- Verification (commands run + result):
  - `npm run lint` -> passed (0 errors, 0 warnings).
  - `npx tsc --noEmit` -> passed (0 type errors).
  - `npm run build` -> passed (`next build --webpack` completed static export to `out/`).
- Notes / follow-ups:
  - Phase 1 Foundation complete; ready for Phase 2 (Content Layer).

---

## Phase 2: Content Layer

### [Phase 2 / Task 2.1] Define TypeScript content schemas and typed content modules
- Status: done
- Date: 2026-11-30
- Commit: `b614710`
- What was done:
  - Created `types/content.ts` specifying strict TypeScript interfaces for all content modules: `ProfileData`, `ProjectsData` (supporting rich case studies, metrics, learnings), `SkillsData` (grouped without proficiency bars), `LearningData`, `EducationData`, `ExperienceData` (with dedicated clean empty state), `CertificationsData`, `AchievementsData`, `NotesData` (disabled by default in config), `ContactData`, and `SiteConfig`.
  - Created all 11 typed content files under `content/` (`site.config.ts`, `profile.ts`, `projects.ts`, `skills.ts`, `learning.ts`, `education.ts`, `experience.ts`, `certifications.ts`, `achievements.ts`, `notes.ts`, `contact.ts`).
  - Enforced zero fabricated personal content: all editable career fields use distinct, unambiguous `[PLACEHOLDER: ...]` tags.
  - Added `@/types/*` path resolution in `tsconfig.json`.
- Files touched:
  - `types/content.ts`, `content/site.config.ts`, `content/profile.ts`, `content/projects.ts`, `content/skills.ts`, `content/learning.ts`, `content/education.ts`, `content/experience.ts`, `content/certifications.ts`, `content/achievements.ts`, `content/notes.ts`, `content/contact.ts`, `tsconfig.json`
- Verification (commands run + result):
  - `npx tsc --noEmit` -> passed with 0 errors.
  - `npm run lint` -> passed with 0 errors.
- Notes / follow-ups:
  - Proceeded to Task 2.2 (`scripts/content-check.mjs`).

### [Phase 2 / Task 2.2] Implement content check script and placeholder audit
- Status: done
- Date: 2026-11-30
- Commit: `4ad8f31`
- What was done:
  - Created `scripts/content-check.mjs` to scan `content/` files for remaining `[PLACEHOLDER]` tags, outputting per-file status icons and exact line-by-line descriptions.
  - Added `"content:check": "node scripts/content-check.mjs"` to `package.json`.
  - Added decision `D-010` in `docs/DECISIONS.md`.
  - Updated `docs/FILE-MAP.md`, `docs/CHANGELOG.md`, and `docs/PROGRESS.md`.
- Files touched:
  - `scripts/content-check.mjs`, `package.json`, `docs/FILE-MAP.md`, `docs/CHANGELOG.md`, `docs/DECISIONS.md`, `docs/PROGRESS.md`
- Verification (commands run + result):
  - `npm run content:check` -> executed successfully, identified 69 placeholder items across 9 files with `experience.ts` (empty state ready) and `skills.ts` showing `[READY]`.
  - `npx tsc --noEmit` -> passed (0 errors).
  - `npm run lint` -> passed (0 errors, 0 warnings).
  - `npm run build` -> passed (`next build --webpack` clean static export).
- Notes / follow-ups:
  - Phase 2 complete. Ready for Phase 3: Motion System.

---

## Phase 3: Motion System

### [Phase 3 / Task 3.1] Install anime.js v4 and build reveal controller
- Status: done
- Date: 2026-11-30
- Commit: `a87830d`
- What was done:
  - Logged `animejs@4.5.0` in `docs/RESOURCE-LOG.md` and installed exact pinned version.
  - Created `src/lib/motion/reveal.ts` implementing `RevealController` with `IntersectionObserver`, `MutationObserver`, progressive enhancement initial state control (`html.reveal-ready`), and `animate`/`stagger` orchestration.
  - Created `src/components/motion/motion-provider.tsx` mounting the controller in client context and re-scanning elements on route changes.
  - Defined progressive enhancement CSS rules in `src/app/globals.css` ensuring 100% visibility without JS and immediate display under `prefers-reduced-motion`.
- Files touched:
  - `docs/RESOURCE-LOG.md`, `package.json`, `package-lock.json`, `src/lib/motion/reveal.ts`, `src/components/motion/motion-provider.tsx`, `src/app/layout.tsx`, `src/app/globals.css`
- Verification (commands run + result):
  - `npx tsc --noEmit` -> passed (0 errors).
  - `npm run lint` -> passed (0 errors, 0 warnings).
- Notes / follow-ups:
  - Proceeded to Task 3.2.

### [Phase 3 / Task 3.2] Implement Section wrapper and motion acceptance test
- Status: done
- Date: 2026-11-30
- Commit: `a87830d`
- What was done:
  - Created `src/components/layout/section.tsx` wiring semantic section tags, anchor IDs, responsive container rhythm, section headers, and declarative `data-reveal` attributes.
  - Implemented the acceptance test in `src/app/page.tsx`: created a brand-new section (`#acceptance-test`) with card children; verified it receives reveal animations with zero component-level animation code.
  - Added decision `D-012` in `docs/DECISIONS.md`.
  - Updated `docs/FILE-MAP.md`, `docs/CHANGELOG.md`, and `docs/PROGRESS.md`.
- Files touched:
  - `src/components/layout/section.tsx`, `src/app/page.tsx`, `docs/FILE-MAP.md`, `docs/DECISIONS.md`, `docs/CHANGELOG.md`, `docs/PROGRESS.md`
- Verification (commands run + result):
  - `npm run format:check` -> passed (`All matched files use Prettier code style!`).
  - `npm run lint` -> passed (0 errors, 0 warnings).
  - `npx tsc --noEmit` -> passed (0 errors).
  - `npm run build` -> passed (`next build --webpack` static export clean).
  - **Acceptance Test Result:** A brand-new section `<Section id="acceptance-test" reveal="fade-up">` with child grid `data-reveal="fade-up" data-reveal-stagger="100"` animates automatically on viewport entry with zero extra animation code.
- Notes / follow-ups:
  - Refined with Task 3.3 for zero-flash `<head>` reveal initialization and runtime reduced-motion cleanup.

### [Phase 3 / Task 3.3] Zero-flash `<head>` reveal init, observer cleanup, and headless browser verification
- Status: done
- Date: 2026-12-16
- Commit: `55925c1`
- What was done:
  - Added `revealInitScript` synchronously in `src/app/layout.tsx` `<head>` so `html.reveal-ready` is applied prior to first body paint when JS is enabled and `prefers-reduced-motion: reduce` is false (preventing visible-to-hidden flash on first load).
  - Updated `RevealController` in `src/lib/motion/reveal.ts` with runtime `prefers-reduced-motion` change handling, `data-reveal-once="false"` support, and complete observer/listener/WeakSet cleanup in `destroy()`.
  - Verified all 5 motion criteria in headless Chrome against the built static `out/` output.
- Files touched:
  - `src/app/layout.tsx`, `src/lib/motion/reveal.ts`, `docs/DECISIONS.md`, `docs/CHANGELOG.md`, `docs/PROGRESS.md`
- Verification (commands run + result):
  - Headless Chrome CDP check on `out/`:
    - Normal motion (`no-preference`): `revealReadyAtInteractive: true`, `clsBeforeDynamic: 0`, `clsAfterDynamic: 0`, `#hero`, `#acceptance-test`, all 3 staggered children, and a dynamically appended `<section data-reveal="fade-up">` all animated (`data-revealed="true"`, `opacity: 1`).
    - JS disabled: `htmlHasRevealReady: false`, all sections `opacity: 1`, `visibility: visible`, `transform: none`.
    - `prefers-reduced-motion: reduce`: `htmlHasRevealReady: false`, all sections `revealed: "true"`, `opacity: 1`, `transform: none`, `inlineStyle: null`.
  - `npx tsc --noEmit`, `npm run lint`, `npm run build` -> passed cleanly.
- Notes / follow-ups:
  - Phase 3 Motion System complete and verified. Ready for Phase 4: Layout and Shared Components.

---

## Phase 4: Layout and Shared Components

### [Phase 4 / Task 4.1] Build Container, Tag, and polish Section, Card, and Button primitives
- Status: done
- Date: 2026-12-16
- Commit: `fa86789`
- What was done:
  - Created `src/components/layout/container.tsx` (`Container` with `narrow`, `default`, `wide` widths and polymorphic `as` prop).
  - Created `src/components/ui/tag.tsx` (`Tag` monospace pill primitive on design tokens).
  - Updated `src/components/layout/section.tsx` to compose `Container` and include `scroll-mt-16`.
  - Updated `src/components/ui/button.tsx` (`h-10` default >= 40px control height, `accent` variant) and `src/components/ui/card.tsx` (`interactive` hover border token).
- Files touched:
  - `src/components/layout/container.tsx`, `src/components/layout/section.tsx`, `src/components/ui/tag.tsx`, `src/components/ui/button.tsx`, `src/components/ui/card.tsx`, `docs/FILE-MAP.md`, `docs/CHANGELOG.md`, `docs/PROGRESS.md`
- Verification (commands run + result):
  - `npx tsc --noEmit` -> passed (0 errors).
  - `npm run lint` -> passed (0 errors, 0 warnings).
- Notes / follow-ups:
  - Proceeding to Task 4.2 (`ThemeToggle`).

### [Phase 4 / Task 4.2] Implement accessible ThemeToggle component
- Status: done
- Date: 2026-12-16
- Commit: `ed3de11`
- What was done:
  - Created `src/components/layout/theme-toggle.tsx` powered by `useSyncExternalStore` and `lucide-react` (`Sun`, `Moon`) with CSS `.dark` visibility switching (zero hydration flash or layout shift).
  - Synced with `localStorage.getItem("theme")`, `themeInitScript`, and `prefers-color-scheme` changes; exposes accessible `aria-label` and `aria-pressed` states and `size-10` (40px) touch target.
- Files touched:
  - `src/components/layout/theme-toggle.tsx`, `docs/FILE-MAP.md`, `docs/CHANGELOG.md`, `docs/PROGRESS.md`
- Verification (commands run + result):
  - `npx tsc --noEmit` -> passed (0 errors).
  - `npm run lint` -> passed (0 errors, 0 warnings).
- Notes / follow-ups:
  - Proceeding to Task 4.3 (`Header` with mobile menu and `Footer`).

### [Phase 4 / Task 4.3] Build Header with mobile menu and Footer driven by content config
- Status: done
- Date: 2026-12-16
- Commit: `81c91b9`
- What was done:
  - Created `src/components/icons/social-icon.tsx` for shared GitHub, LinkedIn, Mail, and fallback stroke icons.
  - Created `src/components/layout/header.tsx` with sticky backdrop bar, `siteConfig.sections` dynamic nav links, `ThemeToggle`, `data-reveal="fade-in"`, and accessible mobile menu (`aria-expanded`, `aria-controls`, `Escape` key closing + focus restoration, `44px` mobile touch target).
  - Created `src/components/layout/footer.tsx` driven strictly by `profileData`, `siteConfig.sections`, and `contactData.socials` with `data-reveal="fade-up"`.
- Files touched:
  - `src/components/icons/social-icon.tsx`, `src/components/layout/header.tsx`, `src/components/layout/footer.tsx`, `docs/FILE-MAP.md`, `docs/DECISIONS.md`, `docs/CHANGELOG.md`, `docs/PROGRESS.md`
- Verification (commands run + result):
  - `npx tsc --noEmit` -> passed (0 errors).
  - `npm run lint` -> passed (0 errors, 0 warnings).
- Notes / follow-ups:
  - Proceeding to Task 4.4 (wire root layout shell, showcase shared components, and run full verification).

### [Phase 4 / Task 4.4] Wire layout shell, verify responsive & theme behavior, and run quality checks
- Status: done
- Date: 2026-12-16
- Commit: `7289e12`, `e9a63ac`
- What was done:
  - Wired `Header`, `#main-content`, `Footer`, and skip-to-content link in `src/app/layout.tsx`, pulling root `metadata` from `siteConfig.meta`.
  - Updated `src/app/page.tsx` to verify `Section`, `Container`, `Card` (`interactive`), `Tag`, `Badge`, and `Button` with `content/` data and `data-reveal`.
  - Added `Tab`/`Shift+Tab` focus trapping, initial focus management, and desktop resize auto-close to `src/components/layout/header.tsx`.
  - Verified responsive behavior (320px / 768px / 1280px), `ThemeToggle` zero-flash persistence, skip link & visible focus rings, mobile menu focus trap + `Escape`, and Phase 3 new-section animation acceptance in headless Chrome.
- Files touched:
  - `src/app/layout.tsx`, `src/app/page.tsx`, `src/components/layout/header.tsx`, `.prettierrc`, `docs/DECISIONS.md`, `docs/CHANGELOG.md`, `docs/PROGRESS.md`
- Verification (commands run + result):
  - `npm run format:check` -> passed.
  - `npx tsc --noEmit` -> passed (0 errors).
  - `npm run lint` -> passed (0 errors, 0 warnings).
  - `npm run build` -> passed (`next build --webpack` clean static export to `out/`).
  - Headless Chrome CDP check on `out/`:
    - 320px / 768px / 1280px: `horizontalOverflow: false` at all widths (`scrollWidth`: 320, 753, 1265).
    - `ThemeToggle`: toggles `.dark` class, updates `localStorage.theme`, updates `aria-label` and `aria-pressed`.
    - Mobile menu: renders 7 config-driven links, toggles `aria-expanded`, closes on `Escape` and restores focus to toggle button.
    - Console errors / uncaught exceptions: `0`.
- Notes / follow-ups:
  - Phase 4 complete. Ready to merge into `main` and begin Phase 5 (Sections).

---

## Phase 5: Sections

### [Phase 5 / Task 5.1] Source Devicon SVGs, placeholder assets, and build TechIcon
- Status: done
- Date: 2026-12-16
- Commit: `d7302ea`
- What was done:
  - Logged `devicons/devicon@2.18.0` (MIT) in `docs/RESOURCE-LOG.md` and `D-014` in `docs/DECISIONS.md`.
  - Downloaded 14 monochrome `-plain.svg` icons locally under `public/icons/tech/` and built `src/components/icons/tech-icon.tsx` using CSS `mask-image` (`currentColor`) with Lucide fallback.
  - Added local neutral placeholder images and resume PDF (`public/images/`, `public/documents/resume-placeholder.pdf`) and wired `icon` keys in `content/skills.ts`.
- Files touched:
  - `public/icons/tech/*.svg`, `public/images/profile-placeholder.svg`, `public/images/projects/*.svg`, `public/documents/resume-placeholder.pdf`, `src/components/icons/tech-icon.tsx`, `content/skills.ts`, `content/profile.ts`, `docs/RESOURCE-LOG.md`, `docs/DECISIONS.md`, `docs/FILE-MAP.md`, `docs/CHANGELOG.md`, `docs/PROGRESS.md`
- Verification (commands run + result):
  - `npx tsc --noEmit` -> passed (0 errors).
  - `npm run lint` -> passed (0 errors, 0 warnings).
- Notes / follow-ups:
  - Proceeding to Task 5.2 (Hero, About, Skills, Currently Learning).

### [Phase 5 / Task 5.2] Build Hero, About, Skills, and Currently Learning sections
- Status: done
- Date: 2026-12-16
- Commit: `f216893`
- What was done:
  - Built `HeroSection` (name, positioning, View Projects, Download Resume, GitHub/LinkedIn links, status pill; photo kept out of Hero).
  - Built `AboutSection` (bio paragraphs, framed placeholder portrait, location).
  - Built `SkillsSection` (domain-grouped cards with Devicon `<TechIcon />` logos, no proficiency bars).
  - Built `LearningSection` (Currently Learning / Exploring strip).
- Files touched:
  - `src/components/sections/hero-section.tsx`, `src/components/sections/about-section.tsx`, `src/components/sections/skills-section.tsx`, `src/components/sections/learning-section.tsx`, `docs/FILE-MAP.md`, `docs/CHANGELOG.md`, `docs/PROGRESS.md`
- Verification (commands run + result):
  - `npx tsc --noEmit` -> passed (0 errors).
  - `npm run lint` -> passed (0 errors, 0 warnings).
- Notes / follow-ups:
  - Proceeding to Task 5.3 (Projects filter grid and `/projects/[slug]` case study pages).

### [Phase 5 / Task 5.3] Build Projects grid with category filter and `/projects/[slug]` case-study pages
- Status: done
- Date: 2026-12-16
- Commit: `11156d6`
- What was done:
  - Built `ProjectsFilterGrid` (`all`, `ai-ml`, `web`, `data`, `software` category filters, responsive 1/2/3-col scaling for 1, 3, and 15+ projects, overflow tag cap).
  - Built `ProjectsSection` and static case-study route `src/app/projects/[slug]/page.tsx` with `generateStaticParams()`, `generateMetadata()`, and clean omission of empty optional fields (`dataset`, `nextSteps`, `gallery`, optional links).
- Files touched:
  - `src/components/projects/projects-filter-grid.tsx`, `src/components/sections/projects-section.tsx`, `src/app/projects/[slug]/page.tsx`, `docs/FILE-MAP.md`, `docs/CHANGELOG.md`, `docs/PROGRESS.md`
- Verification (commands run + result):
  - `npx tsc --noEmit` -> passed (0 errors).
  - `npm run lint` -> passed (0 errors, 0 warnings).
- Notes / follow-ups:
  - Proceeding to Task 5.4 (Education, Experience, Certifications, Achievements, Notes, Contact, Section Registry, and Home page wiring).

### [Phase 5 / Task 5.4] Build Education, Experience, Certifications, Achievements, Notes, Contact, and wire home page
- Status: done
- Date: 2026-12-16
- Commit: `61c66c3`
- What was done:
  - Built `EducationSection`, `ExperienceSection` (clean empty state when `items` is empty), `CertificationsSection`, `AchievementsSection`, `NotesSection`, and `ContactSection`.
  - Built `src/lib/sections.ts` (`SECTION_REGISTRY` + `getEnabledSections()`) and wired `src/app/page.tsx` to render enabled sections in `siteConfig.sections` order.
- Files touched:
  - `src/components/sections/education-section.tsx`, `src/components/sections/experience-section.tsx`, `src/components/sections/certifications-section.tsx`, `src/components/sections/achievements-section.tsx`, `src/components/sections/notes-section.tsx`, `src/components/sections/contact-section.tsx`, `src/lib/sections.ts`, `src/app/page.tsx`, `docs/FILE-MAP.md`, `docs/CHANGELOG.md`, `docs/PROGRESS.md`
- Verification (commands run + result):
  - `npm run format` -> passed.
  - `npx tsc --noEmit` -> passed (0 errors).
  - `npm run lint` -> passed (0 errors, 0 warnings).
  - `npm run build` -> passed (`/` + all 3 `/projects/[slug]` static pages generated).
- Notes / follow-ups:
  - Proceeding to Task 5.5 (1/3/15 project grid checks, content swaps, empty state & Notes toggle, responsive verification).

### [Phase 5 / Task 5.5] Verify 1/3/15 projects, content swaps, empty states, and responsive checks
- Status: done
- Date: 2026-12-16
- Commit: `54eea31`
- What was done:
  - Fixed `320px` overflow risks (`min-w-0` on grid cards/containers, `whitespace-normal break-all` on long Contact email CTA, `break-words` on Hero `h1`).
  - Executed automated headless Chrome verification across 1, 3, and 15 projects, category filter interactions, empty optional case-study fields (`/projects/tabular-data-analytics-engine`), Experience empty state, Notes toggle, 6-section `content/` live edits, and 320/768/1280px viewports.
  - Restored all temporary test edits in `content/` back to clean placeholders.
- Files touched:
  - `src/components/sections/hero-section.tsx`, `src/components/sections/about-section.tsx`, `src/components/sections/skills-section.tsx`, `src/components/sections/learning-section.tsx`, `src/components/projects/projects-filter-grid.tsx`, `src/components/sections/certifications-section.tsx`, `src/components/sections/achievements-section.tsx`, `src/components/sections/contact-section.tsx`, `docs/CHANGELOG.md`, `docs/PROGRESS.md`
- Verification (commands run + result):
  - `npm run format:check` -> passed.
  - `npx tsc --noEmit` -> passed (0 errors).
  - `npm run lint` -> passed (0 errors, 0 warnings).
  - `npm run build` -> passed (`/` + 3 `/projects/[slug]` static pages).
  - `npm run content:check` -> passed (`content/` cleanly restored with expected placeholders).
  - Headless Chrome: 1, 3, and 15 projects all pass with `horizontalOverflow: false` at `320px`, `768px`, and `1280px`; `consoleErrors: []`; `brokenImages: []`.
- Notes / follow-ups:
  - Phase 5 Sections complete. Ready for Phase 6 (SEO and Metadata).

---

## Phase 6: SEO and Metadata

### [Phase 6 / Task 6.1] Build SEO URL helpers, metadata API config, and JSON-LD Person schema
- Status: done
- Date: 2026-12-16
- Commit: `76155e4`
- What was done:
  - Created `src/lib/seo.ts` with placeholder-safe `getSiteOrigin()`, `getCanonicalUrl()`, and `getSeoKeywords()` derived from `content/site.config.ts` and `content/skills.ts`.
  - Created `src/components/seo/json-ld-person.tsx` generating Schema.org `Person` structured data strictly from `content/`.
  - Enhanced root `metadata` in `src/app/layout.tsx` and case-study `generateMetadata()` in `src/app/projects/[slug]/page.tsx`, and added `D-015`.
- Files touched:
  - `src/lib/seo.ts`, `src/components/seo/json-ld-person.tsx`, `src/app/layout.tsx`, `src/app/projects/[slug]/page.tsx`, `docs/DECISIONS.md`, `docs/FILE-MAP.md`, `docs/CHANGELOG.md`, `docs/PROGRESS.md`
- Verification (commands run + result):
  - `npx tsc --noEmit` -> passed (0 errors).
  - `npm run lint` -> passed (0 errors, 0 warnings).
- Notes / follow-ups:
  - Proceeding to Task 6.2 (Open Graph image, sitemap, robots, manifest, and favicon set).

### [Phase 6 / Task 6.2] Add Open Graph image, sitemap, robots, manifest, and favicon set
- Status: done
- Date: 2026-12-16
- Commit: `1e2f1cc`
- What was done:
  - Created `src/app/opengraph-image.tsx` (1200x630 PNG via `next/og`), `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/manifest.ts`, `src/app/icon.svg`, `src/app/icon.tsx`, `src/app/apple-icon.tsx`, and `public/favicon.ico`.
  - All metadata routes use `dynamic = "force-static"` and read values strictly from `content/`.
- Files touched:
  - `src/app/opengraph-image.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/manifest.ts`, `src/app/icon.svg`, `src/app/icon.tsx`, `src/app/apple-icon.tsx`, `public/favicon.ico`, `docs/FILE-MAP.md`, `docs/CHANGELOG.md`, `docs/PROGRESS.md`
- Verification (commands run + result):
  - `npm run format` -> passed.
  - `npx tsc --noEmit` -> passed (0 errors).
  - `npm run lint` -> passed (0 errors, 0 warnings).
  - `npm run build` -> passed (`/` + 3 `/projects/[slug]` + `/sitemap.xml` + `/robots.txt` + `/manifest.webmanifest` + `/opengraph-image` + `/icon` + `/icon.svg` + `/apple-icon`).
- Notes / follow-ups:
  - Proceeding to Task 6.3 verification.

### [Phase 6 / Task 6.3] Verify static SEO artifacts, JSON-LD payload, and zero 404s
- Status: done
- Date: 2026-12-16
- Commit: `1e2f1cc`
- What was done:
  - Verified exported `out/sitemap.xml`, `out/robots.txt`, `out/manifest.webmanifest`, `out/opengraph-image`, `out/favicon.ico`, `<meta>` tags, and parsed `application/ld+json` `Person` payload.
  - Verified zero 404s and zero console errors in headless Chrome.
- Files touched:
  - `docs/PROGRESS.md`
- Verification (commands run + result):
  - See Phase 6 Gate verification outputs.
- Notes / follow-ups:
  - Phase 6 complete. Ready for Phase 7 (Quality Pass).

---

## Phase 7: Quality Pass

### [Phase 7 / Task 7.1] Log and install pinned quality audit tools (`axe-core`, `pa11y`, `lighthouse`)
- Status: done
- Date: 2026-12-16
- Commit: `02d9bf5`
- What was done:
  - Logged exact >=14-day-old pinned versions (`axe-core@4.14.1`, `pa11y@10.0.0`, `lighthouse@13.6.0`) in `docs/RESOURCE-LOG.md` and installed in `package.json`.
  - Created `scripts/quality-audit.mjs` (`npm run quality:audit`) running mobile Lighthouse, `pa11y`, `axe-core` (light + dark), responsive `320/768/1280px`, and `prefers-reduced-motion` checks.
- Files touched:
  - `package.json`, `package-lock.json`, `scripts/quality-audit.mjs`, `docs/RESOURCE-LOG.md`, `docs/FILE-MAP.md`, `docs/CHANGELOG.md`, `docs/PROGRESS.md`
- Verification (commands run + result):
  - `npm run format`, `npx tsc --noEmit`, `npm run lint` -> passed.
- Notes / follow-ups:
  - Proceeding to Task 7.2 baseline audit.

### [Phase 7 / Task 7.2] Run baseline quality audits and record initial scores
- Status: done
- Date: 2026-12-16
- Commit: `02d9bf5` (run against Phase 6 build)
- What was done:
  - Executed `npm run quality:audit` (`lighthouse` mobile, `pa11y` WCAG2AA, `axe-core` light & dark, responsive `320/768/1280px`, and `prefers-reduced-motion`).
  - Recorded baseline (**Before**) scores and findings below prior to remediation.
- Files touched:
  - `docs/PROGRESS.md`
- Verification (commands run + result):
  - **Before Fixes — Mobile Lighthouse (`/`):** Performance `99`, Accessibility `96`, Best Practices `100`, SEO `92`.
  - **Before Fixes — Mobile Lighthouse (`/projects/ml-predictive-pipeline`):** Performance `80`, Accessibility `100`, Best Practices `100`, SEO `92`.
  - **Before Fixes — `pa11y` (WCAG2AA):** `/` (`0` issues), `/projects/ml-predictive-pipeline` (`0` issues).
  - **Before Fixes — `axe-core`:**
    - `/` Light: `1` serious `color-contrast` violation (`.border-accent > .opacity-80.text-[11px]`, `3.8:1` < `4.5:1`).
    - `/` Dark: `1` serious `color-contrast` violation (`.border-accent > .opacity-80.text-[11px]`, `4.22:1` < `4.5:1`).
    - `/projects/ml-predictive-pipeline` Light & Dark: `0` violations.
  - **Before Fixes — Responsive (`320 / 768 / 1280px`):** `horizontalOverflow: false` at all 3 widths.
  - **Before Fixes — `prefers-reduced-motion`:** `matches: true`, `htmlHasRevealReady: false`, `allVisible: true`.
- Notes / follow-ups:
  - Proceeding to Task 7.3 to remediate: (1) `axe-core` / Lighthouse `color-contrast` on filter count span, (2) Lighthouse `crawlable-anchors` (SEO 92 -> 100), and (3) Case study LCP (`Performance: 80` -> >=95).

### [Phase 7 / Task 7.3] Remediate uncovered accessibility, contrast, SEO, or performance issues
- Status: done
- Date: 2026-12-16
- Commit: `d03854a`
- What was done:
  - Removed `opacity-80` on active category filter counts in `src/components/projects/projects-filter-grid.tsx` to satisfy WCAG AA >= 4.5:1 contrast in both light and dark themes.
  - Updated placeholder URLs in `content/projects.ts` and `content/certifications.ts` to valid RFC 2606 `https://example.com/[PLACEHOLDER: ...]` paths so static links pass Lighthouse `crawlable-anchors` while staying flagged by `npm run content:check`.
  - Removed `data-reveal` from above-the-fold case-study controls/header/hero and set `fetchPriority="high"` + `decoding="sync"` on hero `<img>` in `src/app/projects/[slug]/page.tsx`.
  - Switched `src/lib/motion/reveal.ts` to lazy-load `animejs` via dynamic `import("animejs")`, keeping `data-reveal` elements hidden cleanly via `.reveal-ready` until animation starts and removing `animejs` from the critical initial bundle.
  - Updated `scripts/quality-audit.mjs` to serve `gzip`-compressed static assets (matching Vercel / Cloudflare Pages production hosting) and added automated CDP keyboard navigation testing (skip link -> Enter `#main-content` -> focus-visible outline check).
  - Logged `D-016` in `docs/DECISIONS.md`.
- Files touched:
  - `src/components/projects/projects-filter-grid.tsx`, `content/projects.ts`, `content/certifications.ts`, `src/app/projects/[slug]/page.tsx`, `src/lib/motion/reveal.ts`, `scripts/quality-audit.mjs`, `docs/DECISIONS.md`, `docs/CHANGELOG.md`, `docs/PROGRESS.md`
- Verification (commands run + result):
  - `npm run format`, `npx tsc --noEmit`, `npm run lint`, `npm run build`, `npm run content:check` -> all exited 0 cleanly.
- Notes / follow-ups:
  - All Phase 7 remediations verified in Task 7.4.

### [Phase 7 / Task 7.4] Re-run full quality suite and record final post-fix scores
- Status: done
- Date: 2026-12-16
- Commit: `227cc90` (code & audit) / final `docs` commit on `phase-7-quality`
- What was done:
  - Added defensive text wrapping (`shrink-0`, `min-w-0`, `break-words`, `whitespace-normal`) in `header.tsx`, `hero-section.tsx`, and `about-section.tsx`, and verified `320 / 768 / 1280px` layouts under temporary very long titles and multi-paragraph bios (`0` horizontal overflow on `/` and `/projects/ml-predictive-pipeline`).
  - Extended `scripts/quality-audit.mjs` to test `pa11y` in both light and dark modes (`homeLight`, `homeDark`, `caseStudyLight`, `caseStudyDark`), 12-stop forward `Tab` + `Shift+Tab` backward traversal, and `320px` mobile drawer `Escape` focus restoration.
  - Re-ran the full `npm run quality:audit` suite against the final rebuilt `out/` directory.
- Files touched:
  - `src/components/layout/header.tsx`, `src/components/sections/hero-section.tsx`, `src/components/sections/about-section.tsx`, `scripts/quality-audit.mjs`, `docs/PROGRESS.md`, `docs/CHANGELOG.md`
- Verification (commands run + result):
  - **After Fixes — Mobile Lighthouse (`/`):** Performance `99` (was `99`), Accessibility `100` (was `96`), Best Practices `100` (was `100`), SEO `100` (was `92`).
  - **After Fixes — Mobile Lighthouse (`/projects/ml-predictive-pipeline`):** Performance `96` (`LCP 2.8 s`, was `80` / `LCP 5.5 s`), Accessibility `100` (was `100`), Best Practices `100` (was `100`), SEO `100` (was `92`).
  - **After Fixes — `pa11y` (WCAG2AA Light & Dark):** `homeLight` (`0` issues), `homeDark` (`0` issues), `caseStudyLight` (`0` issues), `caseStudyDark` (`0` issues).
  - **After Fixes — `axe-core`:** `homeLight` (`24` passes, `0` violations — was `1`), `homeDark` (`24` passes, `0` violations — was `1`), `caseStudyLight` (`24` passes, `0` violations), `caseStudyDark` (`24` passes, `0` violations).
  - **After Fixes — Responsive (`320 / 768 / 1280px`):** `horizontalOverflow: false` at all 3 widths (`scrollWidth` `305 / 753 / 1265`), and `overflow: false` (`scrollWidth: 305 / 753 / 1265`) with a 141-char profile title + long bio on `/` and 167-char project title on `/projects/ml-predictive-pipeline`.
  - **After Fixes — `prefers-reduced-motion`:** `matches: true`, `htmlHasRevealReady: false`, `allVisible: true`.
  - **After Fixes — Keyboard Navigation:** `skipLinkFocused: true`, `mainFocusedAfterEnter: true`, `tabStopCount: 12`, `allTabStopsHaveVisibleFocus: true` (`2px solid` outline), `shiftTabMovedBackward: true`, `mobileFocusInsideMenu: true`, `mobileMenuClosedAndReturned: { menuOpen: false, focusReturnedToToggle: true }`.
- Notes / follow-ups:
  - Phase 7 complete with all targets achieved (>= 95 mobile Lighthouse across all 4 categories on both routes, 0 `axe-core` / `pa11y` errors in light and dark themes). Merged into `main` prior to Phase 8.

---

## Phase 8: Handoff

### [Phase 8 / Task 8.1] Author `README.md` and update `docs/ARCHITECTURE.md`
- Status: done
- Date: 2026-12-16
- Commit: `fee5c29`
- What was done:
  - Created root `README.md` covering project overview, tech stack, local dev & audit scripts, folder structure, and links to all guides and logs.
  - Updated `docs/ARCHITECTURE.md` to reflect the completed App Router structure, SEO routes, self-hosted icons, and dynamically imported `animejs` motion engine.
  - Added `README.md` to `docs/FILE-MAP.md`.
- Files touched:
  - `README.md`, `docs/ARCHITECTURE.md`, `docs/FILE-MAP.md`
- Verification (commands run + result):
  - `npx prettier --write README.md docs/ARCHITECTURE.md docs/FILE-MAP.md` -> passed.
- Notes / follow-ups:
  - Proceeding to Task 8.2.

### [Phase 8 / Task 8.2] Finalize plain-language `docs/CONTENT-GUIDE.md` & data-swap checklist
- Status: done
- Date: 2026-12-16
- Commit: `27b036e`
- What was done:
  - Rewrote `docs/CONTENT-GUIDE.md` in plain, non-developer language covering photo/resume replacement, adding projects/case studies, toggling/reordering sections, replacing the experience empty state, adding a new section, and changing the single accent colour cleanly.
  - Added the complete **Final Data-Swap Checklist** covering all `69` placeholders surfaced by `npm run content:check` across `content/*.ts` plus the `5` placeholder files in `public/`.
- Files touched:
  - `docs/CONTENT-GUIDE.md`
- Verification (commands run + result):
  - `npx prettier --write docs/CONTENT-GUIDE.md` -> passed; cross-checked line-by-line against `npm run content:check` output.
- Notes / follow-ups:
  - Proceeding to Task 8.3.

### [Phase 8 / Task 8.3] Create Vercel & Cloudflare Pages deployment guide (`docs/DEPLOYMENT.md`)
- Status: done
- Date: 2026-12-16
- Commit: `edbc8a9`
- What was done:
  - Created `docs/DEPLOYMENT.md` with static-export (`output: "export"` -> `out/`) instructions for Vercel and Cloudflare Pages, highlighting owner-held GitHub repository and custom domain ownership, `siteUrl` sync, DNS/HTTPS setup, and post-deploy verification checklist.
  - Added `docs/DEPLOYMENT.md` to `docs/FILE-MAP.md`.
- Files touched:
  - `docs/DEPLOYMENT.md`, `docs/FILE-MAP.md`
- Verification (commands run + result):
  - `npx prettier --write docs/DEPLOYMENT.md docs/FILE-MAP.md` -> passed.
- Notes / follow-ups:
  - Proceeding to Task 8.4.

### [Phase 8 / Task 8.4] Complete `FILE-MAP.md` & `RESOURCE-LOG.md` audit and final build verification
- Status: done
- Date: 2026-12-16
- Commit: recorded as final commit on `phase-8-handoff`
- What was done:
  - Expanded `public/icons/tech/*.svg` in `docs/FILE-MAP.md` into all 14 explicit icon paths so all `94` tracked files match 1-to-1 (`missingInFileMap: []`, `missingOnDisk: []`).
  - Audited `docs/RESOURCE-LOG.md` against all `23` exact-pinned packages in `package.json` (`missingDeps: []`, `unpinned: []`) and added entries for Schema.org `Person`, self-authored local placeholder assets, and local headless Chrome audit binary.
  - Verified full workspace cleanliness, formatting, strict TypeScript compilation, ESLint, production static export, and `npm run content:check`.
- Files touched:
  - `docs/FILE-MAP.md`, `docs/RESOURCE-LOG.md`, `docs/PROGRESS.md`, `docs/CHANGELOG.md`
- Verification (commands run + result):
  - Programmatic parity audit: `trackedCount: 94`, `fileMapEntries: 94`, `missingInFileMap: []`, `missingOnDisk: []`, `depCount: 23`, `missingDeps: []`, `unpinned: []`.
  - Final checks: `npm run format:check`, `npx tsc --noEmit`, `npm run lint`, `npm run build`, `npm run content:check` -> all exited `0`.
- Notes / follow-ups:
  - Phase 8 complete. Portfolio skeleton ready for owner data swap and merge to `main`.
