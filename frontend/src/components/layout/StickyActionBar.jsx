import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Phone, CalendarCheck } from 'lucide-react'
import { SiWhatsapp } from 'react-icons/si'
import { contactInfo, whatsappLink } from '../../data/site'

/**
 * Mobile-only bottom action bar: Call | WhatsApp | Book Consultation.
 * Mounted on every page except /book-a-demo*. While mounted it publishes its height as
 * --agx-sticky-h (px, excludes the iOS safe-area inset) so floating widgets, the lead
 * widget and the cookie banner can sit above it: bottom: calc(<gap> + var(--agx-sticky-h, 0px)).
 */
export const STICKY_BAR_HEIGHT = 56

// phone_click / whatsapp_click are pushed once by the global click listener in lib/analytics.js (by href); no handler here.
export default function StickyActionBar() {
  useEffect(() => {
    const root = document.documentElement
    const mq = window.matchMedia('(max-width: 767px)')
    const apply = () => root.style.setProperty('--agx-sticky-h', mq.matches ? `${STICKY_BAR_HEIGHT}px` : '0px')
    apply()
    mq.addEventListener?.('change', apply)
    return () => {
      mq.removeEventListener?.('change', apply)
      root.style.setProperty('--agx-sticky-h', '0px')
    }
  }, [])

  const item = 'flex items-center justify-center gap-1.5 whitespace-nowrap text-[13px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white'
  return (
    <nav
      aria-label="Quick contact"
      className="agx-sticky-bar fixed inset-x-0 bottom-0 z-[52] flex bg-ink text-white shadow-[0_-4px_16px_rgba(0,0,0,.18)] md:hidden"
      style={{ height: `calc(${STICKY_BAR_HEIGHT}px + env(safe-area-inset-bottom))`, paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <a href={contactInfo.phoneHref} className={`${item} flex-[0.8] border-r border-white/10`} aria-label={`Call ${contactInfo.phone}`}>
        <Phone className="h-4 w-4" aria-hidden /> Call
      </a>
      <a
        href={whatsappLink('Hi AGENTiX, I would like to know about your software services.')}
        target="_blank"
        rel="noopener noreferrer"
        className={`${item} flex-[1.1] border-r border-white/10`}
      >
        <SiWhatsapp className="h-4 w-4 text-[#25D366]" aria-hidden /> WhatsApp
      </a>
      <Link to="/book-a-demo" className={`${item} flex-[1.5] bg-accent-cta`}>
        <CalendarCheck className="h-4 w-4" aria-hidden /> Book Consultation
      </Link>
    </nav>
  )
}
