# Portfolio site

Static one-page portfolio for a second-year engineering student. Dark theme first, optional light theme. No framework and no build step.

## Rules

- Stack: plain HTML, CSS, and JavaScript modules.
- Edit personal content only in `js/config.js`.
- Colors and spacing come from `css/tokens.css`.
- Build the DOM with `textContent` and `createElement`, never `innerHTML` for config text.
- Keep each JS file small and start it with a one-line comment.
- Respect `prefers-reduced-motion` and keep focus outlines visible.
- Design mobile first and check 320, 390, 768, 1024, and 1440 widths.
- External links use `rel="noopener noreferrer"`.
- Preview with `python -m http.server 8000` because modules may not run from `file://`.
