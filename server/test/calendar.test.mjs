import { test } from 'node:test'
import assert from 'node:assert/strict'
import { bookingTimes, calendarEvent, needsCalendar, sendCalendar } from '../src/calendar.mjs'

const lead = { id: 'L1', type: 'lp', fields: { name: 'Asha', phone: '+919800000000', email: 'a@b.co', company: 'Acme', date: '2099-01-05', callSlot: '12:00 PM' } }

test('calendar: India time, 30 minutes, no guests unless configured', () => {
  assert.equal(bookingTimes(lead.fields).start.toISOString(), '2099-01-05T06:30:00.000Z')
  assert.equal(bookingTimes(lead.fields).end.toISOString(), '2099-01-05T07:00:00.000Z')
  assert.match(calendarEvent(lead).id, /^[0-9a-f]{64}$/)
  assert.equal(calendarEvent(lead).attendees, undefined)
})

test('calendar: only upcoming landing-page bookings', () => {
  assert.equal(needsCalendar(lead), true)
  assert.equal(needsCalendar({ ...lead, type: 'popup' }), false)
  assert.equal(needsCalendar({ ...lead, fields: { ...lead.fields, date: '2020-01-05' } }), false)
})

test('calendar: an existing event counts as delivered, other errors are retried', async (t) => {
  let status = 409
  t.mock.method(globalThis, 'fetch', async (url) => (String(url).includes('/token')
    ? new Response('{"access_token":"x"}') : new Response('{}', { status })))
  await sendCalendar(lead)
  status = 403
  await assert.rejects(sendCalendar(lead), /403/)
})
