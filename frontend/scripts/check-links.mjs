// Internal link checker. Usage: node scripts/check-links.mjs [distDir]   (run after `npm run build`)
// 1. Scans every built HTML file in dist for internal href/src values.
// 2. Scans src/**/*.{js,jsx} for internal path literals (to: '/x', to="/x", href="/x", navigate('/x')).
// A link is valid when dist has the page (dist/<path>/index.html or dist/<path>.html) or the static file.
// Exits 1 when something does not resolve. API and mailto/tel/external links are ignored.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.resolve(root, process.argv[2] || process.env.OUT_DIR || 'dist')
if (!fs.existsSync(dist)) { console.error(`dist not found: ${dist} (run npm run build first)`); process.exit(2) }

const walk = (dir, out = []) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) { if (!['node_modules', '.git'].includes(e.name)) walk(p, out) } else out.push(p)
  }
  return out
}

const exists = (p) => fs.existsSync(p) && fs.statSync(p).isFile()
function resolves(href) {
  let p = href.split('#')[0].split('?')[0]
  if (!p || p === '/') return true
  p = decodeURIComponent(p).replace(/\/+$/, '')
  const rel = p.replace(/^\//, '')
  return exists(path.join(dist, rel, 'index.html')) || exists(path.join(dist, rel + '.html')) || exists(path.join(dist, rel))
}
const IGNORE = (h) => /^\/(api|cdn-cgi)\//.test(h) || h.startsWith('//') || h.includes('${') || h.includes('{')

const found = new Map() // href -> Set(source)
const add = (h, src) => { if (!h.startsWith('/') || IGNORE(h)) return; (found.get(h) || found.set(h, new Set()).get(h)).add(src) }

for (const f of walk(dist).filter((f) => f.endsWith('.html'))) {
  const html = fs.readFileSync(f, 'utf8')
  const rel = path.relative(dist, f)
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) add(m[1].replace(/&amp;/g, '&'), `dist/${rel}`)
}
for (const f of walk(path.join(root, 'src')).filter((f) => /\.(jsx?|mjs)$/.test(f))) {
  const src = fs.readFileSync(f, 'utf8')
  const rel = path.relative(root, f)
  for (const m of src.matchAll(/(?:\bto\s*[:=]\s*\{?\s*|href\s*[:=]\s*\{?\s*|navigate\(\s*)['"`](\/[^'"`\s]*)['"`]/g)) add(m[1], rel)
}

const bad = [...found].filter(([h]) => !resolves(h))
const total = found.size
if (bad.length) {
  console.error(`\n${bad.length} internal link(s) do not resolve (of ${total} unique):\n`)
  for (const [h, srcs] of bad) console.error(`  ${h}\n      in ${[...srcs].slice(0, 4).join(', ')}${srcs.size > 4 ? ` (+${srcs.size - 4} more)` : ''}`)
  process.exit(1)
}
console.log(`OK: ${total} unique internal links all resolve against ${path.relative(root, dist) || 'dist'}`)
