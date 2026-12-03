import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { analyticsEnabled, getConsent, setConsent, CONSENT_EVENT } from '../../lib/analytics'

/**
 * Cookie choice (DPDP Act: consent before non-essential tracking). Text per C-8.
 * Shown when localStorage.agx_consent is empty, or when reopened from the footer ("Cookie settings")
 * via the window event CONSENT_EVENT. "Reject" is as easy as "Accept all".
 *
 * Layout: a small card pinned to the bottom, never a full-screen overlay, so forms and /book-a-demo
 * stay usable. It sits above the mobile sticky bar: set the CSS variable --agx-sticky-h (e.g. 64px)
 * on :root (or the bar's wrapper) to the sticky bar's height; the banner offsets itself by it.
 * Default 0px when no bar exists.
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

  if (!analyticsEnabled() || !open) return null
  const choose = (c) => { setConsent(c); setOpen(false); setCustom(false) }

  const toggle = ({ id, label, desc, checked, onChange }) => (
    <label htmlFor={id} className="flex cursor-pointer items-start gap-3 rounded-xl border border-line p-3">
      <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-1 h-4 w-4 accent-[#CC4A12]" />
      <span className="text-sm leading-snug text-body"><strong className="block text-ink">{label}</strong>{desc}</span>
    </label>
  )

  return (
    <div
      role="region"
      aria-label="Your privacy choices"
      style={{ bottom: 'calc(var(--agx-sticky-h, 0px) + 0.75rem + env(safe-area-inset-bottom))' }}
      className="fixed inset-x-3 z-[90] mx-auto max-h-[60vh] max-w-xl overflow-y-auto rounded-2xl border border-line bg-white p-3 shadow-float sm:max-h-[80vh] sm:p-5"
    >
      <h2 className="text-sm font-semibold text-ink sm:text-base">Your privacy choices</h2>
      <p className="mt-1 text-xs leading-snug text-body sm:text-sm sm:leading-relaxed">
        We use necessary storage to run this website. With your permission, we also use analytics cookies to understand how the site is used, and advertising cookies to measure our ads (Google). You can change your choice any time from &ldquo;Cookie settings&rdquo;. See our{' '}
        <Link to="/privacy" className="font-semibold text-accent-strong underline underline-offset-2">Privacy Policy</Link>.
      </p>
      {custom && (
        <div className="mt-3 space-y-2">
          {toggle({ id: "agx-c-an", label: "Analytics", desc: "Helps us improve the website", checked: analytics, onChange: setAnalytics })}
          {toggle({ id: "agx-c-ad", label: "Advertising", desc: "Helps us measure and show relevant ads", checked: ads, onChange: setAds })}
        </div>
      )}
      <div className="mt-2 flex flex-wrap gap-2 sm:mt-3">
        {custom ? (
          <button type="button" onClick={() => choose({ analytics, ads })} className="btn-primary px-3 py-2 text-sm sm:px-4">Save choices</button>
        ) : (
          <>
            <button type="button" onClick={() => choose({ analytics: true, ads: true })} className="btn-primary px-3 py-2 text-sm sm:px-4">Accept all</button>
            <button type="button" onClick={() => choose({ analytics: false, ads: false })} className="btn-outline px-3 py-2 text-sm sm:px-4">Reject</button>
            <button type="button" onClick={() => setCustom(true)} className="btn-outline px-3 py-2 text-sm sm:px-4">Customize</button>
          </>
        )}
      </div>
    </div>
  )
}
