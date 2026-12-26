import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { footer } from '../../data/site'
import { consent as consentText } from '../../data/consent'
import { submitLead, trackLead, isEmail } from '../../lib/leads'
import { cn } from '../../lib/cn'
import ConsentCheckbox from '../common/ConsentCheckbox'
import { analyticsEnabled, CONSENT_EVENT } from '../../lib/analytics'
import Logo from './Logo'
import SocialLinks from '../common/SocialLinks'

const LINK = 'rounded transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'
const UNDER = 'text-white underline decoration-white/25 underline-offset-4 hover:decoration-accent'

/** Dark footer: contact details first, then the link groups, newsletter, legal line.
    On phones it is kept short: tight rows, link groups as accordions two to a row; every link stays in the HTML. */
export default function SiteFooter() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [agree, setAgree] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const startedAt = useRef(Date.now())
  const inFlight = useRef(false)
  const [openCol, setOpenCol] = useState(null) // phone only: which link group is open

  // AGX-002: only claim a subscription after the server stored it; then the thank-you page.
  const subscribe = async (e) => {
    e.preventDefault()
    if (inFlight.current) return
    const value = email.trim()
    if (!isEmail(value)) { setError('Please enter a valid email address.'); return }
    if (!agree) { setError('Please tick the box to agree to receive updates.'); return }
    inFlight.current = true
    setBusy(true)
    setError('')
    try {
      await submitLead('newsletter', { email: value }, { consent: true, marketing: true, startedAt: startedAt.current })
      trackLead('newsletter')
      navigate('/thank-you?type=newsletter', { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      inFlight.current = false
      setBusy(false)
    }
  }
  const c = footer.contact
  const big = 'inline-block py-2 md:mt-1.5 md:py-1.5 lg:py-0 whitespace-nowrap rounded font-display text-h4 md:text-h2 tabular-nums text-white transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:text-display'
  // keep "Sector 5" and "New Delhi" on one line
  const address = c.address.replace('Sector 5', 'Sector\u00a05').replace('New Delhi ', 'New\u00a0Delhi\u00a0').replace('Plot No. ', 'Plot No.\u00a0')
  const hours = c.hours.replace(/\d.*$/, (t) => t.replace(/ /g, '\u00a0'))
  const row = 'grid grid-cols-[64px_1fr] md:block md:space-y-1'

  return (
    <footer data-site-footer data-tone="dark" className="border-t border-white/10 bg-night text-base text-ink-muted">
      {/* contact: the two numbers large, the rest quiet */}
      <div className="container-x pb-4 pt-6 md:pb-16 md:pt-20">
        <div className="grid md:grid-cols-2 md:gap-8">
          <div className="flex items-center justify-between gap-3 md:block">
            <p>Call us</p>
            <a href={c.phoneHref} className={big}>{c.phone}</a>
          </div>
          <div className="flex items-center justify-between gap-3 md:block">
            <p>WhatsApp</p>
            <a href={c.whatsappHref} target="_blank" rel="noopener noreferrer" className={big}>{c.whatsappDisplay}</a>
          </div>
        </div>
        <dl className="mt-3 grid gap-x-8 gap-y-2 text-sm leading-snug md:text-base md:leading-normal md:mt-14 md:grid-cols-2 md:gap-y-8 lg:grid-cols-4">
          <div className={row}>
            <dt>Sales</dt>
            <dd><a href={`mailto:${c.email}`} className={cn(LINK, UNDER, '-my-2.5 inline-block py-2.5')}>{c.email}</a></dd>
          </div>
          <div className={row}>
            <dt>Support</dt>
            <dd><a href={`mailto:${c.supportEmail}`} className={cn(LINK, UNDER, '-my-2.5 inline-block py-2.5')}>{c.supportEmail}</a></dd>
          </div>
          <div className={row}>
            <dt>Office</dt>
            <dd>
              <address className="max-w-xs not-italic text-white"><span className="block">AGENTiX (Santure AI Private Limited),</span> {address}</address>
              <a href={c.mapUrl} target="_blank" rel="noopener noreferrer" className={cn(LINK, UNDER, '-mb-1 inline-flex min-h-[36px] items-center md:mb-0 md:min-h-[44px]')}>Find us on Google Maps</a>
            </dd>
          </div>
          <div className={row}>
            <dt>Hours</dt>
            <dd className="text-white">{hours}</dd>
          </div>
        </dl>
      </div>

      {/* link groups */}
      <div className="border-t border-white/10">
        <div className="container-x grid grid-cols-2 gap-x-4 md:grid-cols-4 md:gap-x-4 md:gap-y-8 md:py-14 lg:grid-cols-5 lg:gap-x-8">
          {footer.cols.map((col) => {
            const open = openCol === col.title
            const wide = col.title === 'Locations' // tablet: one line under the four groups
            const id = `footer-${col.title.toLowerCase()}`
            return (
              <div key={col.title} className={cn('border-b border-white/10 md:border-0', open && 'max-md:col-span-2', wide && 'md:col-span-4 lg:col-span-1')}>
                <h3 className="hidden font-body text-base font-semibold text-white md:block">{col.title}</h3>
                <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpenCol(open ? null : col.title)} className="flex min-h-[44px] w-full items-center justify-between text-left text-base font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:hidden">
                  {col.title}
                  <ChevronDown className={cn('h-5 w-5 text-white/50 transition-transform duration-200', open && 'rotate-180')} aria-hidden />
                </button>
                <ul id={id} className={cn('grid-cols-2 gap-x-5 pb-4 md:mt-3 md:pb-0', open ? 'grid' : 'hidden', wide ? 'md:flex md:gap-x-8 lg:block' : 'md:block')}>
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link to={l.to} className={cn(LINK, 'flex min-h-[44px] items-center py-1 leading-snug lg:min-h-0 lg:py-1.5')}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>

      {/* newsletter */}
      <div className="md:border-t md:border-white/10">
        <div className="container-x grid grid-cols-1 gap-2.5 py-4 md:grid-cols-2 md:gap-10 md:py-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="text-base font-semibold text-white md:text-h4">{footer.newsletter.title}</h3>
            <p className="mt-1 hidden md:block">{footer.newsletter.blurb}</p>
          </div>
          <form className="min-w-0 lg:col-span-7 xl:col-span-6 xl:col-start-7" onSubmit={subscribe} noValidate aria-busy={busy}>
            <div className="flex gap-2.5">
              <label className="sr-only" htmlFor="footer-email">Email address</label>
              <input
                id="footer-email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError('') }}
                placeholder={footer.newsletter.placeholder}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? 'footer-email-error' : undefined}
                className="h-12 min-w-0 flex-1 rounded-[10px] border border-white/25 bg-transparent px-4 text-base text-white placeholder:text-ink-muted focus:border-accent focus:outline-none"
              />
              <button type="submit" disabled={busy} className="btn shrink-0 border border-white/25 text-white hover:border-white disabled:opacity-80">
                {busy ? footer.newsletter.submitting : footer.newsletter.submit}
              </button>
            </div>
            <div className="mt-1.5 max-md:[&_label]:text-xs md:mt-3">
              <ConsentCheckbox id="footer-consent" checked={agree} onChange={(v) => { setAgree(v); setError('') }} label={consentText.newsletter} dark />
            </div>
            <p id="footer-email-error" role="alert" className="mt-2 text-sm font-medium text-[#FF9B8F] empty:hidden">{error}</p>
          </form>
        </div>
      </div>

      {/* sign-off */}
      <div className="border-t border-white/10">
        <div className="container-x pb-[calc(6rem+env(safe-area-inset-bottom))] pt-4 md:pt-8 lg:pb-8">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-8">
              <Logo dark />
              <p className="hidden max-w-md text-caption md:block">{footer.brandBlurb}</p>
            </div>
            <SocialLinks withWhatsApp className="-mx-3 shrink-0 gap-0 md:mx-0" itemClassName="border-0 text-ink-muted hover:bg-white/10 max-sm:w-10" />
          </div>
          <div className="mt-2 flex flex-col gap-x-8 gap-y-1 text-caption md:mt-8 xl:flex-row xl:items-center xl:justify-between">
            <p><span suppressHydrationWarning>© {new Date().getFullYear()} {footer.copyright}</span> <span className="block sm:inline">{footer.entity}.</span></p>
            <div className="flex flex-wrap gap-x-4">
              {footer.legal.map((l) => (
                <Link key={l.label} to={l.to} className={cn(LINK, 'inline-flex min-h-[44px] items-center whitespace-nowrap')}>{l.label}</Link>
              ))}
              {analyticsEnabled() && (
                <button type="button" onClick={() => window.dispatchEvent(new Event(CONSENT_EVENT))} className={cn(LINK, 'min-h-[44px] whitespace-nowrap text-left')}>
                  Cookie settings
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
