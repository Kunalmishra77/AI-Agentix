import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { LinkCards } from '../seo-pages/PageParts'
import Section from '../common/Section'
import { ourSoftware, office, faqs } from '../../data/home'

export function OurSoftware() {
  return <LinkCards id="software" tone="white" heading={ourSoftware.heading} intro={ourSoftware.intro} items={ourSoftware.items} />
}

export function OfficeAndFaqs() {
  return (
    <>
      <Section tone="alt" id="office">
        <div className="max-w-3xl">
          <h2 className="text-h2 text-heading">{office.heading}</h2>
          <p className="mt-4 text-base leading-relaxed text-body md:text-lg">{office.body}</p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {office.links.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="btn-outline">{l.label} <ArrowRight className="h-4 w-4" aria-hidden /></Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <Section tone="white" id="faq">
        <div className="max-w-3xl">
          <h2 className="text-h2 text-heading">Frequently asked questions</h2>
          <dl className="mt-8 space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="rounded-2xl border border-line bg-white p-5">
                <dt><h3 className="text-base font-semibold text-heading">{f.q}</h3></dt>
                <dd className="mt-2 text-sm leading-relaxed text-body md:text-base">
                  {f.a.includes('https://') ? (<>{f.a.split('https://')[0]}<a href={`https://${f.a.split('https://')[1]}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline">https://{f.a.split('https://')[1]}</a></>) : f.a}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>
    </>
  )
}
