import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Check, Phone } from 'lucide-react'
import { SiWhatsapp } from 'react-icons/si'
import Seo from '../components/common/Seo'
import { SceneStage } from '../components/scenes'
import { contactInfo, whatsappLink } from '../data/site'
import { reportAdsConversion } from '../lib/analytics'

// Reached only after the server confirmed the booking (BookingCard navigates here with
// replace, so Back/refresh never resubmits). The Google Ads conversion fires once per lead id.
const NEXT = [
  { t: 'We confirm on WhatsApp or by call', d: 'During office hours, Monday to Saturday, 10\u00a0AM\u00a0to\u00a07\u00a0PM.' },
  { t: 'We ask a few quick questions', d: 'So the demo is about your business, not a general pitch.' },
  { t: 'Your free 30-minute demo', d: 'We show what to automate first and answer your questions.' },
]

const clean = (v, max, re) => { const s = (v || '').slice(0, max); return re.test(s) ? s : '' }

export default function LandingThankYouPage() {
  const [params] = useSearchParams()
  const name = clean(params.get('n'), 30, /^[\p{L}\p{M}.'-]+$/u)
  const day = clean(params.get('d'), 40, /^[\p{L}\d ,-]+$/u)
  const slot = clean(params.get('s'), 10, /^\d{1,2}:\d{2} (AM|PM)$/)
  const [booked] = useState(() => { try { return JSON.parse(sessionStorage.getItem('agx_lp_lead') || 'null') } catch { return null } })

  useEffect(() => {
    document.body.classList.add('agx-lp')
    if (booked?.id) reportAdsConversion(booked.id)
    return () => document.body.classList.remove('agx-lp')
  }, [booked])

  const waText = `Hi AGENTiX, I just booked a free AI call${day && slot ? ` for ${day}, ${slot}` : ''}.`

  const btn = 'btn flex-1 whitespace-nowrap border border-white/25 text-white hover:border-white/70 focus-visible:ring-offset-night sm:flex-none'
  const contact = (
    <>
      <a href={whatsappLink(waText)} target="_blank" rel="noopener noreferrer" className={btn}><SiWhatsapp className="h-5 w-5" aria-hidden /> Message on WhatsApp</a>
      <a href={contactInfo.phoneHref} className={`${btn} tabular-nums`}><Phone className="h-4 w-4" aria-hidden /> {contactInfo.phone}</a>
    </>
  )

  return (
    <>
      <Seo title="Your call is booked — AGENTiX" description="Thank you for booking a free AI automation call." noindex />
      <SceneStage tone="dark" rounded={false} className="min-h-screen !p-0">
        <header className="container-x flex h-16 items-center lg:h-[72px]">
          <Link to="/" aria-label="AGENTiX home" className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"><img src="/agentix-logo-white.png" alt="AGENTiX" width="300" height="125" className="h-10 w-auto lg:h-11" /></Link>
        </header>
        <main id="main" tabIndex={-1} className="container-x grid gap-8 pb-14 pt-6 outline-none lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-14 lg:pt-[max(2.5rem,9vh)] xl:grid-cols-[minmax(0,1fr)_minmax(0,540px)] xl:gap-20">
          <div>
            <h1 className="max-w-[9em] text-display text-white lg:text-hero">Your demo is booked{name ? `, ${name}` : ''}</h1>
            <p className="mt-4 max-w-[30em] text-copy text-white/75 md:text-lead lg:mt-6">Need a different time? Just message us and we will move it.</p>
            <div className="mt-7 hidden flex-wrap gap-3 lg:flex">{contact}</div>
          </div>

          <div data-tone="light" className="rounded-card bg-white p-5 text-body shadow-float sm:p-7">
            {day && slot && (
              <div className="mb-6 flex items-start justify-between gap-4 border-b border-line pb-6">
                <div>
                  <p className="text-h3 font-display text-heading">{day}</p>
                  <p className="mt-1 font-display text-h2 tabular-nums text-heading">{slot}</p>
                  <p className="mt-1 text-caption">30 minutes, India time</p>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-white"><Check className="h-6 w-6" strokeWidth={2.5} aria-hidden /></span>
              </div>
            )}
            <h2 className="text-h4">What happens next</h2>
            <ol className="mt-4 grid gap-6">
              {NEXT.map((s, i) => (
                <li key={s.t} className="relative pl-8">
                  {i < NEXT.length - 1 && <span aria-hidden className="absolute -bottom-6 left-[5px] top-2 w-0.5 bg-accent" />}
                  <span aria-hidden className="absolute left-0 top-1.5 h-3 w-3 rounded-full bg-accent ring-4 ring-white" />
                  <h3 className="font-body text-base font-semibold">{s.t}</h3>
                  <p className="mt-0.5 text-caption">{s.d}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 border-t border-line pt-5 text-caption">
              While you wait, see <Link to="/case-studies" className="font-semibold text-accent-strong underline underline-offset-2">what we have built for other businesses</Link>.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:hidden">{contact}</div>
        </main>
      </SceneStage>
    </>
  )
}
