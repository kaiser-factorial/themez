# Themez — notes for agents

## Git workflow
- Never commit or push directly to `main`. Every push to `main` triggers the GitHub Pages deploy (`.github/workflows/deploy.yml`).
- Make changes on a feature branch, push the branch, and open a PR into `main`. Merge only when Corina says to.

## Repo layout
- One folder per theme (`primary_theme/`, `cyber_theme/`, `mod_theme/`, `dark_primary_theme/`, `primary2_theme/`), each with `components/SHOWCASE.html`, its stylesheet, and a `README.md`.
- New pages must be added to the `files` list in `cyber_theme/react-demo/scripts/build-site.mjs` or they won't be deployed.
- `index.html` is the landing page; theme cards are `<a>` elements, so never nest another `<a>` inside a card.
