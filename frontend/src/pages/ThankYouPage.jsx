import { Link, useSearchParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Check } from 'lucide-react'
import { SiWhatsapp } from 'react-icons/si'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import { StepLine } from '../components/solution-detail/parts'
import { details } from '../data/contact'
import { leadership } from '../data/leadership'
import useMounted from '../lib/useMounted'

// Copy per form. Visitors land here only after the server confirmed the lead was saved.
const COPY = {
  lead: {
    title: 'Thank you, we have received your request.',
    body: 'Our team will contact you during office hours (Monday to Saturday, 10 AM to 7 PM). For a quicker reply, message us on WhatsApp.',
  },
  newsletter: { title: 'You are subscribed.', body: 'You will receive occasional AI automation updates by email. You can unsubscribe at any time.' },
}
const STEPS = [
  { title: 'We read it', text: 'Your request is reviewed during office hours.' },
  { title: 'We talk', text: 'A consultant contacts you to understand your workflow.' },
  { title: 'You get a plan', text: 'A clear automation plan, with no commitment required.' },
]
const MORE = [['See our work', '/case-studies'], ['Look at the software', '/software'], ['Meet the founders', '/about']]

export default function ThankYouPage() {
  const [search] = useSearchParams()
  // The prerendered page knows no query string: read it after hydration, so both renders match.
  const mounted = useMounted()
  const params = mounted ? search : new URLSearchParams()
  const type = params.get('type') === 'newsletter' ? 'newsletter' : 'lead'
  const copy = COPY[type]
  const rawName = (params.get('n') || '').slice(0, 30)
  const name = /^[\p{L}\p{M}.'-]+$/u.test(rawName) ? rawName : ''

  return (
    <>
      <Helmet>
        <title>Thank You — AGENTiX</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <SiteNav tone="light" />
      <main id="main" tabIndex={-1} data-tone="light" className="bg-surface outline-none">
        <div className="container-x grid gap-10 pb-14 pt-28 md:pb-20 md:pt-36 lg:grid-cols-12 lg:gap-12 2xl:pb-28 2xl:pt-44">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-3 text-copy font-medium text-heading">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-heading text-white"><Check className="h-4 w-4" strokeWidth={3} aria-hidden /></span>
              {name ? `Received, ${name}` : 'Received'}
            </p>
            <h1 className="mt-5 text-display text-heading">{copy.title}</h1>
            <p className="mt-5 max-w-[52ch] text-lead text-body">{copy.body}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={details.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-primary"><SiWhatsapp className="h-4 w-4" aria-hidden /> Message on WhatsApp</a>
              <Link to="/" className="btn-outline">Back to home</Link>
            </div>
          </div>

          <aside className="lg:col-span-5 lg:pl-6">
            <ul className="grid grid-cols-3 gap-3">
              {leadership.members.map((m) => (
                <li key={m.name}><img src={m.image} alt={`${m.name}, ${m.role}`} width="480" height="480" decoding="async" className="aspect-[4/5] w-full rounded-card object-cover" /></li>
              ))}
            </ul>
            <p className="mt-3 text-base text-body">Anant, Vimlendra and Vitalsai, the founders of AGENTiX.</p>
          </aside>

          {type !== 'newsletter' && (
            <section className="border-t border-line pt-9 lg:col-span-12 lg:pt-12">
              <h2 className="mb-6 text-h3">What happens next</h2>
              <StepLine steps={STEPS} />
            </section>
          )}

          <nav aria-label="While you wait" className="flex flex-wrap items-center gap-x-8 gap-y-1 border-t border-line pt-6 lg:col-span-12">
            <span className="w-full text-copy text-body sm:w-auto">While you wait:</span>
            {MORE.map(([label, to]) => (
              <Link key={to} to={to} className="inline-flex min-h-[44px] items-center rounded text-copy font-medium text-heading underline decoration-accent/50 underline-offset-4 hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">{label}</Link>
            ))}
          </nav>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
