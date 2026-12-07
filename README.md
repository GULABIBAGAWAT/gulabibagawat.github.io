# Gulabi Bagawat

Feminist journal at https://gulabibagawat.in/ hosted from the `GULABIBAGAWAT/gulabibagawat.github.io` repository's `main` branch.

## Site structure

- `index.html` — homepage and latest research highlights
- `articles.html` — the single publication archive and in-page article reader
- `about.html` — vision and founding contributors
- `disciplines.html` — fields of inquiry
- `content.js` — publication records and original article text
- `app.js` — archive search, filters and article reader
- `style.css`, `pink.css`, `gulabi-visuals.css` — site styling
- `motion.js`, `gulabi-visuals.js` — motion, navigation and visual gallery
- `assets/gulabi/` — uploaded editorial artwork and brand assets

Legacy article URLs are lightweight redirects to the matching article in `articles.html`. They are retained so previously shared links continue to work; they do not contain separate copies of the articles.

The site uses no build dependencies. Keep `.nojekyll` and `CNAME` in the repository root for GitHub Pages.
