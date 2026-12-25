import { useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, CircleAlert, Loader2 } from 'lucide-react'
import ConsentCheckbox from '../common/ConsentCheckbox'
import { consent as consentText } from '../../data/consent'
import { CALL_SLOTS, NEEDS, LP_THANKS } from '../../data/landing'
import { submitLead, trackLead, LeadError, isEmail, isPhone } from '../../lib/leads'
import { track } from '../../lib/analytics'
import { whatsappLink } from '../../data/site'
import { cn } from '../../lib/cn'

// ---- dates and slots in India time, whatever the visitor's clock says
const IST_OFFSET = 5.5 * 3600_000
const istNow = () => new Date(Date.now() + IST_OFFSET) // read with getUTC*
const iso = (d) => d.toISOString().slice(0, 10)
const slotMinutes = (s) => {
  const [, h, m, ap] = s.match(/^(\d+):(\d+) (AM|PM)$/)
  return ((Number(h) % 12) + (ap === 'PM' ? 12 : 0)) * 60 + Number(m)
}
const WD = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const LONG_WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

// Next 14 days; Sundays closed; today only if a slot ≥ 60 min away is left.
function buildDays() {
  const now = istNow()
  const nowMin = now.getUTCHours() * 60 + now.getUTCMinutes()
  const days = []
  for (let i = 0; i < 14; i++) {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + i))
    const closed = d.getUTCDay() === 0
    const minMin = i === 0 ? nowMin + 60 : -1
    const slots = CALL_SLOTS.map((s) => ({ s, ok: !closed && slotMinutes(s) >= minMin }))
    days.push({ key: iso(d), wd: WD[d.getUTCDay()], day: d.getUTCDate(), month: MONTHS[d.getUTCMonth()], long: `${LONG_WD[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`, closed, slots, open: slots.some((x) => x.ok) })
  }
  return days
}

const EMPTY = { name: '', phone: '', email: '', company: '' }

export default function BookingCard({ id = 'book' }) {
  const navigate = useNavigate()
  const days = useMemo(buildDays, [])
  const firstOpen = days.findIndex((d) => d.open)
  const [page, setPage] = useState(0) // 7 days per page
  const [day, setDay] = useState(days[firstOpen]?.key)
  const [slot, setSlot] = useState('')
  const [step, setStep] = useState(1)
  const [values, setValues] = useState(EMPTY)
  const [need, setNeed] = useState([])
  const [agree, setAgree] = useState(false)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | error
  const [serverMsg, setServerMsg] = useState('')
  const startedAt = useRef(Date.now())
  const inFlight = useRef(false)
  const hp = useRef(null)
  const headingRef = useRef(null)

  const visible = days.slice(page * 7, page * 7 + 7)
  const current = days.find((d) => d.key === day)

  const pickDay = (d) => { if (!d.open) return; setDay(d.key); setSlot('') }
  const goDetails = () => {
    if (!slot) return
    setStep(2)
    track('lp_slot_selected', { slot })
    requestAnimationFrame(() => headingRef.current?.focus())
  }

  const set = (k) => (e) => { setValues((v) => ({ ...v, [k]: e.target.value })); if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined })) }
  const toggleNeed = (n) => setNeed((cur) => (cur.includes(n) ? cur.filter((x) => x !== n) : [...cur, n]))

  function validate() {
    const e = {}
    if (!values.name.trim() || values.name.trim().length < 2) e.name = 'Please enter your name.'
    if (!isPhone(values.phone)) e.phone = 'Please enter a valid mobile number.'
    if (!isEmail(values.email.trim())) e.email = 'Please enter a valid email address.'
    if (!values.company.trim()) e.company = 'Please enter your business name or website.'
    if (!agree) e.consent = consentText.required
    return e
  }

  async function onSubmit(ev) {
    ev.preventDefault()
    if (inFlight.current) return
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0]
      document.getElementById(`${id}-${first}`)?.focus()
      return
    }
    inFlight.current = true
    setStatus('sending')
    setServerMsg('')
    try {
      const fields = { ...Object.fromEntries(Object.entries(values).map(([k, v]) => [k, v.trim()])), need, date: day, callSlot: slot }
      const phone = fields.phone.replace(/[\s\-().]/g, '')
      if (/^[6-9]\d{9}$/.test(phone)) fields.phone = `+91${phone}`
      const res = await submitLead('lp', fields, { consent: agree, startedAt: startedAt.current, hp: hp.current?.value || '' })
      trackLead('lp')
      try { sessionStorage.setItem('agx_lp_lead', JSON.stringify({ id: res.id, at: Date.now() })) } catch { /* conversion fires once anyway */ }
      const first = fields.name.split(/\s+/)[0]
      const q = new URLSearchParams({ n: first, d: current?.long || day, s: slot })
      navigate(`${LP_THANKS}?${q}`, { replace: true })
    } catch (err) {
      inFlight.current = false
      setStatus('error')
      if (err instanceof LeadError && err.fieldErrors) {
        const fe = { ...err.fieldErrors }
        if (fe.date || fe.callSlot) { setStep(1); setSlot('') }
        setErrors(fe)
      }
      setServerMsg(err.message || 'Something went wrong. Please try again.')
    }
  }

  const RING = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2'
  const shortWd = (d) => d.wd.charAt(0) + d.wd.slice(1).toLowerCase()
  const range = `${visible[0].day} ${visible[0].month} to ${visible[6].day} ${visible[6].month}`
  const arrow = (to, label, Icon) => (
    <button type="button" onClick={() => setPage(to)} disabled={page === to} aria-label={label}
      className={cn('flex h-11 w-11 items-center justify-center rounded-[10px] text-heading transition-colors hover:bg-surface-alt disabled:text-heading/25 disabled:hover:bg-transparent', RING)}>
      <Icon className="h-5 w-5" aria-hidden />
    </button>
  )

  const input = (k, label, props) => (
    <div className={props.half ? '' : 'sm:col-span-2'}>
      <label htmlFor={`${id}-${k}`} className="mb-1.5 block text-sm font-semibold text-heading">
        {label} <span className="text-danger" aria-hidden>*</span>
      </label>
      <div className={cn('flex h-12 overflow-hidden rounded-[10px] border bg-white transition-colors focus-within:border-heading focus-within:ring-1 focus-within:ring-heading', errors[k] ? 'border-danger' : 'border-[#8A93A3]')}>
        {props.prefix && <span className="flex items-center pl-3.5 text-base text-body">{props.prefix}</span>}
        <input
          id={`${id}-${k}`}
          name={k}
          value={values[k]}
          onChange={set(k)}
          required
          aria-invalid={errors[k] ? true : undefined}
          aria-describedby={errors[k] ? `${id}-${k}-err` : undefined}
          className={cn('w-full min-w-0 bg-transparent pr-3.5 text-base text-heading outline-none placeholder:text-body-soft', props.prefix ? 'pl-2' : 'pl-3.5')}
          {...props.attrs}
        />
      </div>
      {errors[k] && <p id={`${id}-${k}-err`} className="mt-1.5 text-sm font-medium text-danger">{errors[k]}</p>}
    </div>
  )

  return (
    <div id={id} data-tone="light" className="relative scroll-mt-4 rounded-card bg-white px-4 pb-4 pt-5 text-body shadow-float sm:p-6 lg:scroll-mt-24">
      {step === 1 ? (
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-h3 text-heading">Pick a day and time</h2>
            <p className="shrink-0 text-caption text-body-soft">Step 1 of 2</p>
          </div>

          <div className="mt-1 flex items-center justify-between">
            <p className="text-caption text-body">{range}, India time</p>
            <div className="-mr-2 flex">
              {arrow(0, 'Previous week', ChevronLeft)}
              {arrow(1, 'Next week', ChevronRight)}
            </div>
          </div>

          <div role="radiogroup" aria-label="Day" className="mt-1 grid grid-cols-7 gap-1 sm:gap-1.5">
            {visible.map((d) => {
              const on = d.key === day
              return (
                <button
                  key={d.key}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  aria-label={d.closed ? `${d.long}, closed` : d.open ? d.long : `${d.long}, no slots left`}
                  disabled={!d.open}
                  onClick={() => pickDay(d)}
                  className={cn(
                    'flex h-[60px] flex-col items-center justify-center rounded-[10px] border tabular-nums transition-colors', RING,
                    on ? 'border-heading bg-heading text-white' : 'border-[#D3D9E3] bg-white text-heading hover:border-heading',
                    !d.open && 'cursor-not-allowed border-transparent bg-transparent text-body-soft/70 hover:border-transparent',
                  )}
                >
                  <span className={cn('text-[13px] leading-tight', on ? 'text-white/80' : d.open && 'text-body')}>{shortWd(d)}</span>
                  <span className="mt-0.5 text-lg font-semibold leading-tight">{d.day}</span>
                </button>
              )
            })}
          </div>

          <p className="mt-4 text-sm font-semibold text-heading" aria-live="polite">{current?.long}</p>
          {/* every slot keeps its place, taken or not, so the card never changes height */}
          <div role="radiogroup" aria-label="Time" className="mt-2 grid grid-cols-3 gap-2 md:grid-cols-6 lg:grid-cols-3 xl:grid-cols-6">
            {current?.slots.map(({ s, ok }) => {
              const on = s === slot
              return (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  aria-label={ok ? s : `${s}, not available`}
                  disabled={!ok}
                  onClick={() => setSlot(s)}
                  className={cn(
                    'h-11 whitespace-nowrap rounded-[10px] border text-sm font-medium tabular-nums transition-colors', RING,
                    on ? 'border-accent bg-accent-soft font-semibold text-accent-strong ring-1 ring-inset ring-accent' : 'border-[#D3D9E3] bg-white text-heading hover:border-heading',
                    !ok && 'cursor-not-allowed border-transparent bg-surface-alt text-body-soft/70 hover:border-transparent',
                  )}
                >
                  {s}
                </button>
              )
            })}
          </div>

          {/* the server refused this day or time: say so here, next to the slots */}
          {!slot && (errors.callSlot || errors.date) && <p role="alert" className="mt-3 text-sm font-medium text-danger">{errors.callSlot || errors.date}</p>}

          <button type="button" onClick={goDetails} disabled={!slot} className="btn-primary mt-4 w-full tabular-nums disabled:bg-surface-alt disabled:text-body disabled:hover:bg-surface-alt">
            {slot ? `Continue with ${shortWd(current)} ${current.day}, ${slot}` : 'Select a time to continue'}
          </button>
        </div>
      ) : (
        <form noValidate onSubmit={onSubmit}>
          <div className="flex items-baseline justify-between gap-4">
            <h2 ref={headingRef} tabIndex={-1} className="scroll-mt-24 text-h3 text-heading outline-none">Your details</h2>
            <p className="shrink-0 text-caption text-body-soft">Step 2 of 2</p>
          </div>
          <div className="mt-3 flex min-h-[48px] items-center justify-between gap-3 rounded-[10px] bg-surface-alt pl-3.5">
            <p className="text-sm font-semibold tabular-nums text-heading">{current?.long}, {slot}</p>
            <button type="button" onClick={() => setStep(1)} aria-label="Change day or time" className={cn('min-h-[48px] rounded-[10px] px-3.5 text-sm font-semibold text-accent-strong underline underline-offset-4', RING)}>Change</button>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {input('name', 'Full name', { half: true, attrs: { autoComplete: 'name', autoCapitalize: 'words', placeholder: 'Your name', maxLength: 100 } })}
            {input('phone', 'Mobile / WhatsApp', { half: true, prefix: '+91', attrs: { type: 'tel', inputMode: 'tel', autoComplete: 'tel-national', placeholder: '98XXX XXXXX', maxLength: 16 } })}
            {input('email', 'Work email', { half: true, attrs: { type: 'email', inputMode: 'email', autoComplete: 'email', placeholder: 'you@company.com', maxLength: 254 } })}
            {input('company', 'Business name or website', { half: true, attrs: { autoComplete: 'organization', placeholder: 'Sharma Realty', maxLength: 150 } })}
          </div>

          <fieldset className="mt-4">
            <legend className="mb-2 text-sm font-semibold text-heading">What would you like to automate? <span className="font-normal text-body">(optional)</span></legend>
            <div className="flex flex-wrap gap-2">
              {NEEDS.map((n) => {
                const on = need.includes(n)
                return (
                  <button key={n} type="button" aria-pressed={on} onClick={() => toggleNeed(n)}
                    className={cn('min-h-[44px] rounded-[10px] border px-3 text-sm transition-colors', RING, on ? 'border-accent bg-accent-soft font-medium text-accent-strong ring-1 ring-inset ring-accent' : 'border-[#D3D9E3] bg-white font-medium text-heading hover:border-heading')}>
                    {n}
                  </button>
                )
              })}
            </div>
          </fieldset>

          {/* bots fill hidden fields; people never see this */}
          <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor={`${id}-site`}>Leave this empty</label>
            <input id={`${id}-site`} ref={hp} name="agx_hp_x7" tabIndex={-1} autoComplete="off" />
          </div>

          <div className="mt-5">
            <ConsentCheckbox id={`${id}-consent`} checked={agree} onChange={(v) => { setAgree(v); if (errors.consent) setErrors((x) => ({ ...x, consent: undefined })) }} label={consentText.enquiry} withdrawText={consentText.withdraw} error={errors.consent} />
          </div>

          {status === 'error' && serverMsg && (
            <div role="alert" className="mt-4 flex gap-2.5 rounded-[10px] bg-red-50 p-3.5 text-sm text-danger">
              <CircleAlert className="mt-px h-[18px] w-[18px] shrink-0" aria-hidden />
              <p>
                {serverMsg}{' '}
                <a href={whatsappLink('Hi, I tried to book a free AI call on your website.')} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">Book on WhatsApp instead</a>
              </p>
            </div>
          )}

          <button type="submit" disabled={status === 'sending'} className="btn-primary mt-4 w-full">
            {status === 'sending' ? <><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Booking your demo</> : 'Confirm my free demo'}
          </button>
          <p className="mt-3 text-center text-[13px] text-body">We never share your details. No spam.</p>
        </form>
      )}
    </div>
  )
}
