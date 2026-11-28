# Kevin Kuc · Senior Applied Scientist Portfolio

[![Deploy to GitHub Pages](https://github.com/kkuc100/kkuc100.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/kkuc100/kkuc100.github.io/actions/workflows/deploy.yml)

Source for [kevinkuc.com](https://kevinkuc.com) (also served at [kkuc100.github.io](https://kkuc100.github.io)), Kevin Kuc's portfolio site.

Built with React 18, TypeScript, Vite, Material UI, and React Router. Hosted on GitHub Pages.

## Development

Requires Node 20+.

```bash
npm install
npm run dev       # local dev server at http://localhost:5173
npm run lint
npm run build     # type-checks, builds to dist/, then writes per-page HTML
npm run preview   # serves the built dist/ locally
```

## Deployment

Pushing to `main` runs [.github/workflows/deploy.yml](.github/workflows/deploy.yml), which builds the site and publishes `dist/` to GitHub Pages. Other branches (such as `dev`) are not deployed.

### Custom domain

`kevinkuc.com` is set up through DNS A records pointing at GitHub Pages, the `public/CNAME` file, and the custom domain setting in the repository's Pages settings. Canonical URLs, the sitemap, and structured data all use `https://kevinkuc.com` (from `siteUrl` in `src/seo/pages.json` and the tags in `index.html`).

## Project layout

```
index.html              Page shell, SEO meta tags, JSON-LD structured data
public/                 Copied as-is into the build
  404.html              GitHub Pages SPA fallback (see below)
  CNAME                 Custom domain (kevinkuc.com)
  img/                  Images and app icons
  manifest.json, robots.txt, sitemap.xml
src/
  main.tsx              Entry: router + MUI theme
  App.tsx               Routes: the home page, redirects for old URLs, and a lazy-loaded 404 page
  seo/pages.json        Title and description for the home page (and any future pages)
  theme/theme.ts        Colors, typography, component overrides
  components/           Header (section links), AboutSection, ProjectsSection, Footer (the contact section), PageHeader (404 page)
  pages/                Home (the whole site: hero, About, Projects), NotFound
  utils/usePageMeta.ts  Updates title, description, canonical, and social tags on navigation
scripts/
  prerender-routes.mjs  Post-build: final index.html tags, plus about/projects/contact.html redirects
  make-icons.py         Regenerates favicon and app icons from the theme colors
```

## Routing and SEO on GitHub Pages

The site is a single page. The header links scroll to its sections: About (`#about`), Projects (`#projects`), and Contact (the footer, `#contact`).

- `scripts/prerender-routes.mjs` runs after the Vite build and writes the home page's title, description, canonical URL, and social tags (from `src/seo/pages.json`) into `index.html`.
- The old `/about`, `/projects`, and `/contact` URLs still work. The script writes `about.html`, `projects.html`, and `contact.html`, which redirect to the matching section. Their canonical link points at the home page, and they are marked `noindex`.
- Any other path hits `public/404.html`, which redirects to `/?/path`. A script in `index.html` restores the path, and the app shows its Not Found page (marked `noindex`).
- GitHub Pages has no fallback for single-page apps. If you add a real second page, add it to `src/seo/pages.json` and the script will write `<page>.html` for it. Without that, the URL would be served through `404.html` with an HTTP 404 status.

## Common edits

- **Content:** projects are the `projects` array in `src/components/ProjectsSection.tsx`. The bio, facts, and history are in `src/components/AboutSection.tsx`. The hero heading and intro are in `src/pages/Home.tsx`. Contact details are `contactLinks` in `src/components/Footer.tsx`.
- **New section:** add a component with an `id` and `scrollMarginTop: '64px'` (so the fixed header doesn't cover it), render it in `Home.tsx`, and add it to `sections` in `Header.tsx`.
- **New page:** add a component in `src/pages/` that calls `usePageMeta('/path')`, an entry in `src/seo/pages.json`, a `<Route>` in `src/App.tsx`, and a URL in `public/sitemap.xml`.
- **Colors:** edit the constants at the top of `src/theme/theme.ts`, then run `python3 scripts/make-icons.py` (needs Pillow) so the favicon and app icons match. Also update `theme-color` in `index.html`, the colors in `public/manifest.json` and `public/404.html`, and the body colors in `src/index.css`.
- **Images:** put files in `public/img/` and reference them as `/img/name.jpg`. Everything in `public/` ships with the site, so delete images you stop using.

## License

MIT. See [LICENSE](LICENSE).
