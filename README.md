# Gulabi Bagawat

Eleventy-powered source for https://gulabibagawat.in/.

Six sections: Power, Society, Bodies & Minds, Rainbow, Many Indias and Changemakers. Formats: Essay, Research paper, Explainer, Interview, Case study and Daily idea. Tags are stored per article.

Articles are Markdown files in `src/articles/` with YAML front matter and one reusable article layout at `src/_includes/layouts/article.njk`. Shared layout is in `src/_includes/layouts/`. All colours and fonts are in `src/assets/css/site.css`.

Run `npm install`, then `npm run build` or `npm start`. GitHub Actions builds `_site` and deploys to GitHub Pages. The existing CNAME is copied into the output.
