# Personal Portfolio Website — Dark Minimal Theme

A fast, accessible, dark-first personal portfolio website built with semantic HTML5, modern CSS, and vanilla JavaScript modules (ES2020). Designed specifically for engineering students to showcase projects, skills, certifications, and contact information with zero framework dependencies and zero build step.

![Portfolio Screenshot](assets/img/og-image.png)

---

## Quick Start (Run Locally)

Because ES modules are subject to browser CORS policies when opened via the `file://` protocol, run a local development server:

```bash
# Using Python 3 (built-in on most systems)
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your web browser.

---

## Edit Your Details

All personal content is managed in a single file: [`js/config.js`](file:///c:/Users/INDRAAJITB/Downloads/p01/js/config.js). You never need to touch HTML or CSS to change your info.

### Configuration Fields Table

| Field | Type | Description | Example / Default |
| :--- | :--- | :--- | :--- |
| `name` | string | Full name displayed in the hero, loader, and footer | `"Indraajit B"` |
| `firstName` | string | First name for navigation logo / branding | `"Indraajit"` |
| `role` | string | Subtitle / current academic or professional role | `"Second-year engineering student"` |
| `status` | string | Status pill shown in hero (leave empty to hide) | `"Open to internships"` |
| `tagline` | string | Short introductory elevator pitch | `"Engineering student building with Python, AI and the web."` |
| `about` | array | 2 short paragraphs introducing yourself | `["I build...", "I join hackathons..."]` |
| `photo` | string | Relative path to profile image (leave `""` for monogram fallback) | `"assets/img/profile.webp"` |
| `location` | string | City, State or Region (leave empty to hide) | `"Tamil Nadu, India"` |
| `email` | string | Contact email address used by the mailto form | `"you@example.com"` |
| `whatsapp` | string | Digits only with country code (no `+`, dashes, or spaces) | `"910000000000"` |
| `resumeUrl` | string | Path to resume PDF; reveals "Download CV" button | `""` or `"assets/resume.pdf"` |
| `replyNote` | string | Note displayed next to contact links | `"Usually replies within a day."` |
| `socials` | object | Social media profile URLs (GitHub, LinkedIn, Instagram, X, YouTube) | `{ github: "https://github.com/...", ... }` |
| `services` | array | Services or areas of expertise (`title`, `description`) | `[{ title: "Web development", description: "..." }]` |
| `projects` | array | Projects with case studies and tags | See "Add a Project" below |
| `process` | array | Step-by-step workflow (`title`, `description`) | `[{ title: "Discovery", description: "..." }]` |
| `skills` | array | Skills grouped by category (`group`, `items[]`) | `[{ group: "Languages", items: ["Python", "C"] }]` |
| `certificates` | array | Courses & certifications (`title`, `issuer`, `date`, `link`) | `[{ title: "...", issuer: "...", date: "2026-10" }]` |
| `achievements` | array | Competitions, hackathons, awards (`title`, `detail`, `date`) | `[{ title: "...", detail: "...", date: "2026-10" }]` |
| `seo` | object | Meta title, description, canonical `siteUrl`, and `ogImage` | `{ title: "...", description: "...", ... }` |
| `theme.accent`| string | Hex color code for interactive highlights and focus rings | `"#8ab4ff"` |

---

## Edit Your Site on the Page (Built-In Edit Mode)

You can edit your content directly on the visual page without writing code:

1. **Activate Edit Mode**: Open your site and append `#edit` to the URL: [http://localhost:8000/#edit](http://localhost:8000/#edit).
2. **Inline Editing**: Any text with a dashed outline is directly editable. Click and type your changes.
3. **Add & Remove Items**: Use the "+ Add service", "+ Add project", "+ Add skill", and "+ Add certificate" buttons to add entries, or click the small "×" buttons to delete items.
4. **Photo Upload**: Click **Photo** in the bottom toolbar to pick an image from your computer; it is automatically scaled to 800px and stored locally.
5. **Contact & Social Details**: Click **Details** in the toolbar to edit your email, WhatsApp number, LinkedIn, GitHub, and resume links.
6. **Lock & Save**: Click **Lock** in the toolbar to save changes and return to normal mode.

### Important Note on Edit Mode Persistence
- Edits made via `#edit` are saved automatically to your browser's `localStorage` (`"pf_data"`). They are specific to the current browser and device.
- To make your edits permanent for all visitors on GitHub Pages or Netlify:
  1. Click **Export** in the bottom toolbar.
  2. Click **Copy JSON**.
  3. Replace the `SITE_CONFIG` object in [`js/config.js`](file:///c:/Users/INDRAAJITB/Downloads/p01/js/config.js) with the copied JSON.
  4. Commit and push your changes.

---

## Add a Project

To add a project, append a new object to the `projects` array inside `js/config.js`:

```javascript
{
  title: "New Project",
  summary: "A brief one-line explanation of what it does.",
  image: "assets/img/project-1.webp",
  tags: ["Python", "Flask", "SQLite"],
  liveUrl: "https://demo.example.com",
  repoUrl: "https://github.com/yourhandle/repo",
  year: 2026,
  problem: "What challenge or inefficiency did this project address?",
  role: "What were your specific responsibilities in building it?",
  tools: ["Python", "Flask", "SQLite"],
  result: "What was the measurable outcome or impact?",
  learned: "What technical lesson or skill did you gain?"
}
```

*Note: If case-study fields (`problem`, `role`, etc.) are omitted, the "View details" button will gracefully hide.*

---

## Change Colors and Fonts

Design tokens are defined in [`css/tokens.css`](file:///c:/Users/INDRAAJITB/Downloads/p01/css/tokens.css):

- **Background & Card Colors**: Change `--bg` (`#07080b`), `--bg-elev` (`#0f1117`), or `--line` (`#232634`).
- **Accent Color**: Modify `--accent` in `css/tokens.css` or configure `theme.accent` in `js/config.js` to change it dynamically at runtime.
- **Typography**: Change `--font-display` (headings) and `--font-body` (paragraphs). The site defaults to Google Fonts: *Bricolage Grotesque* and *DM Sans*.

---

## Replace Images & Assets

Place all image assets in the `assets/img/` folder:
- **Profile Photo**: `assets/img/profile.webp` (Recommended: 800x1000px, aspect ratio 4:5, compressed WebP under 120 KB).
- **Project Screenshots**: `assets/img/project-*.webp` (Recommended: 800x500px, aspect ratio 16:10, under 90 KB).
- **Social Sharing Card**: `assets/img/og-image.png` (1200x630px, standard Open Graph image).
- **Favicon**: `assets/icons/favicon.svg` and `assets/icons/apple-touch-icon.png` (180x180px).

*Tip: Convert JPG/PNG to WebP using free CLI tools like `cwebp` or online tools like Squoosh.*

---

## Deployment Guide

### Option 1: GitHub Pages (Recommended)
1. Initialize Git and push your repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
2. In your GitHub repository, navigate to **Settings** > **Pages**.
3. Under **Branch**, select `main` and `/ (root)`, then click **Save**.
4. Once published (typically at `https://<your-username>.github.io/<repo-name>/`), update `seo.siteUrl` in `js/config.js` and in `sitemap.xml` / `robots.txt`.

### Option 2: Netlify (Drag and Drop)
1. Go to [app.netlify.com](https://app.netlify.com).
2. Drag and drop this entire project folder into the Netlify deploy zone.
3. Your site is live immediately with free HTTPS.

### Option 3: Vercel
1. Install Vercel CLI via `npm i -g vercel` or link your GitHub repo at [vercel.com](https://vercel.com).
2. Run `vercel` in your project folder to deploy.

### Custom Domains (e.g., yourname.dev)
1. Purchase a domain from your registrar of choice.
2. Add a `CNAME` or `A` record pointing to GitHub Pages / Netlify DNS.
3. Update `seo.siteUrl`, canonical link, and `robots.txt` with your custom domain.

---

## Pre-Launch Checklist

- [ ] Replaced placeholder name, role, tagline, and about text in `js/config.js`.
- [ ] Added real profile photo or verified monogram fallback.
- [ ] Added at least three real projects with working live/repo URLs.
- [ ] Updated social media handles (LinkedIn, GitHub, etc.).
- [ ] Tested email mailto link and WhatsApp greeting on mobile.
- [ ] Listed verified certificates and hackathon achievements.
- [ ] Updated SEO title, meta description, and `siteUrl`.
- [ ] Verified dark and light theme appearance.
- [ ] Tested responsive layouts across mobile (390px) and desktop (1440px).
- [ ] Tested keyboard navigation (Skip link, Tab cycling, Escape to close modal/menu).

---

## Troubleshooting

- **Blank white/black page when double-clicking `index.html`**:
  Modern browsers block JavaScript ES modules loaded via the `file://` protocol. Always use a local server: `python -m http.server 8000`.
- **Google Fonts not rendering**:
  Check your internet connection or verify that `https://fonts.googleapis.com` is permitted in your Content Security Policy (already set up in `index.html`).
- **Missing images showing fallback placeholders**:
  Verify the file paths in `js/config.js`. Relative paths should not begin with a leading `/` (use `assets/img/...`).
- **Form not opening email app**:
  Ensure a valid email address is set in `SITE_CONFIG.email`. Modern browser security requires user activation (form submit button click) to launch `mailto:`.

---

## License

This project is licensed under the [MIT License](https://opensource.org/licenses/MIT). You are free to customize and use it for your personal portfolio.
