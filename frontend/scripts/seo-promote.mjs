// Merge the local lastmod overlay (.seo-cache/lastmod.json, written by the build) into the
// committed seo/lastmod.json. Run after a build, then commit seo/lastmod.json.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = (f) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')) } catch { return {} } }
const overlay = read(path.join(root, '.seo-cache', 'lastmod.json'))
const merged = { ...read(path.join(root, 'seo', 'lastmod.json')), ...overlay }
const sorted = Object.fromEntries(Object.entries(merged).filter(([k]) => k in overlay).sort(([a], [b]) => a.localeCompare(b)))
fs.mkdirSync(path.join(root, 'seo'), { recursive: true })
fs.writeFileSync(path.join(root, 'seo', 'lastmod.json'), JSON.stringify(sorted, null, 2) + '\n')
console.log(`[seo-promote] seo/lastmod.json updated (${Object.keys(sorted).length} routes) - commit it`)
