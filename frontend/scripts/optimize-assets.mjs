// One-off asset tooling (run manually: node scripts/optimize-assets.mjs). Not part of the build.
//  - downsizes the logo PNGs (originals were 760px wide for a ~50px tall display)
//  - copies the self-hosted font files (latin subset, woff2) from @fontsource into public/fonts
import sharp from 'sharp'
import fs from 'node:fs'
import path from 'node:path'

for (const f of ['agentix-logo-dark.png', 'agentix-logo-white.png']) {
  const p = path.join('public', f)
  const buf = fs.readFileSync(p)
  const out = await sharp(buf).resize({ width: 300 }).png({ palette: true, quality: 90, compressionLevel: 9 }).toBuffer()
  const meta = await sharp(out).metadata()
  fs.writeFileSync(p, out)
  console.log(f, buf.length, '->', out.length, `${meta.width}x${meta.height}`)
}

const fonts = [
  ['poppins', 'poppins-latin-400-normal.woff2', 'poppins-400.woff2'],
  ['poppins', 'poppins-latin-600-normal.woff2', 'poppins-600.woff2'],
  ['jetbrains-mono', 'jetbrains-mono-latin-400-normal.woff2', 'jetbrains-mono-400.woff2'],
]
for (const [pkg, src, dst] of fonts) {
  fs.copyFileSync(path.join('node_modules/@fontsource', pkg, 'files', src), path.join('public/fonts', dst))
  console.log('font', dst, fs.statSync(path.join('public/fonts', dst)).size)
}

// Card images were 1448x1086 for slots that never exceed ~600 CSS px: resize to 960x720 WebP (in place).
for (const f of fs.readdirSync('public/images').filter((x) => x.endsWith('.webp'))) {
  const p = path.join('public/images', f)
  const buf = fs.readFileSync(p)
  const meta = await sharp(buf).metadata()
  if (meta.width !== 1448) continue
  const out = await sharp(buf).resize({ width: 960 }).webp({ quality: 76, effort: 5 }).toBuffer()
  if (out.length < buf.length) { fs.writeFileSync(p, out); console.log(f, buf.length, '->', out.length) }
}
