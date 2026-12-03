// Anti-spam + notification tests. No real email is sent: a mock transport is injected.
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'agx-spam-'))
process.env.LEADS_DIR = DIR
process.env.ALLOWED_ORIGINS = 'https://ai-agentix.com'
process.env.NODE_ENV = 'production'
process.env.SMTP_HOST = 'smtp.invalid'
process.env.SMTP_USER = 'sender@example.invalid'
process.env.SMTP_PASS = 'x'
process.env.LEAD_NOTIFY_TO = 'aiagentix2025@gmail.com'
process.env.LEAD_RATE_PER_MIN = '3'
process.env.LEAD_MIN_FILL_SECONDS = '3'
delete process.env.OPENAI_API_KEY
delete process.env.GOOGLE_SHEET_WEBHOOK_URL

const { createApp } = await import('../src/app.mjs')
const { readLeads, setMailTransport, notifyRecipients } = await import('../src/leads.mjs')

const sent = []
setMailTransport({ sendMail: async (m) => { sent.push(m); return {} } })

let server, base
let n = 1
const post = (body, ip = `10.1.0.${n++}`) => fetch(`${base}/api/leads`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Origin: 'https://ai-agentix.com', 'X-Forwarded-For': ip },
  body: JSON.stringify(body),
})
const popup = (extra = {}, fields = {}) => ({
  type: 'popup', consent: true, hp: '', elapsed: 10,
  fields: { name: 'Spam Test', phone: '+91 98765 43210', service: 'AI voice calling', ...fields }, ...extra,
})
const waitFor = async (fn, ms = 2000) => { const t = Date.now(); while (Date.now() - t < ms) { if (fn()) return true; await new Promise((r) => setTimeout(r, 20)) } return false }

before(async () => { server = createApp().listen(0); await new Promise((r) => server.once('listening', r)); base = `http://127.0.0.1:${server.address().port}` })
after(() => { server.close(); fs.rmSync(DIR, { recursive: true, force: true }) })

test('notification recipient is aiagentix2025@gmail.com and the lead email is sent with Name, Phone, Service', async () => {
  assert.deepEqual(notifyRecipients(), ['aiagentix2025@gmail.com'])
  const res = await post(popup())
  const json = await res.json()
  assert.equal(res.status, 200)
  assert.ok(await waitFor(() => sent.length === 1), 'email sent via mock transport')
  assert.deepEqual(sent[0].to, ['aiagentix2025@gmail.com'])
  assert.match(sent[0].text, /Name: Spam Test/)
  assert.match(sent[0].text, /Phone: \+919876543210/)
  assert.match(sent[0].text, /Service requirement: AI voice calling/)
  assert.match(sent[0].text, new RegExp(json.id))
})

test('every form type notifies the same inbox', async () => {
  const before = sent.length
  const future = new Date(Date.now() + 3 * 864e5).toISOString().slice(0, 10)
  const bodies = [
    { type: 'newsletter', fields: { email: 'a@example.invalid' } },
    { type: 'audit', fields: { name: 'Spam Test', phone: '9876543210', email: 'a@example.invalid' } },
    { type: 'lp', fields: { name: 'Spam Test', phone: '9876543210', email: 'a@example.invalid', company: 'X', date: future, callSlot: '11:30 AM' } },
  ]
  for (const b of bodies) assert.equal((await post({ consent: true, elapsed: 10, ...b })).status, 200)
  assert.ok(await waitFor(() => sent.length === before + 3))
  for (const m of sent.slice(before)) assert.deepEqual(m.to, ['aiagentix2025@gmail.com'])
})

test('honeypot: fake ok, nothing stored or emailed', async () => {
  const leads = readLeads().length, mails = sent.length
  const res = await post(popup({ hp: 'http://spam.example' }))
  assert.equal(res.status, 200)
  assert.equal((await res.json()).ok, true)
  await new Promise((r) => setTimeout(r, 100))
  assert.equal(readLeads().length, leads)
  assert.equal(sent.length, mails)
})

test('time check: impossibly fast is dropped (kept in spam.jsonl); missing elapsed and normal speed are stored', async () => {
  const leads = readLeads().length
  for (const extra of [{ elapsed: 0 }, { elapsed: 2 }]) {
    const r = await post(popup(extra))
    assert.equal(r.status, 200)
    assert.equal((await r.json()).ok, true)
  }
  assert.equal(readLeads().length, leads)
  assert.equal((await post(popup({ elapsed: 3 }))).status, 200)
  assert.equal((await post(popup({ elapsed: undefined }))).status, 200)
  assert.equal((await post(popup({ elapsed: null }))).status, 200)
  assert.equal(readLeads().length, leads + 3)
})

test('rate limit: configurable per-IP limit returns 429 and stores nothing extra', async () => {
  const ip = '10.77.0.1'
  for (let i = 0; i < 3; i++) assert.equal((await post(popup(), ip)).status, 200)
  const leads = readLeads().length
  const r = await post(popup(), ip)
  assert.equal(r.status, 429)
  assert.equal(readLeads().length, leads)
  assert.equal((await post(popup(), '10.77.0.2')).status, 200, 'other IPs unaffected')
})

test('honeypot under either field name is dropped and recorded in spam.jsonl', async () => {
  const leads = readLeads().length
  assert.equal((await post(popup({ hp: 'http://spam.example' }))).status, 200)
  assert.equal((await post({ ...popup(), hp: '', agx_hp_x7: 'x' })).status, 200)
  assert.equal(readLeads().length, leads)
  const spam = fs.readFileSync(path.join(DIR, 'spam.jsonl'), 'utf8').trim().split('\n')
  assert.ok(spam.length >= 2)
})
