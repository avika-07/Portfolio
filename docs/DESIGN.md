# Design System (`DESIGN.md`)

Seeded from awesome-design-md/vercel (MIT), adapted for this project.

## 1. Identity & Adaptation Notes

- **Seed source:** `VoltAgent/awesome-design-md/design-md/vercel/DESIGN.md` (MIT).
- **What was kept from the seed:**
  - Crisp neutral monochrome surface ladder (`canvas`, `canvas-soft`, `surface-subtle`, 1px `hairline` borders).
  - Typographic discipline: geometric sans (`Geist`) with weight `600` display ceiling and subtle negative tracking, paired with `Geist Mono` (`12px–13px`) for technical eyebrows, dates, tags, and status indicators.
  - 4px spacing grid, generous section breathing room, and delicate hairline + stacked-shadow elevation rather than heavy drop shadows.
- **What was intentionally adapted into an independent identity:**
  - **Removed** all multi-stop hero mesh gradients, neon cyan/magenta/amber accents, and product-marketing chrome.
  - **Added** first-class light and dark mode parity (`:root` and `.dark`) with **one** restrained precision-blue accent (`--accent`), tuned so both modes meet WCAG AA (`>= 4.5:1`) contrast.
  - **Darkened** muted text (`#595959` light / `#a1a1aa` dark) so captions, dates, and metadata pass WCAG AA contrast on every surface.

## 2. Colour Tokens

All colours are defined as CSS custom properties in `src/app/globals.css` and mapped into Tailwind theme variables.

### Neutral Surface & Text Ramp

| Token | Role | Light (`:root`) | Dark (`.dark`) | Notes |
|---|---|---|---|---|
| `--bg` | Page background canvas | `#fafafa` | `#09090b` | High-key neutral light / deep neutral dark |
| `--surface` | Card & elevated panel | `#ffffff` | `#111114` | Primary content container surface |
| `--surface-subtle` | Tags, inset panels, hover | `#f4f4f5` | `#18181b` | Subtle recessed or interactive surface |
| `--border` | Hairline 1px dividers | `#e4e4e7` | `#27272a` | Card edges, table rows, section dividers |
| `--border-strong` | Hover/active border | `#d4d4d8` | `#3f3f46` | Emphasized outline on hover/focus |
| `--text-primary` | Headings & primary copy | `#171717` | `#fafafa` | Near-black / near-white |
| `--text-secondary` | Body summaries & prose | `#404040` | `#c4c4cc` | Comfortable long-form reading contrast |
| `--text-muted` | Dates, eyebrows, captions | `#595959` | `#a1a1aa` | >= 4.5:1 WCAG AA contrast verified |

### Single Accent Colour

| Token | Role | Light (`:root`) | Dark (`.dark`) | Contrast |
|---|---|---|---|---|
| `--accent` | Primary accent, links, focus ring | `#005fcc` | `#60a5fa` | >= 5.9:1 on `--bg`/`--surface` |
| `--accent-hover` | Accent hover state | `#004ca3` | `#93c5fd` | Darkened light / lightened dark |
| `--accent-soft` | Subtle accent tint background | `#eef5ff` | `#172554` | Active filter pills & status tint |
| `--accent-foreground` | Text on solid `--accent` | `#ffffff` | `#09090b` | >= 6.4:1 |

### Semantic Tokens (Restrained UI States Only)

| Token | Role | Light | Dark |
|---|---|---|---|
| `--primary` | High-contrast neutral CTA fill | `#171717` | `#fafafa` |
| `--primary-foreground` | Text on `--primary` CTA | `#ffffff` | `#09090b` |
| `--destructive` | Error / validation state | `#c81e1e` | `#f87171` |

## 3. Typography

Self-hosted via `geist` (`Geist` + `Geist Mono`), exposed through `--font-sans` and `--font-mono`:

| Role | Font | Size / Line Height | Weight | Tracking | Usage |
|---|---|---|---|---|---|
| `display-xl` | Sans | `2.5rem–3rem` / `1.08` | `600` | `-0.04em` | Hero display heading |
| `display-lg` | Sans | `1.75rem–2rem` / `1.2` | `600` | `-0.03em` | Section titles & case study headers |
| `display-md` | Sans | `1.25rem–1.5rem` / `1.3` | `600` | `-0.02em` | Card titles & sub-headings |
| `body-lg` | Sans | `1.125rem` / `1.6` | `400` | `-0.005em` | Hero positioning & lead copy |
| `body-md` | Sans | `1rem` / `1.6` | `400` | `0` | Body prose & descriptions |
| `body-sm` | Sans | `0.875rem` / `1.5` | `400–500` | `0` | Nav links, secondary metadata, buttons |
| `mono-eyebrow` | Mono | `0.75rem` / `1.35` | `500` | `0.06em` | Uppercase section eyebrows (`01 / ABOUT`) |
| `mono-label` | Mono | `0.75rem–0.8125rem` / `1.4` | `400` | `0` | Dates, tags, metrics, status badges |

Rules:
- Never use font weights heavier than `600` for headings.
- Keep narrative copy in `Geist` sans; reserve `Geist Mono` strictly for technical identifiers, dates, tags, metrics, and section indices.

## 4. Layout, Spacing & Elevation

- **Base unit:** `4px`.
- **Container:** Centered `max-w-[1120px]` with `16px` (`px-4`) mobile gutters, `24px` (`sm:px-6`) tablet gutters, and `32px` (`lg:px-8`) desktop gutters.
- **Section rhythm:** Generous vertical padding (`64px` mobile / `96px` desktop) separated by crisp `1px` hairline dividers or clean whitespace.
- **Radii:**
  - `--radius-sm`: `6px` (buttons, inputs, compact controls)
  - `--radius-md`: `8px` (cards, case study callouts)
  - `--radius-lg`: `12px` (feature containers, photo frame)
  - `--radius-full`: `9999px` (status pills, category filter tags)
- **Elevation:**
  - Default cards sit flat with a `1px solid var(--border)` hairline border and an ultra-subtle stacked shadow in light mode (`0 1px 1px rgb(0 0 0 / 0.03), 0 2px 4px rgb(0 0 0 / 0.03)`).
  - Hover transitions shift `--border` to `--border-strong` without heavy drop shadows or bouncy scaling.

## 5. Accessibility & Motion Rules

- **Focus rings:** Visible `2px` solid `--accent` outline with `2px` offset on `:focus-visible`.
- **Keyboard & touch targets:** Interactive controls maintain `>= 40px` height (`44px` on mobile touch targets).
- **Motion:** Subtle `12px` fade-and-rise (`480ms`, `outCubic`) via `anime.js` v4 (`data-reveal`), progressively enhanced and disabled automatically under `prefers-reduced-motion: reduce`.
