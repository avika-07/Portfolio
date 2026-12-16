# Owner Content & Maintenance Guide

Welcome! This guide explains how to put your real details into your portfolio and keep it updated over time.

**You do not need to be a programmer or edit any website layout files.** Almost everything you will ever want to change lives inside plain text files in the **`content/`** folder and media files inside the **`public/`** folder.

---

## 1. Golden Rules Before You Edit

1. **Always check your work with `npm run content:check`.**
   Open a terminal in the project folder and run:
   ```bash
   npm run content:check
   ```
   It scans the `content/` folder and prints a clear list of every `[PLACEHOLDER: ...]` text still waiting for your real details. When it reports **0 remaining placeholders**, your swap is done.
2. **Keep quotes and commas intact.**
   Inside `content/*.ts` files, text values sit inside quotes (`"like this"`) and items in lists are separated by commas (`,`). If you use a double quote inside text, write `'` (single quote) or `\"` instead.
3. **Preview changes locally before publishing.**
   Run `npm run dev` to preview live at `http://localhost:3000`, and run `npm run build` before deploying to make sure there are zero typos in file structure.

---

## 2. Which File Controls What?

| File | What it controls |
| :--- | :--- |
| `content/site.config.ts` | Browser tab title, site description, domain URL, accent colour config, which sections are shown, and section order |
| `content/profile.ts` | Your name, headline, positioning statement, bio paragraphs, portrait photo path, city, availability badge, and resume PDF path |
| `content/projects.ts` | All project cards and their full case-study pages (`/projects/<slug>`) |
| `content/skills.ts` | Technical skills grouped into cards (with icons — no percentage bars) |
| `content/learning.ts` | The "Currently Learning / Exploring" strip |
| `content/education.ts` | University/college degree, semester, coursework, and honors |
| `content/experience.ts` | Internships/experience (currently renders a clean empty state until you add an entry) |
| `content/certifications.ts` | Verified courses & certifications |
| `content/achievements.ts` | Hackathons, competitions, and academic honors |
| `content/notes.ts` | Optional short technical notes (turned off by default) |
| `content/contact.ts` | Email address, availability note, GitHub, and LinkedIn links |

---

## 3. Common Tasks (Step-by-Step)

### A. Replace Your Photo and Resume PDF

1. **Prepare your photo:**
   - Crop your photo square or portrait (`~600x600px` is plenty) and compress it below `150 KB` (`.webp` or `.jpg` works well).
   - Save it into `public/images/`, for example: `public/images/profile.webp`.
2. **Prepare your resume:**
   - Export your resume as a PDF (`< 1 MB`) and save it into `public/documents/`, for example: `public/documents/resume.pdf`.
3. **Point `content/profile.ts` to the new files:**
   ```ts
   photo: {
     src: "/images/profile.webp",
     alt: "Portrait of Your Full Name",
   },
   resumePath: "/documents/resume.pdf",
   ```
   *(Paths starting with `/` automatically look inside `public/`. Do **not** include `public` in the path.)*

---

### B. Add a New Project (With Case Study Page)

Open `content/projects.ts` and add a new object inside `items: [ ... ]` (put newer/featured projects near the top):

```ts
{
  slug: "churn-prediction-model", // becomes /projects/churn-prediction-model (lowercase + hyphens only)
  title: "Customer Churn Prediction Pipeline",
  summary: "One- or two-sentence plain summary shown on the project card and top of the case study.",
  category: "ai-ml", // pick ONE: "ai-ml" | "web" | "data" | "software"
  tags: ["Python", "scikit-learn", "Pandas"],
  status: "completed", // pick ONE: "completed" | "in-progress" | "prototyped" | "archived"
  featured: true,
  date: "2027-01",
  links: {
    github: "https://github.com/your-username/your-repo",
    // Optional links below — delete any line you don't have yet:
    demo: "https://your-demo-link.com",
    notebook: "https://github.com/your-username/your-repo/blob/main/notebook.ipynb",
    writeup: "https://your-writeup-link.com",
  },
  images: {
    hero: "/images/projects/churn-hero.webp", // place image in public/images/projects/
    // gallery: ["/images/projects/churn-chart.webp"], // optional
  },
  caseStudy: {
    problem: "What problem did you solve and why did it matter?",
    dataset: "Optional: dataset name, row/column count, and cleaning notes (delete line if N/A).",
    approach: "How you built, tested, and validated your solution.",
    stack: ["Python 3.12", "scikit-learn", "Pandas"],
    results: [
      { metric: "F1-Score", value: "0.89" },
      { metric: "Cross-Val ROC-AUC", value: "0.93" },
    ],
    learnings: [
      "First key technical lesson from building this project.",
      "Second lesson or trade-off you discovered.",
    ],
    nextSteps: [
      "Optional future improvement (delete this block if none).",
    ],
  },
},
```

**Tip:** Every optional field you leave out (`dataset`, `demo`, `notebook`, `writeup`, `gallery`, `nextSteps`) hides automatically on the page with no empty boxes.

---

### C. Enable, Disable, or Reorder Sections

Open `content/site.config.ts` and look at the `sections` list:

- **Turn a section on or off:** change `enabled: true` or `enabled: false` (for example, set `id: "notes"` to `enabled: true` once you write your first technical note in `content/notes.ts`).
- **Show or hide in the top navigation bar:** change `navVisible: true` or `navVisible: false`.
- **Change order on the page:** update the `order` numbers (`1`, `2`, `3`, ...).

---

### D. Add an Experience Entry (Replacing the Empty State)

Open `content/experience.ts`. Right now `items` is empty (`[]`), which displays a clean, intentional note stating you are focused on academic foundations and open to internships. When you complete an internship, research assistantship, or relevant part-time role, add an entry inside `items: [ ... ]`—the empty state automatically disappears and renders your experience cards.

---

### E. Add a Brand-New Section Later

If you ever want an extra section beyond the 11 built-in ones:

1. Create a section file under `src/components/sections/` wrapped in `<Section id="your-section" eyebrow="12 / LABEL" title="Section Title" reveal="fade-up">`.
2. Register `your-section` in `src/lib/sections.ts` (`SECTION_REGISTRY`).
3. Add `{ id: "your-section", enabled: true, label: "Your Label", navVisible: true, order: 12 }` to `content/site.config.ts`.

Animations work automatically through `<Section>` and `data-reveal` with zero extra animation code.

---

### F. Change the Single Accent Colour

Your site uses one restrained accent colour for links, badges, and highlights. To change it:

1. Open `src/app/globals.css`:
   - In `:root` (Light Mode), update `--accent`, `--accent-hover`, and `--accent-soft`.
   - In `.dark` (Dark Mode), update `--accent`, `--accent-hover`, and `--accent-soft`.
2. Open `content/site.config.ts` and update `accent.light` and `accent.dark` to the matching hex codes (used when generating your share card and PNG favicons).
3. *(Optional)* Update the `.dot` fill hex in `src/app/icon.svg` to match your dark-mode accent.
4. **Check contrast:** Keep the light-mode accent dark enough for white text/background contrast (`>= 4.5:1`), and the dark-mode accent bright enough on dark `#09090b` / `#111114` surfaces (`>= 4.5:1`). You can verify anytime with `npm run build && npm run quality:audit`.

---

## 4. Final Data-Swap Checklist (Driven by `npm run content:check`)

Run `npm run content:check` as you work through this list. Currently **69 placeholders** across `content/` and **5 placeholder asset files** in `public/` need replacing with real details:

### Step 1 — Identity, Domain & Site Metadata (`content/site.config.ts` — 5 items)
- [ ] Line 5: Replace `Candidate Name` in `meta.title`
- [ ] Line 6: Replace `Candidate Name` in `meta.titleTemplate`
- [ ] Line 8: Replace `meta.description` summary for search results and link previews
- [ ] Line 9: Replace `your-domain.com` in `meta.siteUrl` (must be `"https://yourdomain.com"`)
- [ ] Line 11: Replace `Candidate Name` in `meta.author`

### Step 2 — Profile, Photo & Resume (`content/profile.ts` — 8 items + `public/` assets)
- [ ] Line 4: Replace `name` (`Candidate Full Name`)
- [ ] Line 5: Replace `headline` (`BCA Student & Aspiring AI/ML Engineer`)
- [ ] Line 7: Replace `positioning` (one-line career positioning statement)
- [ ] Line 9: Replace `bio[0]` (first bio paragraph)
- [ ] Line 10: Replace `bio[1]` (second bio paragraph)
- [ ] Line 14: Replace `photo.alt` (`Portrait of Candidate Name`)
- [ ] Line 16: Replace `location` (`City, Country`)
- [ ] Line 20: Replace `statusIndicator.label` (or set `active: false` if not seeking roles)
- [ ] Replace `public/images/profile-placeholder.svg` with your real portrait image and update `photo.src`
- [ ] Replace `public/documents/resume-placeholder.pdf` with your real PDF resume and update `resumePath`

### Step 3 — Contact & Social Profiles (`content/contact.ts` — 9 items)
- [ ] Line 8: Replace `description` (what opportunities you are looking for)
- [ ] Line 9: Replace `email` (`candidate.email@example.com`)
- [ ] Line 11: Replace `availabilityNote`
- [ ] Lines 15–16: Replace GitHub `label` and `url` (`username`)
- [ ] Lines 21–22: Replace LinkedIn `label` and `url` (`username`)
- [ ] Lines 27–28: Replace Email social `label` and `url` (`mailto:...`)

### Step 4 — Projects & Case Studies (`content/projects.ts` — 31 items + hero images)
- [ ] **Project 1 (lines 11–50):** Replace `title`, `summary`, `github`/`demo`/`notebook` links, `problem`, `dataset`, `approach`, two `results` rows, two `learnings`, and `nextSteps` (or remove/replace unused projects)
- [ ] **Project 2 (lines 56–83):** Replace `title`, `summary`, `github` link, `problem`, `approach`, `results` metric, and `learnings`
- [ ] **Project 3 (lines 89–116):** Replace `title`, `summary`, `github` link, `problem`, `approach`, `results` metric, and `learnings`
- [ ] Replace `public/images/projects/project-one-hero.svg`, `project-two-hero.svg`, and `project-three-hero.svg` with real project screenshots/diagrams and update each project's `images.hero` path

### Step 5 — Education, Learning, Certifications & Achievements
- [ ] `content/education.ts` (3 items): Replace `institution` (line 11), `location` (line 12), and `honors` (line 25)
- [ ] `content/learning.ts` (3 items): Replace the 3 learning topic descriptions (lines 14, 21, 28) with what you are studying now
- [ ] `content/certifications.ts` (4 items): Replace certification `title` (line 10), `issuer` (line 11), `credentialId` (line 13), and `url` (line 14), or empty `items: []` if none yet
- [ ] `content/achievements.ts` (3 items): Replace achievement `title` (line 10), `issuer` (line 11), and `description` (line 14), or empty `items: []` if none yet

### Step 6 — Optional / Review Sections
- [ ] `content/skills.ts` (`✓ READY`): Review the skill groups and remove/add items to match only tools you actually use
- [ ] `content/experience.ts` (`✓ READY`): Leave `items: []` for the clean empty state, or add internships when earned
- [ ] `content/notes.ts` (3 items): Remains hidden while `notes.enabled` is `false` in `content/site.config.ts`; replace lines 11, 13, 18 before setting `enabled: true`

### Step 7 — Final Verification Before Deploying
- [ ] Run `npm run content:check` — confirm `Found 0 remaining placeholder(s)`
- [ ] Run `npm run type-check && npm run lint && npm run build` — confirm all pass cleanly
- [ ] Follow [docs/DEPLOYMENT.md](DEPLOYMENT.md) to publish to Vercel or Cloudflare Pages under your own GitHub & domain accounts
