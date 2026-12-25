import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Section from '../common/Section'
import FaqAccordion from '../solution-detail/FaqAccordion'
import { ScreenFrame } from '../scenes'
import { mission, beliefs, today, different, glance } from '../../data/about'

const PAD = 'scroll-mt-20 py-12 md:py-20 2xl:py-28'
const LINK = 'rounded-sm font-medium text-heading underline decoration-accent/50 underline-offset-4 hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'

/** Who we are, in the size it deserves. */
export function Mission() {
  return (
    <Section id="mission" className={PAD}>
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <h2 className="text-h2">{mission.heading}</h2>
          <p className="mt-5 text-lead text-body">{mission.lead}</p>
        </div>
        <div className="space-y-4 border-t border-line pt-6 text-copy text-body lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-1.5">
          {mission.bodies.map((b) => <p key={b}>{b}</p>)}
        </div>
      </div>
    </Section>
  )
}

/** Three statements, set large. The only dark band of the page. */
export function Beliefs() {
  return (
    <Section id="values" tone="night" className={PAD}>
      <h2 className="text-copy font-medium text-ink-muted [font-family:inherit]">{beliefs.heading}</h2>
      <ul className="mt-3 md:mt-5">
        {beliefs.items.map((b) => (
          <li key={b.title} className="grid gap-3 border-b border-white/10 py-7 last:border-0 last:pb-0 md:py-10 lg:grid-cols-12 lg:items-baseline lg:gap-12">
            <h3 className="text-h2 text-white lg:col-span-7">{b.title}</h3>
            <p className="text-copy text-ink-muted lg:col-span-5">{b.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

/** Where the work is: two honest counts and two real screens. */
export function Today() {
  const [wide, phone] = today.shots
  return (
    <Section id="journey" className={PAD}>
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-5">
          <h2 className="text-h2">{today.heading}</h2>
          <dl className="mt-6 divide-y divide-line border-y border-line">
            {today.figures.map((f) => (
              <div key={f.label} className="py-5">
                <dt className="flex items-baseline gap-3 text-h4 text-heading"><span className="text-display font-display tabular-nums">{f.value}</span> {f.label}</dt>
                <dd className="mt-1.5 text-base text-body">{f.text}</dd>
              </div>
            ))}
          </dl>
          <Link to={today.cta.to} className="btn-outline mt-7">{today.cta.label} <ArrowRight className="h-4 w-4" aria-hidden /></Link>
        </div>
        <div className="grid grid-cols-[2.1fr_1fr] items-end gap-4 sm:gap-6 lg:col-span-7">
          {[wide, phone].map((s) => (
            <Link key={s.name} to={s.to} className="block rounded-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4">
              <ScreenFrame name={s.name} alt={s.alt} caption={s.caption} />
            </Link>
          ))}
        </div>
      </div>
    </Section>
  )
}

/** The details, folded: open what matters to you. */
export function Checks() {
  return (
    <Section id="different" tone="alt" className={PAD}>
      <div className="grid gap-3 lg:grid-cols-12 lg:items-end lg:gap-12">
        <h2 className="text-h2 lg:col-span-7">{different.heading}</h2>
        <p className="text-copy text-body lg:col-span-5">{different.body}</p>
      </div>
      <div className="mt-7 grid lg:mt-10 lg:grid-cols-2 lg:gap-x-12">
        {[0, 4].map((n) => (
          <div key={n} className={n ? 'max-lg:-mt-px' : undefined}>
            <FaqAccordion items={different.items.slice(n, n + 4).map((d) => ({ q: d.title, a: d.text }))} />
          </div>
        ))}
      </div>
    </Section>
  )
}

/** The plain facts. */
export function Glance() {
  return (
    <Section className={PAD}>
      <div className="grid gap-7 lg:grid-cols-12 lg:gap-12">
        <h2 className="text-h2 lg:col-span-4">{glance.heading}</h2>
        <dl className="border-t border-line lg:col-span-8">
          {glance.facts.map((f) => (
            <div key={f.k} className="grid gap-0.5 border-b border-line py-3.5 sm:grid-cols-[9rem_1fr] sm:gap-6">
              <dt className="text-base text-body">{f.k}</dt>
              <dd className="text-copy text-heading">
                {f.links ? f.links.map((l, i) => (
                  <span key={l.to}>{i > 0 && (i === f.links.length - 1 ? ' and ' : ', ')}<Link to={l.to} className={LINK}>{l.label}</Link></span>
                )) : f.v}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      {glance.notRelated && <p className="mt-6 text-base text-body">{glance.notRelated}</p>}
    </Section>
  )
}
