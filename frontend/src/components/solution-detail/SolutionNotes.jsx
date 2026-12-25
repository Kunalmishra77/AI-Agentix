import Section from '../common/Section'
import { ScreenFrame } from '../scenes'
import { RichText } from '../seo-pages/PageParts'
import { sentence } from './parts'

/**
 * The honest part: what it needs, what stays with people, where it stops; then what it connects to and related work.
 * scope = { heading, items: [{ title, points }], work?, shot?: { name, alt, caption } }
 * scope.work is a line about related AGENTiX work, always with its real status.
 */
export default function SolutionNotes({ scope, integrations, tone = 'white' }) {
  if (!scope?.items?.length) return null
  const work = scope.work?.replace(/^Related work: /, '')
  return (
    <Section tone={tone} id="scope" className="scroll-mt-20">
      <h2 className="max-w-4xl text-h2">{scope.heading}</h2>
      <dl className="mt-8 grid gap-x-12 gap-y-6 md:mt-10 md:grid-cols-3">
        {scope.items.map((c) => (
          <div key={c.title}>
            <dt className="font-display text-h4 text-heading">{c.title}</dt>
            <dd className="mt-2 text-copy text-body">{sentence(c.points)}</dd>
          </div>
        ))}
      </dl>

      {integrations && (
        <div className="mt-10 border-t border-heading/10 pt-10 md:mt-16 md:pt-16">
          <h2 className="text-copy font-semibold tracking-normal text-heading [font-family:inherit]">{integrations.heading}</h2>
          <ul className="mt-3 max-w-[68rem] font-display text-h3 md:text-h2 text-heading">
            {integrations.tools.map((t, i) => <li key={t} className="inline">{t.replace(' / ', ' or ')}{i < integrations.tools.length - 1 && <span className="text-body-soft">, </span>}</li>)}
          </ul>
          <p className="mt-4 max-w-2xl text-caption text-body-soft">{integrations.body}</p>
        </div>
      )}

      {work && (
        <div className={`mt-12 grid items-center gap-x-14 gap-y-8 border-t border-heading/10 pt-10 md:mt-16 md:pt-16 ${scope.shot ? 'lg:grid-cols-12' : ''}`}>
          {scope.shot && <div className="lg:col-span-7"><ScreenFrame {...scope.shot} className="!mx-0" /></div>}
          <div className="lg:col-span-5">
            <h2 className="text-h3">Related work</h2>
            <p className={`mt-3 text-copy text-body ${scope.shot ? '' : 'max-w-3xl'}`}><RichText text={work} /></p>
          </div>
        </div>
      )}
    </Section>
  )
}
