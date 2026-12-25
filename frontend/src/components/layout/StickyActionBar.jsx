import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Phone, MessageCircleQuestion } from 'lucide-react'
import { SiWhatsapp } from 'react-icons/si'
import { brand, contactInfo, whatsappLink } from '../../data/site'
import { toggleAssistant } from './ContactDock'

/**
 * Phone and tablet bottom bar (below 1024px): Call | WhatsApp | Ask AI | Book a free demo. It is the only thing that
 * floats on a phone. Mounted on every page except /book-a-demo*. While mounted it publishes its
 * height as --agx-sticky-h (px, without the iOS safe-area inset) for panels that open above it.
 */
export const STICKY_BAR_HEIGHT = 64

// phone_click / whatsapp_click are pushed once by the global click listener in lib/analytics.js (by href); no handler here.
export default function StickyActionBar() {
  useEffect(() => {
    const root = document.documentElement
    const mq = window.matchMedia('(max-width: 1023px)')
    const apply = () => root.style.setProperty('--agx-sticky-h', mq.matches ? `${STICKY_BAR_HEIGHT}px` : '0px')
    apply()
    mq.addEventListener?.('change', apply)
    return () => {
      mq.removeEventListener?.('change', apply)
      root.style.setProperty('--agx-sticky-h', '0px')
    }
  }, [])

  const item = 'flex h-full flex-1 flex-col items-center justify-center gap-1 whitespace-nowrap text-[13px] font-medium leading-none text-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent'
  return (
    <nav
      aria-label="Quick contact"
      className="agx-sticky-bar fixed inset-x-0 bottom-0 z-[52] flex items-center border-t border-white/10 bg-ink pl-1 pr-2.5 text-white lg:hidden"
      style={{ height: `calc(${STICKY_BAR_HEIGHT}px + env(safe-area-inset-bottom))`, paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <a href={contactInfo.phoneHref} className={item} aria-label={`Call ${contactInfo.phone}`}>
        <Phone className="h-5 w-5" aria-hidden /> Call
      </a>
      <a href={whatsappLink('Hi AGENTiX, I would like to know about your software services.')} target="_blank" rel="noopener noreferrer" className={item}>
        <SiWhatsapp className="h-5 w-5" aria-hidden /> WhatsApp
      </a>
      <button type="button" data-assistant-toggle aria-haspopup="dialog" aria-label="Ask AI: open the assistant" onClick={toggleAssistant} className={item}>
        <MessageCircleQuestion className="h-5 w-5" aria-hidden /> Ask AI
      </button>
      <Link to={brand.book.to} className="ml-1.5 flex h-12 shrink-0 items-center justify-center rounded-[10px] bg-accent-cta px-3.5 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
        {brand.book.label}
      </Link>
    </nav>
  )
}
