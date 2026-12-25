// Post-build step (npm run build): static prerender (SSG) of every public route.
//
// For each route this renders the real React app (src/entry-server.jsx, React 18 +
// StaticRouter + react-helmet-async) and writes dist/<route>/index.html containing:
//   * the full server HTML (H1, body text, internal links) inside <div id="root" data-ssr="1">
//   * <title>, meta description, canonical / robots, Open Graph / Twitter tags
//   * JSON-LD (Organization, Service, BreadcrumbList, FAQPage, BlogPosting - see <Seo>)
// The browser then hydrates it (src/main.jsx). Also writes:
//   * dist/404.html          - real-404 flow (nginx error_page 404 /404.html); noindex
//   * dist/thank-you, dist/book-a-demo, dist/book-a-demo/thank-you, locations marked noindex - noindex, NOT in sitemap
//   * dist/sitemap.xml       - indexable routes only, with content-based <lastmod>
//
// lastmod: a page's lastmod changes only when its rendered content changes. Each route
// gets a SHA-256 over (title, description, <main> HTML, JSON-LD). The hash and its date
// live in seo/lastmod.json (committed). New/changed pages get today's date, written to
// the gitignored overlay .seo-cache/lastmod.json, so a build on the server never dirties
// the git tree (deploy.sh refuses a dirty tree). Run `npm run seo:promote` locally to
// merge the overlay into seo/lastmod.json and commit it.
import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { createServer } from 'vite'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.resolve(root, process.env.OUT_DIR || 'dist')
const MANIFEST = path.join(root, 'seo', 'lastmod.json')
const OVERLAY = path.join(root, '.seo-cache', 'lastmod.json')

const readJson = (f) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')) } catch { return {} } }

const vite = await createServer({
  root, logLevel: 'error', appType: 'custom',
  server: { middlewareMode: true, hmr: false },
  ssr: { noExternal: ['react-helmet-async'] },
})
let seo, seoRoutes, server, landing, locations
try {
  seo = await vite.ssrLoadModule('/src/lib/seo.js')
  seoRoutes = await vite.ssrLoadModule('/src/lib/seoRoutes.js')
  server = await vite.ssrLoadModule('/src/entry-server.jsx')
  landing = await vite.ssrLoadModule('/src/data/landing.js')
  locations = await vite.ssrLoadModule('/src/data/locationPages.js')

  const { SITE_URL, canonicalUrl } = seo
  const { indexableRoutes } = seoRoutes
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

  const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
  if (!template.includes('<title>')) throw new Error('dist/index.html has no <title>')
  if (template.includes('data-ssr="1"')) throw new Error('dist/index.html is already prerendered - run "vite build" first')
  if (!template.includes('<div id="root"></div>')) throw new Error('dist/index.html: expected <div id="root"></div>')

  /** Build the full HTML document for one route. */
  async function renderRoute(route, { clientOnly = false } = {}) {
    const { html: body, helmet } = await server.render(route)
    const head = [helmet.title, helmet.meta, helmet.link, helmet.script].map((h) => h.toString()).join('\n    ')
    let out = template
      // the generic fallback tags from index.html are replaced by this route's own tags
      .replace(/<title>[\s\S]*?<\/title>/, '')
      .replace(/\s*<meta data-rh="true" name="description"[^>]*>/, '')
    // route head tags go right after <meta name="viewport">
    out = out.replace(/(<meta name="viewport"[^>]*>)/, `$1\n    ${head}`)
    // the preloader only exists to cover a blank page; prerendered pages already have content
    out = out
      .replace(/<div id="agx-preloader"[\s\S]*?<\/div>\s*<\/div>/, '')
      .replace('</head>', '    <style>#agx-preloader{display:none!important}</style>\n  </head>')
    // Time-dependent pages (the ads landing page shows a live booking calendar) are NOT given
    // server body HTML - it would be stale and fail hydration. They still get head tags.
    if (clientOnly) {
      out = template.replace(/<title>[\s\S]*?<\/title>/, '').replace(/\s*<meta data-rh="true" name="description"[^>]*>/, '')
        .replace(/(<meta name="viewport"[^>]*>)/, `$1
    ${head}`)
      return { html: out, body, head }
    }
    out = out.replace('<div id="root"></div>', `<div id="root" data-ssr="1">${body}</div>`)
    return { html: out, body, head }
  }

  const hashOf = ({ body, head }) => {
    const main = body.match(/<main[\s\S]*<\/main>/)
    return crypto.createHash('sha256').update(head).update(main ? main[0] : body).digest('hex').slice(0, 16)
  }

  const writeRoute = (route, html) => {
    const file = route === '/' ? path.join(dist, 'index.html') : path.join(dist, route.replace(/^\//, ''), 'index.html')
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, html)
  }

  // ---- indexable routes (+ sitemap) -----------------------------------------------------------
  const manifest = readJson(MANIFEST)
  const overlay = readJson(OVERLAY)
  const today = new Date().toISOString().slice(0, 10)
  let changed = 0
  const routes = indexableRoutes()
  const sitemapRows = []
  for (const r of routes) {
    const res = await renderRoute(r.path)
    if (!/<h1[\s>]/.test(res.body)) console.warn(`[prerender] WARNING ${r.path}: no <h1> in rendered HTML`)
    writeRoute(r.path, res.html)
    const hash = hashOf(res)
    const prev = overlay[r.path] || manifest[r.path]
    let lastmod
    if (prev && prev.hash === hash) lastmod = prev.lastmod
    else { lastmod = today; overlay[r.path] = { hash, lastmod }; changed++ }
    sitemapRows.push({ ...r, lastmod })
  }
  // forget routes that no longer exist
  const live = new Set(routes.map((r) => r.path))
  for (const k of Object.keys(overlay)) if (!live.has(k)) delete overlay[k]
  fs.mkdirSync(path.dirname(OVERLAY), { recursive: true })
  fs.writeFileSync(OVERLAY, JSON.stringify(overlay, null, 2) + '\n')

  fs.writeFileSync(path.join(dist, 'sitemap.xml'),
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + sitemapRows.map((r) => `  <url><loc>${esc(canonicalUrl(r.path))}</loc><lastmod>${r.lastmod}</lastmod><priority>${r.priority}</priority></url>`).join('\n')
    + '\n</urlset>\n')

  // ---- noindex routes (rendered, never in the sitemap) ----------------------------------------
  const noindexLocations = Object.values(locations.LOCATION_PAGES).filter((p) => p.noindex).map((p) => p.path)
  const noindexRoutes = ['/thank-you', landing.LP_PATH, landing.LP_THANKS, ...noindexLocations]
  for (const route of noindexRoutes) writeRoute(route, (await renderRoute(route, { clientOnly: route.startsWith(landing.LP_PATH) })).html)

  // 404.html: nginx serves it with a real 404 status for unknown URLs; the SPA hydrates the 404 page.
  fs.writeFileSync(path.join(dist, '404.html'), (await renderRoute('/__not-found__')).html)

  console.log(`[prerender] ${routes.length} indexable routes + ${noindexRoutes.length} noindex + 404 · sitemap.xml (${SITE_URL}) · lastmod changed on ${changed} page(s)`)
} finally {
  await vite.close()
}
