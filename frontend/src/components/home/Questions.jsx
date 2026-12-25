import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import Section from '../common/Section'
import { about, details, faqs } from '../../data/home'

function Row({ q, children }) {
  return (
    <details className="group border-b border-line">
      <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-6 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent [&::-webkit-details-marker]:hidden">
        <h3 className="text-h4">{q}</h3>
        <Plus className="h-5 w-5 shrink-0 text-body-soft transition-transform duration-200 group-open:rotate-45" aria-hidden />
      </summary>
      <div className="max-w-[68ch] pb-6 text-copy">{children}</div>
    </details>
  )
}

/** (f) The short definition of AGENTiX beside the FAQ. Native details: every answer is in the HTML. */
export default function Questions() {
  const { process, change } = details
  return (
    <Section className="py-12 md:py-24">
      <div className="grid gap-x-16 gap-y-8 lg:grid-cols-12 lg:gap-x-20">
        <div className="lg:col-span-5">
          <h2 className="text-h2">{about.heading}</h2>
          <p className="mt-5 text-lead text-heading">{about.definition}</p>
          <ul className="mt-3 flex flex-wrap gap-x-6">
            {about.links.map((l) => (
              <li key={l.to}><Link to={l.to} className="inline-block rounded py-3 text-base font-medium text-heading underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">{l.label}</Link></li>
            ))}
          </ul>
        </div>
        <div className="border-t border-line lg:col-span-7">
          {faqs.map((f) => <Row key={f.q} q={f.q}><p>{f.a}</p></Row>)}
          <Row q={process.q}>
            <p>{process.intro}</p>
            <ol className="mt-4 space-y-3">
              {process.steps.map(([t, x]) => <li key={t}><strong className="font-semibold text-heading">{t}.</strong> {x}</li>)}
            </ol>
          </Row>
          <Row q={change.q}>
            <p>{change.intro}</p>
            <table className="mt-4 w-full text-left text-base">
              <thead>
                <tr className="border-b border-line align-bottom text-caption text-body">
                  <td className="w-[24%] py-2 pr-3"><span className="sr-only">Topic</span></td>
                  {change.cols.map((c) => <th key={c} scope="col" className="py-2 pr-3 font-semibold text-heading">{c}</th>)}
                </tr>
              </thead>
              <tbody>
                {change.rows.map(([k, a, b]) => (
                  <tr key={k} className="border-b border-line align-top last:border-0">
                    <th scope="row" className="py-3 pr-3 font-medium text-heading">{k}</th>
                    <td className="py-3 pr-3">{a}</td>
                    <td className="py-3 text-heading">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Row>
        </div>
      </div>
    </Section>
  )
}
