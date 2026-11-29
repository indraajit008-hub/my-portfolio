# Changelog

All notable changes to the personal portfolio project will be documented in this file.

## [1.0.0] - 2026-11-08

### Added
- **Design System & Tokens**:
  - CSS variables for colors, fluid clamp-based typography (`Bricolage Grotesque` and `DM Sans`), spacing rhythm, borders, and transitions in `css/tokens.css`.
  - Full `[data-theme="light"]` token overrides and theme toggle with `localStorage` memory and system theme detection.
- **Base & Layout**:
  - Zero-dependency reset, responsive container, keyboard focus indicators, and `prefers-reduced-motion` overrides in `css/base.css` and `css/layout.css`.
  - Mobile-first responsive rules across 320px, 390px, 768px, 1024px, 1440px, and print styles in `css/responsive.css`.
- **Component & Section Styles**:
  - High-conversion buttons, status pill with pulse dot indicator, chips, tags, and form fields in `css/components.css`.
  - Proof strip horizontal scroll container, hero with radial glow, service rows, selected work grid, process timeline, grouped tech stack, achievements timeline, and contact section in `css/sections.css`.
- **Data Model & Configuration**:
  - Single source of truth in `js/config.js` (`SITE_CONFIG`) prefilled for Indraajit B (2nd-year engineering student).
  - Case study schema for projects (`problem`, `role`, `tools`, `result`, `learned`).
- **Render Engine**:
  - Safe DOM generation via `document.createElement` and `textContent` (zero `innerHTML` for user content) in `js/render.js`.
  - Dynamic proof strip calculation from config metrics.
  - Interactive project tag filtering with `aria-live` count updates.
  - Native accessible `<dialog>` for project case studies with `#project-<slug>` deep link support, focus trapping, and backdrop dismissal.
  - Profile image fallback to monogram initial on load error.
- **Interactive Modules**:
  - Intro letter reveal animation with skip button and `sessionStorage` guard in `js/loader.js`.
  - Sticky nav with scroll threshold, active link tracker via `IntersectionObserver`, and mobile slide-down menu with focus trap in `js/nav.js`.
  - IntersectionObserver scroll reveal in `js/reveal.js`.
  - Contact form with inline validation, honeypot anti-spam, and direct `mailto:` / `WhatsApp` hand-off in `js/contact.js`.
  - Robust boot sequence with error handling in `js/main.js`.
- **Static Assets & Deploy Metadata**:
  - Monogram SVG favicon (`assets/icons/favicon.svg`) and Apple Touch icon (`assets/icons/apple-touch-icon.png`).
  - Open Graph sharing image (`assets/img/og-image.png`), profile placeholder (`assets/img/profile.webp`), and project previews (`assets/img/project-*.webp`).
  - Standalone `404.html` error page matching portfolio aesthetics.
  - `site.webmanifest`, `robots.txt`, `sitemap.xml`, and `.gitignore`.

