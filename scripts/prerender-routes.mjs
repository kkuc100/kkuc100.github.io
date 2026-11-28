// Runs after `vite build`. Writes the final index.html with the home page's
// title, description, canonical URL, and social tags from src/seo/pages.json.
// If more pages are added there, it also writes dist/<page>.html for each, since
// GitHub Pages has no SPA fallback and would otherwise serve them through
// public/404.html with an HTTP 404 status.
// It also writes redirect pages for /about, /projects, and /contact, which are
// now sections of the single home page.
import { readFile, writeFile } from 'node:fs/promises'

const dist = new URL('../dist/', import.meta.url)
const seo = JSON.parse(await readFile(new URL('../src/seo/pages.json', import.meta.url), 'utf8'))
const template = await readFile(new URL('index.html', dist), 'utf8')

const escape = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Replace the value of one attribute on the single tag that matches `tagPattern`.
const setTag = (html, tagPattern, attr, value) => {
  const re = new RegExp(`(<${tagPattern}[^>]*?\\s${attr}=")[^"]*(")`)
  if (!re.test(html)) throw new Error(`prerender: tag not found: ${tagPattern}`)
  return html.replace(re, `$1${escape(value)}$2`)
}

const render = (path, { title, description }) => {
  const url = seo.siteUrl + path
  let html = template
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escape(title)}</title>`)
  html = setTag(html, 'meta name="description"', 'content', description)
  html = setTag(html, 'link rel="canonical"', 'href', url)
  html = setTag(html, 'meta property="og:url"', 'content', url)
  html = setTag(html, 'meta property="og:title"', 'content', title)
  html = setTag(html, 'meta property="og:description"', 'content', description)
  html = setTag(html, 'meta name="twitter:title"', 'content', title)
  html = setTag(html, 'meta name="twitter:description"', 'content', description)
  if (path !== '/') {
    html = html.replace(/\s*<!--[^>]*Home hero image[^>]*-->\s*<link[^>]*data-home-only[^>]*>/, '')
  }
  return html
}

const written = []
for (const [path, meta] of Object.entries(seo.pages)) {
  const file = path === '/' ? 'index.html' : `${path.slice(1)}.html`
  await writeFile(new URL(file, dist), render(path, meta))
  written.push(file)
}

// Old pages that now live as sections: keep their URLs working by redirecting
// to the section, and point search engines at the home page.
const redirects = {
  about: { title: 'About · Kevin Kuc', target: '/#about' },
  contact: { title: 'Contact · Kevin Kuc', target: '/#contact' },
  projects: { title: 'Projects · Kevin Kuc', target: '/#projects' },
}
for (const [name, { title, target }] of Object.entries(redirects)) {
  await writeFile(
    new URL(`${name}.html`, dist),
    `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>${title}</title>
    <link rel="canonical" href="${seo.siteUrl}/" />
    <meta name="robots" content="noindex, follow" />
    <meta http-equiv="refresh" content="0; url=${target}" />
  </head>
  <body style="margin:0;background:#0a1120">
    <a href="${target}" style="color:#e8eef7">${title}</a>
  </body>
</html>
`,
  )
  written.push(`${name}.html (redirect)`)
}

console.log(`prerender: wrote ${written.join(', ')}`)
