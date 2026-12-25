import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import Section from '../common/Section'
import { glance } from '../../data/about'

// Plain fact block: who AGENTiX is, in text that people and search engines can quote.
export default function AboutGlance() {
  return (
    <Section tone="white" id="at-a-glance" className="scroll-mt-20">
      <h2 className="text-h2 text-heading">{glance.heading}</h2>
      <dl className="mt-8 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
        {glance.facts.map((f) => (
          <div key={f.k} className="grid gap-1 px-5 py-4 sm:grid-cols-[200px_1fr] sm:gap-6 md:px-7">
            <dt className="text-sm font-bold text-heading">{f.k}</dt>
            <dd className="text-sm leading-relaxed text-body md:text-base">
              {f.links ? f.links.map((l, i) => (
                <Fragment key={l.to}>
                  {i > 0 && (i === f.links.length - 1 ? ' and ' : ', ')}
                  <Link to={l.to} className="font-semibold text-accent underline underline-offset-2">{l.label}</Link>
                </Fragment>
              )) : f.v}
            </dd>
          </div>
        ))}
      </dl>
      {glance.notRelated && <p className="mt-5 text-sm leading-relaxed text-body">{glance.notRelated}</p>}
    </Section>
  )
}
