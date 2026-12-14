// Blocks the team's Google Calendar when a call is booked on /book-a-demo.
// Credentials come from server/.env; create the refresh token once with scripts/calendar-auth.mjs.
import crypto from 'node:crypto'

const cfg = () => ({
  clientId: process.env.GOOGLE_CALENDAR_CLIENT_ID || '',
  clientSecret: process.env.GOOGLE_CALENDAR_CLIENT_SECRET || '',
  refreshToken: process.env.GOOGLE_CALENDAR_REFRESH_TOKEN || '',
  calendarId: process.env.GOOGLE_CALENDAR_ID || 'primary',
  guests: (process.env.CALENDAR_GUESTS || '').split(',').map((s) => s.trim()).filter(Boolean),
  inviteVisitor: process.env.CALENDAR_INVITE_VISITOR === 'yes',
})

export const calendarConfigured = () => {
  const c = cfg()
  return !!(c.clientId && c.clientSecret && c.refreshToken)
}

const CALL_MINUTES = 30

/** Start and end of a booking. The form's times are India time. */
export function bookingTimes({ date, callSlot }) {
  const m = /^(\d{1,2}):(\d{2}) (AM|PM)$/.exec(callSlot || '')
  if (!m) throw new Error(`unreadable call time: ${callSlot}`)
  const hour = (Number(m[1]) % 12) + (m[3] === 'PM' ? 12 : 0)
  const start = new Date(`${date}T${String(hour).padStart(2, '0')}:${m[2]}:00+05:30`)
  return { start, end: new Date(start.getTime() + CALL_MINUTES * 60_000) }
}

export function calendarEvent(lead) {
  const c = cfg()
  const f = lead.fields
  const { start, end } = bookingTimes(f)
  const guests = [...c.guests, ...(c.inviteVisitor ? [f.email] : [])]
  return {
    // Derived from the lead ID, so a retry can never create a second event.
    id: crypto.createHash('sha256').update(lead.id).digest('hex'),
    summary: `AGENTiX call: ${f.name} (${f.company})`,
    // Guests can read this, so it holds only what the visitor typed plus the ID.
    description: [`Name: ${f.name}`, `Phone: ${f.phone}`, `Email: ${f.email}`, `Company: ${f.company}`,
      f.need?.length ? `Wants help with: ${f.need.join(', ')}` : '', `Lead ID: ${lead.id}`].filter(Boolean).join('\n'),
    start: { dateTime: start.toISOString(), timeZone: 'Asia/Kolkata' },
    end: { dateTime: end.toISOString(), timeZone: 'Asia/Kolkata' },
    ...(guests.length ? { attendees: guests.map((email) => ({ email })) } : {}),
  }
}

async function accessToken() {
  const c = cfg()
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    body: new URLSearchParams({ client_id: c.clientId, client_secret: c.clientSecret, refresh_token: c.refreshToken, grant_type: 'refresh_token' }),
    signal: AbortSignal.timeout(15_000),
  })
  const json = await res.json().catch(() => ({}))
  if (!res.ok || !json.access_token) throw new Error(`Google sign-in failed (${json.error || res.status}); run scripts/calendar-auth.mjs again if this persists`)
  return json.access_token
}

export async function sendCalendar(lead) {
  const event = calendarEvent(lead)
  const url = `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(cfg().calendarId)}/events`
    + `?sendUpdates=${event.attendees ? 'all' : 'none'}`
  const res = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${await accessToken()}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(event),
    signal: AbortSignal.timeout(15_000),
  })
  if (res.ok || res.status === 409) return // 409: this booking is already on the calendar
  const json = await res.json().catch(() => ({}))
  throw new Error(`calendar responded ${res.status}${json.error?.message ? `: ${json.error.message}` : ''}`)
}

/** Only landing-page bookings that have not already happened belong on the calendar. */
export function needsCalendar(lead) {
  if (lead.type !== 'lp' || !lead.fields?.date || !lead.fields?.callSlot) return false
  try { return bookingTimes(lead.fields).end.getTime() > Date.now() } catch { return false }
}
