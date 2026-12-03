import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Loader2, ArrowRight, AlertCircle } from 'lucide-react'
import { consent as consentText } from '../../data/consent'
import { submitLead, trackLead, isPhone, LeadError } from '../../lib/leads'
import ConsentCheckbox from '../common/ConsentCheckbox'
import { cn } from '../../lib/cn'

const SERVICES = [
  'Custom software development',
  'CRM and lead management',
  'WhatsApp AI agent',
  'AI voice agent',
  'Hospital or clinic management',
  'Property or hotel management',
  'Gym management',
  'Business automation',
  'Something else',
]

const input = 'w-full rounded-xl border bg-white px-4 py-3 text-base text-heading transition-colors placeholder:text-body-soft focus:outline-none focus:ring-2 focus:ring-accent/20 sm:text-sm'

/** Short enquiry form: Name, Phone, Service requirement + consent. Posts as the "popup" lead type. */
export default function ContactQuickForm() {
  const navigate = useNavigate()
  const [data, setData] = useState({ name: '', phone: '', service: '' })
  const [errors, setErrors] = useState({})
  const [agree, setAgree] = useState(false)
  const [busy, setBusy] = useState(false)
  const [failure, setFailure] = useState('')
  const inFlight = useRef(false)
  const startedAt = useRef(Date.now())
  const hpRef = useRef(null)

  const set = (k, v) => { setData((d) => ({ ...d, [k]: v })); setErrors((e) => ({ ...e, [k]: undefined })); setFailure('') }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (inFlight.current) return
    const errs = {}
    if (!data.name.trim()) errs.name = 'Please enter your name.'
    if (!data.phone.trim()) errs.phone = 'Please enter your phone number.'
    else if (!isPhone(data.phone)) errs.phone = 'Enter a valid phone number with 7-15 digits, e.g. +91 98XXX XXXXX'
    if (!data.service) errs.service = 'Please choose what you need.'
    if (!agree) errs.consent = consentText.required
    if (Object.keys(errs).length) { setErrors(errs); return }
    inFlight.current = true
    setBusy(true)
    setFailure('')
    try {
      await submitLead('popup', { name: data.name.trim(), phone: data.phone.trim(), service: data.service }, { consent: agree, startedAt: startedAt.current, hp: hpRef.current?.value || '' })
      trackLead('popup')
      const first = data.name.trim().split(/\s+/)[0]
      navigate(`/thank-you?type=popup${first ? `&n=${encodeURIComponent(first)}` : ''}`, { replace: true })
    } catch (err) {
      const fe = err instanceof LeadError && err.fieldErrors
      if (fe) setErrors(fe)
      setFailure(err.message || 'Something went wrong. Please try again.')
    } finally {
      inFlight.current = false
      setBusy(false)
    }
  }

  const field = (k) => ({
    id: `q-${k}`, name: k, 'aria-invalid': errors[k] ? true : undefined, 'aria-describedby': errors[k] ? `q-${k}-error` : undefined,
    className: cn(input, errors[k] ? 'border-danger' : 'border-line focus:border-accent'),
  })
  const err = (k) => errors[k] && <p id={`q-${k}-error`} className="mt-1 text-xs font-medium text-danger">{errors[k]}</p>

  return (
    <div id="quick-enquiry" className="scroll-mt-24 rounded-3xl border border-line bg-white p-6 shadow-card md:p-8">
      <h2 className="text-xl font-bold text-heading">Tell us what you need</h2>
      <p className="mt-1 text-sm text-body">Share your name, phone number and requirement. We will call you during office hours (Monday to Saturday, 10 AM to 7 PM).</p>
      <form onSubmit={onSubmit} noValidate aria-busy={busy} className="mt-5 space-y-4">
        {failure && (
          <p role="alert" className="flex items-start gap-2 rounded-xl border border-danger/30 bg-red-50 px-4 py-3 text-sm font-semibold text-danger">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {failure}
          </p>
        )}
        <div>
          <label htmlFor="q-name" className="mb-1.5 block text-sm font-semibold text-heading">Name <span className="text-accent" aria-hidden>*</span></label>
          <input {...field('name')} type="text" autoComplete="name" maxLength={100} value={data.name} onChange={(e) => set('name', e.target.value)} />
          {err('name')}
        </div>
        <div>
          <label htmlFor="q-phone" className="mb-1.5 block text-sm font-semibold text-heading">Phone <span className="text-accent" aria-hidden>*</span></label>
          <input {...field('phone')} type="tel" inputMode="tel" autoComplete="tel" maxLength={20} placeholder="+91 98XXX XXXXX" value={data.phone} onChange={(e) => set('phone', e.target.value)} />
          {err('phone')}
        </div>
        <div>
          <label htmlFor="q-service" className="mb-1.5 block text-sm font-semibold text-heading">Service requirement <span className="text-accent" aria-hidden>*</span></label>
          <select {...field('service')} value={data.service} onChange={(e) => set('service', e.target.value)}>
            <option value="">Select a service</option>
            {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          {err('service')}
        </div>
        {/* honeypot: hidden from people, bots fill it */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="q-website">Leave this empty</label>
          <input ref={hpRef} id="q-website" name="agx_hp_x7" type="text" tabIndex={-1} autoComplete="off" />
        </div>
        <ConsentCheckbox
          id="consent-quick"
          checked={agree}
          onChange={(v) => { setAgree(v); setErrors((e) => ({ ...e, consent: undefined })) }}
          label={<>{consentText.enquiry} <span className="text-accent" aria-hidden>*</span></>}
          withdrawText={consentText.withdraw}
          error={errors.consent}
        />
        <button type="submit" disabled={busy} className="btn-primary w-full justify-center disabled:opacity-80 sm:w-auto">
          {busy ? <><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending...</> : <>Send enquiry <ArrowRight className="h-4 w-4" aria-hidden /></>}
        </button>
      </form>
    </div>
  )
}
