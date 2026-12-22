import { Linkedin, MessageCircle } from 'lucide-react'
import { SiFacebook, SiInstagram, SiYoutube, SiReddit, SiQuora } from 'react-icons/si'
import { SOCIALS, whatsappLink } from '../../data/site'
import { cn } from '../../lib/cn'

// One row of social icons, built from SOCIALS (site.js) - the same list feeds the
// Organization schema sameAs. 44x44 touch targets; rel "me" marks them as our own profiles.
const ICONS = { Facebook: SiFacebook, Instagram: SiInstagram, LinkedIn: Linkedin, YouTube: SiYoutube, Reddit: SiReddit, Quora: SiQuora, WhatsApp: MessageCircle }

export default function SocialLinks({ withWhatsApp = false, className, itemClassName }) {
  const items = withWhatsApp ? [...SOCIALS, { name: 'WhatsApp', href: whatsappLink('') }] : SOCIALS
  return (
    <ul className={cn('flex flex-wrap gap-2', className)}>
      {items.map((s) => {
        const Icon = ICONS[s.name] || MessageCircle
        return (
          <li key={s.name}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer me"
              aria-label={`AGENTiX on ${s.name}`}
              title={`AGENTiX on ${s.name}`}
              className={cn('flex h-11 w-11 items-center justify-center rounded-lg border border-line text-body transition-colors hover:border-accent hover:bg-accent hover:text-white', itemClassName)}
            >
              <Icon className="h-4 w-4" aria-hidden />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
