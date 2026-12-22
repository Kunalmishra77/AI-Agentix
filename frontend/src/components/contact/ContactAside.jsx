import { Phone, Mail, MapPin, Check, MessageCircle, Clock, LifeBuoy } from 'lucide-react'
import { details, nextSteps } from '../../data/contact'
import { contactInfo } from '../../data/site'

export default function ContactAside() {
  const rows = [
    { icon: Phone, label: 'Call', value: details.phone, href: details.phoneHref },
    { icon: MessageCircle, label: 'WhatsApp', value: details.whatsappDisplay, href: details.whatsapp },
    { icon: Mail, label: 'Sales email', value: details.email, href: `mailto:${details.email}` },
    { icon: LifeBuoy, label: 'Support email', value: details.supportEmail, href: `mailto:${details.supportEmail}` },
    { icon: MapPin, label: 'Office', value: details.office, href: contactInfo.mapUrl },
    { icon: Clock, label: 'Hours', value: contactInfo.hours, href: null },
  ]
  return (
    <div className="space-y-6">
      {/* reach us directly */}
      <div className="rounded-3xl border border-line bg-surface-alt/50 p-6 md:p-7">
        <h2 className="text-lg font-bold text-heading">Reach Us Directly</h2>
        <div className="mt-5 space-y-4">
          {rows.map((r) => {
            const Inner = (
              <>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                  <r.icon className="h-5 w-5" strokeWidth={1.9} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-body-soft">{r.label}</span>
                  <span className="block [overflow-wrap:anywhere] text-sm font-semibold text-heading">{r.value}</span>
                </span>
              </>
            )
            return r.href ? (
              <a key={r.label} href={r.href} target={r.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="group flex items-center gap-3.5">
                {Inner}
              </a>
            ) : (
              <div key={r.label} className="group flex items-center gap-3.5">{Inner}</div>
            )
          })}
        </div>
      </div>

      {/* what happens next */}
      <div className="rounded-3xl bg-ink p-6 text-white md:p-7">
        <h2 className="text-lg font-bold text-white">What Happens Next?</h2>
        <ol className="mt-5 space-y-4">
          {nextSteps.map((s, i) => (
            <li key={s} className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-white">{i + 1}</span>
              <span className="text-sm leading-relaxed text-ink-muted">{s}</span>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4 text-xs font-semibold text-accent">
          <Check className="h-4 w-4" /> No commitment required
        </div>
      </div>
    </div>
  )
}
