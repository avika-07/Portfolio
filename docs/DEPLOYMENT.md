# Deployment Guide (Vercel & Cloudflare Pages)

This portfolio exports to plain, fast static HTML/CSS/JS files inside the `out/` folder (`output: "export"` in `next.config.ts`). It requires **no backend server, no database, and no runtime API keys**.

Both **Vercel** and **Cloudflare Pages** offer generous free tiers for personal static websites.

---

## 1. Before Deploying: Ownership & Pre-Flight Checks

Keep all long-term ownership in the **portfolio owner's own accounts** so she stays in complete control for the next 2–3+ years:

1. **GitHub Repository in the Owner's Name:**
   - Create a repository under the owner's personal GitHub account (e.g. `https://github.com/<owner-username>/portfolio`), or transfer ownership to her GitHub account (`Settings -> General -> Transfer ownership`).
   - Push the completed `main` branch to that repository:
     ```bash
     git remote set-url origin https://github.com/<owner-username>/portfolio.git
     git push -u origin main
     ```
2. **Domain Registration in the Owner's Name:**
   - Register your custom domain (for example `yourname.dev` or `yourname.com`) using an account in the **owner's own name and email** (such as Cloudflare Registrar, Porkbun, or Namecheap).
   - Put that exact URL into `content/site.config.ts`:
     ```ts
     siteUrl: "https://yourname.dev",
     ```
     *(This automatically updates `sitemap.xml`, `robots.txt`, canonical `<link>` tags, Open Graph previews, and Schema.org `Person` JSON-LD.)*
3. **Final Local Pre-Flight Check:**
   ```bash
   npm run content:check   # Should report 0 remaining placeholders
   npm run type-check
   npm run lint
   npm run build           # Confirms static out/ builds cleanly
   ```

---

## 2. Option A: Deploy on Vercel (Static Export)

1. Sign in to [vercel.com](https://vercel.com) using the **owner's GitHub account** (`Hobby` free plan).
2. Click **Add New... -> Project** and import `<owner-username>/portfolio`.
3. Under **Configure Project -> Build and Output Settings**:
   - **Framework Preset:** `Next.js`
   - **Build Command:** `npm run build`
   - **Output Directory:** `out` *(override if needed; `next.config.ts` uses `output: "export"`)*
   - **Install Command:** `npm ci`
   - **Node.js Version:** `20.x` (or `22.x` LTS under Project Settings -> Build & Deployment)
4. Click **Deploy**. Every future `git push` to `main` automatically rebuilds and publishes the site.
5. **Attach Custom Domain (in Owner's Name):**
   - Go to **Project -> Settings -> Domains**, enter your domain (`yourname.dev` + `www.yourname.dev`).
   - Add the exact `A` (`76.76.21.21` or Vercel's current shown IP) and `CNAME` (`cname.vercel-dns.com` or project-specific record shown in the dashboard) at your registrar.
   - Wait for Vercel to issue the automatic TLS/HTTPS certificate.

---

## 3. Option B: Deploy on Cloudflare Pages (Static Export)

1. Sign in to [dash.cloudflare.com](https://dash.cloudflare.com) using an account in the **owner's name**.
2. Go to **Workers & Pages -> Create -> Pages -> Connect to Git** and authorize `<owner-username>/portfolio`.
3. Under **Build settings**:
   - **Production branch:** `main`
   - **Framework preset:** `Next.js (Static HTML Export)` (or `None`)
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - **Environment variables:** add `NODE_VERSION` = `20` (or `22`)
4. Click **Save and Deploy**. Every future `git push` to `main` automatically deploys.
5. **Attach Custom Domain (in Owner's Name):**
   - Go to **Custom domains -> Set up a custom domain** inside your Pages project and follow the DNS prompt (Cloudflare configures the `CNAME` and automatic HTTPS certificate automatically if your DNS is hosted on Cloudflare).
6. **Optional Clean URL Handling:** Static pages export as `projects/<slug>.html` alongside `index.html`; both Vercel and Cloudflare Pages serve clean `/projects/<slug>` URLs automatically.

---

## 4. Post-Deploy Verification Checklist

Once your custom domain is live, verify these items in a browser:

- [ ] `https://yourname.dev` loads over HTTPS with no mixed-content or console warnings
- [ ] Every project card navigates to `https://yourname.dev/projects/<slug>` with zero 404s
- [ ] `https://yourname.dev/robots.txt` and `https://yourname.dev/sitemap.xml` load and list your real domain
- [ ] Sharing `https://yourname.dev` shows the generated `opengraph-image` card and real name/description
- [ ] "Download Resume" downloads your real PDF from `public/documents/`
- [ ] Light and dark theme toggle works and persists across page reloads
