import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { analyticsEnabled, getConsent, setConsent, CONSENT_EVENT } from '../../lib/analytics'

/**
 * Cookie choice (DPDP Act: consent before non-essential tracking). Text per C-8.
 * Shown when localStorage.agx_consent is empty, or when reopened from the footer ("Cookie settings")
 * via the window event CONSENT_EVENT. "Reject" is as easy as "Accept all".
 *
 * Layout: never an overlay, and short: small type and tight spacing on phones. On phones it takes the place of the bottom bar (it covers it, so the page
 * loses no more height than needed); from 768px it is one slim strip along the bottom edge. While it
 * is open body.agx-consent-open hides the contact dock and holds back the lead form.
 */
export default function CookieConsent() {
  const [open, setOpen] = useState(false) // false on the server and on first client render (hydration-safe); opened in the effect below
  const [custom, setCustom] = useState(false)
  const [analytics, setAnalytics] = useState(true)
  const [ads, setAds] = useState(true)

  useEffect(() => {
    if (analyticsEnabled() && getConsent() == null) setOpen(true)
    const reopen = () => {
      const c = getConsent()
      setAnalytics(c ? !!c.analytics : true)
      setAds(c ? !!c.ads : true)
      setCustom(!!c)
      setOpen(true)
    }
    window.addEventListener(CONSENT_EVENT, reopen)
    return () => window.removeEventListener(CONSENT_EVENT, reopen)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('agx-consent-open', open)
    return () => document.body.classList.remove('agx-consent-open')
  }, [open])

  if (!analyticsEnabled() || !open) return null
  const choose = (c) => { setConsent(c); setOpen(false); setCustom(false) }

  const toggle = ({ id, label, desc, checked, onChange }) => (
    <label htmlFor={id} className="flex min-h-[44px] cursor-pointer items-center gap-3">
      <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="h-5 w-5 shrink-0 accent-[#CC4A12]" />
      <span className="text-sm leading-snug text-body"><strong className="font-semibold text-heading">{label}.</strong> {desc}</span>
    </label>
  )
  // Accept and Reject look the same on purpose: neither is pushed.
  const btn = 'inline-flex min-h-[44px] flex-1 items-center justify-center whitespace-nowrap rounded-[10px] border border-heading/80 bg-white px-4 text-sm font-semibold text-heading transition-colors hover:bg-heading hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 md:flex-none'
  const quiet = 'min-h-[44px] rounded px-2 text-sm font-semibold text-body underline underline-offset-4 hover:text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'

  return (
    <div
      role="region"
      aria-label="Your privacy choices"
      data-tone="light"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      className="fixed inset-x-0 bottom-0 z-[90] max-h-[60vh] overflow-y-auto border-t border-line bg-white"
    >
      <div className="container-x flex flex-col gap-2 py-2 md:flex-row md:items-center md:gap-8 md:py-3">
        <div className="min-w-0 flex-1">
          <p className="text-[12px] leading-[1.4] text-body md:text-[13px]">
            <strong className="font-semibold text-heading">Your privacy choices.</strong>{' '}
            We use necessary storage to run this website. With your permission, we also use analytics cookies to understand site use and advertising cookies (Google) to measure our ads. Change this any time in &ldquo;Cookie settings&rdquo;. See our{' '}
            <Link to="/privacy" className="font-semibold text-accent-strong underline underline-offset-2">Privacy Policy</Link>.
          </p>
          {custom && (
            <div className="mt-2 flex flex-col gap-x-8 sm:flex-row sm:flex-wrap">
              {toggle({ id: 'agx-c-an', label: 'Analytics', desc: 'Helps us improve the website', checked: analytics, onChange: setAnalytics })}
              {toggle({ id: 'agx-c-ad', label: 'Advertising', desc: 'Helps us measure and show relevant ads', checked: ads, onChange: setAds })}
            </div>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {custom ? (
            <button type="button" onClick={() => choose({ analytics, ads })} className={btn}>Save choices</button>
          ) : (
            <>
              <button type="button" onClick={() => choose({ analytics: true, ads: true })} className={btn}>Accept all</button>
              <button type="button" onClick={() => choose({ analytics: false, ads: false })} className={btn}>Reject</button>
              <button type="button" onClick={() => setCustom(true)} className={quiet}>Customize</button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
