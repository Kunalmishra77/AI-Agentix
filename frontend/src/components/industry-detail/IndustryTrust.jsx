import Section from '../common/Section'
import { ScreenFrame } from '../scenes'
import { RichText } from '../seo-pages/PageParts'
import { sentence } from '../solution-detail/parts'

/** Data handling, needs and limits as plain ruled text, then one real project if there is one. */
export default function IndustryTrust({ compliance, scope, tone = 'alt' }) {
  const block = (heading, rows, key) => (
    <div key={key} className="grid gap-x-12 gap-y-6 border-t border-heading/15 pt-8 first:border-0 first:pt-0 md:pt-10 lg:grid-cols-12">
      <h2 className="text-h2 lg:col-span-5">{heading}</h2>
      <dl className="lg:col-span-7">
        {rows.map(([t, d]) => (
          <div key={t} className="grid gap-x-6 gap-y-1 border-b border-heading/10 py-4 first:pt-0 last:border-0 last:pb-0 sm:grid-cols-[11rem_minmax(0,1fr)] lg:first:pt-1.5">
            <dt className="text-copy font-semibold text-heading">{t}</dt>
            <dd className="text-copy text-body">{d}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
  const work = scope.work?.replace(/^Related work: /, '')
  return (
    <Section tone={tone} id="scope" className="scroll-mt-20" containerClassName="grid gap-12 md:gap-16">
      {compliance && block(compliance.heading, compliance.items.map((c) => [c.title, c.desc]), 'c')}
      {block(scope.heading, scope.items.map((c) => [c.title, sentence(c.points)]), 's')}
      {work && (
        <div className="grid items-end gap-x-12 gap-y-8 border-t border-heading/15 pt-8 md:pt-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-h2">Related work</h2>
            <p className="mt-4 text-copy text-body"><RichText text={work} /></p>
          </div>
          {scope.shot && <div className="lg:col-span-7"><ScreenFrame {...scope.shot} className="!mr-0" /></div>}
        </div>
      )}
    </Section>
  )
}
