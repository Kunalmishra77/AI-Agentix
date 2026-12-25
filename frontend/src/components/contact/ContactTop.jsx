import { hero, details, nextSteps } from '../../data/contact'
import { contactInfo } from '../../data/site'
import ContactQuickForm from './ContactQuickForm'

const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4'

/** The direct ways to reach us on the left, the short form on the right. */
export default function ContactTop() {
  const big = [
    { label: 'Call', value: details.phone, href: details.phoneHref },
    { label: 'WhatsApp', value: details.whatsappDisplay, href: details.whatsapp },
  ]
  const rest = [
    { label: 'Sales', value: details.email, href: `mailto:${details.email}` },
    { label: 'Support', value: details.supportEmail, href: `mailto:${details.supportEmail}` },
    { label: 'Hours', value: contactInfo.hours },
  ]
  return (
    <section data-tone="light" className="bg-surface-alt pb-12 pt-28 md:pb-20 md:pt-32 2xl:pb-28">
      <div className="container-x">
        <div className="grid gap-9 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          <div className="lg:col-span-6 xl:col-span-5">
            <h1 className="text-display text-heading">{hero.heading}</h1>
            <p className="mt-4 max-w-[46ch] text-copy text-body">{hero.body}</p>

            <dl className="mt-7 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:mt-9">
              {big.map((r) => (
                <div key={r.label}>
                  <dt className="text-base text-body">{r.label}</dt>
                  <dd>
                    <a href={r.href} {...(r.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className={`inline-flex min-h-[44px] items-center whitespace-nowrap rounded-sm font-display text-h3 tabular-nums text-heading underline decoration-accent/50 decoration-2 underline-offset-[6px] transition-colors hover:decoration-accent ${FOCUS}`}>
                      {r.value}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
            <dl className="mt-6 border-t border-line">
              {rest.map((r) => (
                <div key={r.label} className="grid grid-cols-[5.5rem_1fr] items-center gap-3 border-b border-line">
                  <dt className="text-base text-body">{r.label}</dt>
                  <dd className="min-w-0 text-copy text-heading">
                    {r.href
                      ? <a href={r.href} className={`flex min-h-[52px] items-center rounded-sm font-medium [overflow-wrap:anywhere] hover:underline hover:underline-offset-4 ${FOCUS}`}>{r.value}</a>
                      : <span className="block py-3.5">{r.value}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-6 xl:col-span-7">
            <ContactQuickForm />
            <h2 className="sr-only">What happens next</h2>
            <ol className="mt-6 grid gap-2.5 px-1 text-base text-body sm:grid-cols-3 sm:gap-6">
              {nextSteps.map((s, i) => (
                <li key={s} className="flex gap-2"><span className="font-medium tabular-nums text-heading" aria-hidden>{i + 1}.</span> {s}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
