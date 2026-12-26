// Checks the built pages in dist/ (run after `npm run build`):
//   - every <script type="application/ld+json"> parses as JSON
//   - no duplicate @id blocks / no duplicate @type blocks on one page
//   - no AggregateRating / Review / Speakable anywhere
//   - full Organization+ProfessionalService on /, /contact and /about; short Organization on every
//     other indexable page (so @id references resolve), none on noindex pages; BreadcrumbList on inner pages; FAQPage questions
//     must appear in the visible HTML; indexable pages have one <h1>, canonical, description
//   - noindex pages (thank-you, book-a-demo, 404) are not in the sitemap
// Exit code 1 on any problem.  Usage: node scripts/validate-jsonld.mjs [distDir]
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.resolve(process.argv[2] || path.join(root, process.env.OUT_DIR || 'dist'))
const errors = []
const err = (page, msg) => errors.push(`${page}: ${msg}`)
const FORBIDDEN = ['AggregateRating', 'Review', 'Speakable', 'aggregateRating', 'review', 'speakable']

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) { if (e.name !== 'assets') walk(p, out) } else if (e.name.endsWith('.html')) out.push(p)
  }
  return out
}
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'")
const textOf = (html) => decode(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ')
const walkJson = (o, fn) => { if (Array.isArray(o)) o.forEach((x) => walkJson(x, fn)); else if (o && typeof o === 'object') { fn(o); Object.values(o).forEach((x) => walkJson(x, fn)) } }

const sitemap = fs.existsSync(path.join(dist, 'sitemap.xml')) ? fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8') : ''
const inSitemap = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]))

// The project counts on the home page must match the case study data.
const data = (f) => import(pathToFileURL(path.join(root, 'src/data', f)).href)
const [{ trust }, { CASE_STUDY_GROUPS }] = await Promise.all([data('home.js'), data('caseStudies.js')])
const client = CASE_STUDY_GROUPS.find((g) => g.id === 'client-projects')
const clientCount = (status) => [...client.items, ...client.more].filter((p) => p.status === status).length
if (trust.projects.live !== clientCount('Live') || trust.projects.building !== clientCount('In development'))
  err('data/home.js', `trust.projects must be live ${clientCount('Live')}, building ${clientCount('In development')}`)

let pages = 0, blocks = 0
for (const file of walk(dist)) {
  const rel = '/' + path.relative(dist, file).split(path.sep).join('/').replace(/(^|\/)index\.html$/, '')
  const route = rel === '/' ? '/' : rel.replace(/\/$/, '')
  const html = fs.readFileSync(file, 'utf8')
  if (!html.includes('data-ssr="1"')) continue // not a prerendered document (e.g. a partial)
  pages++
  const noindex = /<meta[^>]*name="robots"[^>]*noindex/.test(html)
  const url = 'https://ai-agentix.com' + (route === '/' ? '/' : route)
  const page = route === '/404.html' ? '/404.html' : route

  const scripts = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1])
  const seenId = new Set(), seenType = new Set()
  const visible = textOf(html.replace(/^[\s\S]*?<body/, '<body'))
  for (const raw of scripts) {
    blocks++
    let json
    try { json = JSON.parse(raw) } catch (e) { err(page, `JSON-LD does not parse: ${e.message}`); continue }
    const type = JSON.stringify(json['@type'])
    if (seenType.has(type)) err(page, `duplicate JSON-LD block of @type ${type}`)
    seenType.add(type)
    if (json['@id']) { if (seenId.has(json['@id'])) err(page, `duplicate @id ${json['@id']}`); seenId.add(json['@id']) }
    walkJson(json, (o) => {
      const t = [].concat(o['@type'] || [])
      for (const k of Object.keys(o)) if (FORBIDDEN.includes(k)) err(page, `forbidden property ${k}`)
      for (const x of t) if (FORBIDDEN.includes(x)) err(page, `forbidden @type ${x}`)
    })
    if (json['@type'] === 'FAQPage') {
      for (const q of json.mainEntity || []) if (!visible.includes(q.name.replace(/\s+/g, ' ').trim())) err(page, `FAQ question not visible on page: "${q.name}"`)
    }
    if (json['@type'] === 'BlogPosting' && !json.datePublished) err(page, 'BlogPosting without datePublished')
  }
  const types = [...seenType].join(' ')
  const isOrgPage = ['/', '/contact', '/about'].includes(route)
  if (types.includes('ProfessionalService') && !isOrgPage) err(page, 'full Organization schema outside Home/Contact/About')
  if (isOrgPage && !types.includes('ProfessionalService')) err(page, 'Home/Contact/About missing Organization+ProfessionalService')
  if (!noindex && route !== '/404.html' && !types.includes('Organization')) err(page, 'indexable page without Organization')
  if (noindex && types.includes('Organization')) err(page, 'noindex page with Organization')

  if (noindex) {
    if (inSitemap.has(url)) err(page, 'noindex page is in the sitemap')
    continue
  }
  if (route === '/404.html') continue
  if (!inSitemap.has(url)) err(page, 'indexable page missing from sitemap')
  if (route !== '/' && !types.includes('BreadcrumbList')) err(page, 'inner page without BreadcrumbList')
  if (route.startsWith('/software/') && !types.includes('Service')) err(page, 'software page without Service schema')
  if (route.startsWith('/blog/') && !types.includes('BlogPosting')) err(page, 'blog post without BlogPosting')
  const h1 = (html.match(/<h1[\s>]/g) || []).length
  if (h1 !== 1) err(page, `expected exactly 1 <h1>, found ${h1}`)
  if (!html.includes('rel="canonical" href="' + url + '"')) err(page, `missing/incorrect self canonical (${url})`)
  if (!/<meta[^>]*name="description"[^>]*content="[^"]{20,}/.test(html)) err(page, 'missing meta description')
  const titles = (html.match(/<title[\s>]/g) || []).length
  if (titles !== 1) err(page, `expected 1 <title>, found ${titles}`)
}
for (const u of inSitemap) if (/\/(thank-you|book-a-demo)/.test(u)) errors.push(`sitemap contains ${u}`)

if (errors.length) { console.error(errors.map((e) => '  x ' + e).join('\n')); console.error(`\n[validate-jsonld] FAILED: ${errors.length} problem(s) in ${pages} pages`); process.exit(1) }
console.log(`[validate-jsonld] OK: ${pages} prerendered pages, ${blocks} JSON-LD blocks, sitemap ${inSitemap.size} URLs`)
