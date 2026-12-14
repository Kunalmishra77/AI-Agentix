// One-time Google sign-in that lets the server add bookings to your calendar.
// Run on your own computer (it needs a browser):
//   node scripts/calendar-auth.mjs "C:\path\to\client_secret_....json"
// Sign in as the account whose calendar should be blocked. The settings are written to
// google-calendar.env next to the JSON file; copy those lines into server/.env on the server.
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import crypto from 'node:crypto'

const file = process.argv[2]
if (!file) { console.error('Usage: node scripts/calendar-auth.mjs <client_secret.json>'); process.exit(1) }
const { client_id, client_secret } = JSON.parse(fs.readFileSync(file, 'utf8')).installed || {}
if (!client_id || !client_secret) { console.error('This is not a "Desktop app" OAuth client file.'); process.exit(1) }

const state = crypto.randomBytes(16).toString('hex')
const verifier = crypto.randomBytes(32).toString('base64url')
let redirect

const server = http.createServer(async (req, res) => {
  const q = new URL(req.url, redirect).searchParams
  if (q.get('state') !== state) { res.writeHead(404).end(); return }
  const done = (msg, code = 0) => {
    res.end(msg)
    console.log(msg)
    server.close()
    process.exitCode = code
  }
  if (!q.get('code')) return done(`Sign-in was not completed: ${q.get('error')}`, 1)
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    body: new URLSearchParams({ client_id, client_secret, code: q.get('code'), code_verifier: verifier, redirect_uri: redirect, grant_type: 'authorization_code' }),
  })
  const json = await r.json()
  if (!json.refresh_token) return done(`Google did not return a token: ${json.error || 'unknown error'}`, 1)
  const out = path.join(path.dirname(path.resolve(file)), 'google-calendar.env')
  fs.writeFileSync(out, `GOOGLE_CALENDAR_CLIENT_ID=${client_id}\nGOOGLE_CALENDAR_CLIENT_SECRET=${client_secret}\nGOOGLE_CALENDAR_REFRESH_TOKEN=${json.refresh_token}\n`, { mode: 0o600 })
  done(`Done. Settings saved to ${out}. You can close this tab.`)
})

server.listen(0, '127.0.0.1', () => {
  redirect = `http://localhost:${server.address().port}`
  const url = 'https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({
    client_id, redirect_uri: redirect, response_type: 'code', state,
    scope: 'https://www.googleapis.com/auth/calendar.events',
    access_type: 'offline', prompt: 'consent',
    code_challenge: crypto.createHash('sha256').update(verifier).digest('base64url'), code_challenge_method: 'S256',
  })
  console.log(`\nOpen this address in your browser and sign in:\n\n${url}\n`)
})
