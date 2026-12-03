#!/usr/bin/env node
// IndexNow submission (Bing, Yandex, Seznam, Naver...; Google does not use IndexNow).
//
//   node scripts/indexnow.mjs              submit only URLs whose <lastmod> changed since the last run
//   node scripts/indexnow.mjs --all        submit every URL in the sitemap
//   node scripts/indexnow.mjs --dry-run    print what would be sent
//   node scripts/indexnow.mjs https://ai-agentix.com/software/crm ...   submit specific URLs
//
// Run it AFTER the new build is live (deploy), e.g. `cd frontend && node scripts/indexnow.mjs`.
// URLs come from dist/sitemap.xml (indexable pages only: never /book-a-demo or /thank-you).
//
// The key: any 8-128 char hex string. It lives in public/<key>.txt (file content = the key), so
// it is served at https://ai-agentix.com/<key>.txt. The script finds it automatically (the only
// 32-hex-name .txt in public/) or reads INDEXNOW_KEY. To rotate: delete the old file, create a
// new public/<newkey>.txt containing the key, rebuild and deploy.
//
// State of what was already submitted: .seo-cache/indexnow-state.json (gitignored, per server).
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, process.env.OUT_DIR || 'dist')
const HOST = 'ai-agentix.com'
const SITE = `https://${HOST}`
const STATE = path.join(root, '.seo-cache', 'indexnow-state.json')
const args = process.argv.slice(2)
const flag = (f) => args.includes(f)

function findKey() {
  if (process.env.INDEXNOW_KEY) return process.env.INDEXNOW_KEY.trim()
  const pub = path.join(root, 'public')
  const f = fs.readdirSync(pub).find((n) => /^[0-9a-f]{32}\.txt$/.test(n))
  if (!f) throw new Error('No IndexNow key file (public/<32 hex>.txt) found and INDEXNOW_KEY not set')
  const key = fs.readFileSync(path.join(pub, f), 'utf8').trim()
  if (key !== f.replace('.txt', '')) throw new Error(`Key file ${f} must contain exactly its own name as the key`)
  return key
}

const readState = () => { try { return JSON.parse(fs.readFileSync(STATE, 'utf8')) } catch { return {} } }

const key = findKey()
const explicit = args.filter((a) => a.startsWith('http'))
let entries = []
if (explicit.length) entries = explicit.map((loc) => ({ loc, lastmod: 'manual' }))
else {
  const xml = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8')
  entries = [...xml.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)].map((m) => ({ loc: m[1], lastmod: m[2] }))
}
const state = readState()
const todo = entries.filter((e) => explicit.length || flag('--all') || state[e.loc] !== e.lastmod)
if (!todo.length) { console.log('[indexnow] nothing changed since the last submission'); process.exit(0) }
for (const e of todo) if (!e.loc.startsWith(SITE)) throw new Error(`Refusing foreign URL ${e.loc}`)

const body = { host: HOST, key, keyLocation: `${SITE}/${key}.txt`, urlList: todo.map((e) => e.loc) }
if (flag('--dry-run')) { console.log('[indexnow] dry run, would POST:\n' + JSON.stringify(body, null, 2)); process.exit(0) }

const res = await fetch('https://api.indexnow.org/IndexNow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(body),
})
// 200 = accepted, 202 = accepted (key validation pending). 403 = key file not reachable yet, 422 = bad URLs, 429 = slow down.
console.log(`[indexnow] ${todo.length} URL(s) -> HTTP ${res.status}`)
if (res.status === 200 || res.status === 202) {
  if (!explicit.length) {
    for (const e of todo) state[e.loc] = e.lastmod
    fs.mkdirSync(path.dirname(STATE), { recursive: true })
    fs.writeFileSync(STATE, JSON.stringify(state, null, 2) + '\n')
  }
} else {
  console.error(await res.text())
  process.exit(1)
}
