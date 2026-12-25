import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { PhoneIncoming, MessageCircleQuestion } from 'lucide-react'
import { SiWhatsapp } from 'react-icons/si'
import { contactInfo, whatsappLink } from '../../data/site'
import { cn } from '../../lib/cn'

/** Opens or closes the assistant panel (AssistantWidget listens for this event). */
export const toggleAssistant = () => window.dispatchEvent(new Event('agx:assistant-toggle'))

/**
 * 1024px and up: one small bar in the bottom-right corner, WhatsApp | Call back | Ask AI.
 * "Call back" opens the lead form (public/lead-widget, any [data-lead-open]); until that script has
 * loaded it is a normal link to the contact page. Slides away on scroll down (see below). Hidden once the footer is in view: the footer
 * offers the same contacts, and nothing there may be covered. Smaller screens use StickyActionBar.
 */
export default function ContactDock() {
  const { pathname } = useLocation()
  const [atEnd, setAtEnd] = useState(false)
  const [reading, setReading] = useState(false)

  // Below very wide screens the bar sits over the page content, so it slides away while the
  // visitor reads downwards and returns on the first scroll up (or keyboard focus).
  useEffect(() => {
    setReading(false)
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (window.innerWidth >= 2000 || y < 80) setReading(false)
      else if (Math.abs(y - last) < 8) return
      else setReading(y > last)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  useEffect(() => {
    const check = () => {
      const top = document.querySelector('[data-site-footer]')?.getBoundingClientRect().top
      setAtEnd(top < window.innerHeight - 80)
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    const size = new ResizeObserver(check) // the page can arrive, or grow, after this runs
    size.observe(document.body)
    return () => { window.removeEventListener('scroll', check); size.disconnect() }
  }, [pathname])

  const item = 'flex h-12 items-center justify-center transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent'
  return (
    <div
      role="group"
      aria-label="Contact AGENTiX"
      data-tone="dark"
      className={cn(
        'agx-float fixed bottom-5 right-5 z-[55] hidden divide-x divide-white/15 overflow-hidden rounded-[12px] bg-ink text-white shadow-float ring-1 ring-white/15 transition-[opacity,visibility,transform] duration-200 motion-reduce:transition-none lg:flex',
        reading && 'translate-y-[calc(100%+1.5rem)] focus-within:translate-y-0',
        atEnd && 'invisible opacity-0',
      )}
    >
      <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" title="Message on WhatsApp" aria-label={`Message on WhatsApp (${contactInfo.whatsappDisplay})`} className={cn(item, 'w-12')}>
        <SiWhatsapp className="h-5 w-5" aria-hidden />
      </a>
      <a href="/contact" data-lead-open title="Get a call back" aria-label="Get a call back" className={cn(item, 'w-12')}>
        <PhoneIncoming className="h-5 w-5" aria-hidden />
      </a>
      <button type="button" data-assistant-toggle aria-haspopup="dialog" onClick={toggleAssistant} className={cn(item, 'gap-2 pl-3.5 pr-4 text-sm font-semibold')}>
        <MessageCircleQuestion className="h-5 w-5" aria-hidden /> Ask AI
      </button>
    </div>
  )
}
