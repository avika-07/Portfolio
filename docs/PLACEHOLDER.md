# Placeholder Replacement Guide (`docs/PLACEHOLDER.md`)

This document is your **complete, line-by-line reference** for replacing every placeholder in the portfolio with real information before launching.

> **Quick rule:** You only need to edit files inside **`content/`** and replace the sample media files inside **`public/`**. Never edit React components under `src/`.

---

## How to Use This Guide

1. Open the file listed in each section below.
2. Replace every `[PLACEHOLDER: ...]` string with your real text, keeping the surrounding quotes (`"..."`) and commas (`,`).
3. After editing, run:
   ```bash
   npm run content:check
   ```
   When it prints **`Found 0 remaining placeholder(s)`**, every text placeholder is done.
4. Run `npm run type-check && npm run lint && npm run build` to confirm everything builds cleanly.

---

## 1. Site Identity & Domain (`content/site.config.ts`) — 5 Placeholders

Controls browser tab titles, search-engine descriptions, Open Graph share cards, `sitemap.xml`, `robots.txt`, and canonical URLs.

| Line | Field | What to put instead | Example |
| :--- | :--- | :--- | :--- |
| 5 | `meta.title` | Her full name + `" — Portfolio"` | `"Avika Sharma — Portfolio"` |
| 6 | `meta.titleTemplate` | `"%s \| "` + her full name (`%s` is replaced automatically by project titles) | `"%s \| Avika Sharma"` |
| 8 | `meta.description` | 1–2 sentence summary for Google & link previews (120–160 characters) | `"BCA student focused on machine learning pipelines, data analysis, and clean software engineering."` |
| 9 | `meta.siteUrl` | Her real custom domain starting with `https://` (no trailing slash) | `"https://avikasharma.dev"` |
| 11 | `meta.author` | Her full name | `"Avika Sharma"` |

**Optional in this file:**
- `sections`: Set `enabled: true` on `id: "notes"` only when she writes real notes in `content/notes.ts`.

---

## 2. Profile, Photo & Resume (`content/profile.ts` + `public/`) — 8 Text Placeholders + 2 Files

Controls the Hero section, About section, header name, and Resume download button.

| Line | Field | What to put instead | Example |
| :--- | :--- | :--- | :--- |
| 4 | `name` | Her full name | `"Avika Sharma"` |
| 5 | `headline` | Short role/student label shown above her name | `"BCA Student · AI/ML & Software"` |
| 7 | `positioning` | 1–2 sentence career positioning statement | `"Building machine learning workflows and reliable software grounded in computer science fundamentals."` |
| 9 | `bio[0]` | First About paragraph (academic background, current semester, core CS focus) | `"I am a 3rd-semester BCA student focusing on algorithms, linear algebra, and applied machine learning."` |
| 10 | `bio[1]` | Second About paragraph (what she builds, tools she enjoys, career direction) | `"I enjoy turning messy datasets into reproducible pipelines and writing clean, well-tested software."` |
| 14 | `photo.alt` | Accessible description of her portrait | `"Portrait of Avika Sharma"` |
| 16 | `location` | City and country | `"Bengaluru, India"` |
| 20 | `statusIndicator.label` | Short availability pill text (or set `active: false` on line 19 to hide the pill) | `"Open to AI/ML & SWE internships"` |

**Media files to replace in `public/`:**
1. **Portrait photo (`public/images/profile-placeholder.svg`):**
   - Save a real square/portrait photo (recommended `~600x600px`, compressed `< 150 KB` as `.webp` or `.jpg`) into `public/images/`, e.g. `public/images/profile.webp`.
   - Update `photo.src` in `content/profile.ts` to `"/images/profile.webp"`.
2. **Resume PDF (`public/documents/resume-placeholder.pdf`):**
   - Save her real resume PDF (`< 1 MB`) into `public/documents/`, e.g. `public/documents/Avika-Sharma-Resume.pdf`.
   - Update `resumePath` in `content/profile.ts` to `"/documents/Avika-Sharma-Resume.pdf"`.

---

## 3. Contact & Social Links (`content/contact.ts`) — 9 Placeholders

Controls the Contact section, Hero social buttons, and Footer links.

| Line | Field | What to put instead | Example |
| :--- | :--- | :--- | :--- |
| 8 | `description` | 1–2 sentences on what opportunities she is open to | `"Open to student internships, research collaborations, and entry-level engineering roles."` |
| 9 | `email` | Her real email address | `"avika@example.com"` |
| 11 | `availabilityNote` | Short response-time note | `"Usually responds within 24–48 hours."` |
| 15 | `socials[0].label` | Display text for GitHub | `"github.com/avikasharma"` |
| 16 | `socials[0].url` | Full GitHub profile URL | `"https://github.com/avikasharma"` |
| 21 | `socials[1].label` | Display text for LinkedIn | `"linkedin.com/in/avikasharma"` |
| 22 | `socials[1].url` | Full LinkedIn profile URL | `"https://linkedin.com/in/avikasharma"` |
| 27 | `socials[2].label` | Display text for Email | `"avika@example.com"` |
| 28 | `socials[2].url` | `mailto:` link with her real email | `"mailto:avika@example.com"` |

---

## 4. Projects & Case Studies (`content/projects.ts`) — 31 Placeholders + 3 Hero Images

Each entry in `items: [ ... ]` creates a card in the Projects grid **and** a dedicated static case-study page at `/projects/<slug>`.

### What to replace for each project:
- **Basic card info:**
  - `slug`: URL-friendly lowercase ID (e.g. `"churn-prediction-pipeline"`).
  - `title`: Real project name.
  - `summary`: 1–2 sentence summary of what it does and why it matters.
  - `category`: Must be one of `"ai-ml" | "web" | "data" | "software"`.
  - `tags`: Array of 3–6 technologies used (e.g. `["Python", "scikit-learn", "Pandas"]`).
  - `date`: `"YYYY-MM"` format (e.g. `"2026-10"`).
- **Links (`links`):**
  - `github`: Real repository URL.
  - `demo`, `notebook`, `writeup`: Replace with real URLs, **or delete the line** if not applicable (missing links hide automatically).
- **Hero image (`images.hero`):**
  - Replace `public/images/projects/project-one-hero.svg`, `project-two-hero.svg`, and `project-three-hero.svg` with real screenshots/architecture diagrams (`1200x675` or 16:9 `.webp`/`.png`, `< 200 KB`) saved in `public/images/projects/`, and update each `images.hero` path.
- **Case study (`caseStudy`):**
  - `problem`: What problem was solved.
  - `dataset`: *(Optional)* Dataset source, size, and cleaning notes. Delete line if not a data/ML project.
  - `approach`: How it was built, modeled, or tested.
  - `stack`: Technologies/libraries used.
  - `results`: Array of `{ metric, value }` pairs (e.g. `{ metric: "F1-Score", value: "0.89" }`).
  - `learnings`: 1–3 concise bullet points of what she learned.
  - `nextSteps`: *(Optional)* Future improvements. Delete if none.

> **Tip:** If she only has 1 or 2 real projects right now, remove the unused placeholder objects from `items: [ ... ]`—the grid adapts cleanly to 1, 2, 3, or 15+ projects.

---

## 5. Education (`content/education.ts`) — 3 Placeholders

| Line | Field | What to put instead | Example |
| :--- | :--- | :--- | :--- |
| 11 | `institution` | Name of her university or college | `"Christ University"` |
| 12 | `location` | City and country | `"Bengaluru, India"` |
| 25 | `honors` | Academic distinction/scholarship (or delete the `honors` line if none) | `"Dean's List — Semester 2"` |

---

## 6. Currently Learning (`content/learning.ts`) — 3 Placeholders

Replace the 3 `description` strings (lines 14, 21, 28) with what she is actively studying right now (or edit `topic` / `focus` to match her current semester).

---

## 7. Certifications (`content/certifications.ts`) — 4 Placeholders

| Line | Field | What to put instead |
| :--- | :--- | :--- |
| 10 | `title` | Exact name of the course or certification |
| 11 | `issuer` | Issuing platform or institution (e.g. `Coursera`, `DeepLearning.AI`, `NPTEL`) |
| 13 | `credentialId` | Real credential ID (or delete line if none) |
| 14 | `url` | Verification URL (or delete line if none) |

*If she does not have any certifications yet, set `items: []`.*

---

## 8. Achievements (`content/achievements.ts`) — 3 Placeholders

| Line | Field | What to put instead |
| :--- | :--- | :--- |
| 10 | `title` | Real award, hackathon placement, or academic honor |
| 11 | `issuer` | Organizing body or institution |
| 14 | `description` | 1–2 sentence description of what she built or earned |

*If she does not have any achievements to list yet, set `items: []`.*

---

## 9. Notes (`content/notes.ts`) — 3 Placeholders *(Optional, Hidden by Default)*

The Notes section is **disabled by default** (`enabled: false` in `content/site.config.ts`). You can leave `content/notes.ts` as-is for now, or replace lines 11, 13, and 18 with a real technical note before setting `enabled: true`.

---

## 10. Ready Files (No Placeholders, Review Only)

- **`content/skills.ts` (`✓ READY`):** Already populated with grouped skills (`Machine Learning & Data`, `Software Development`, `Tools & Environment`). Review and remove any tool she has not used yet, or add new ones.
- **`content/experience.ts` (`✓ READY`):** Intentionally set to `items: []` so it renders a clean empty state until she adds her first internship or role.
