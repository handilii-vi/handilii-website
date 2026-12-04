# Handilii Website

## Files
- `index.html` — page structure
- `css/style.css` — all styles (design tokens, sections, responsive rules)
- `js/main.js` — services/feature cards, mobile menu, scroll reveal, gold particles, form checks
- `assets/` — logo at exact sizes (1x/2x/3x) so it stays sharp on every screen, plus the favicon

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000

## Before going live
1. App Store / Play Store links: in `index.html`, find the `class="store"` links and replace `href="#download"`.
2. Social links: in the footer `.social` block, replace `href="#top"`.
3. Forms: `#regForm` and `#cForm` only show a thank-you message right now. Connect them to your backend or a form service in `js/main.js` (the `submit` handlers).
4. Services list: edit the `S` array at the top of `js/main.js`.
