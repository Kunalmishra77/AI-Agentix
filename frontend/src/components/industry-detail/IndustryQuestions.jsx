import Section from '../common/Section'
import { RichText } from '../seo-pages/PageParts'
import FaqAccordion from '../solution-detail/FaqAccordion'
import { Fold, sentence } from '../solution-detail/parts'

const Pairs = ({ rows }) => (
  <dl className="grid gap-3">{rows.map(([t, d]) => <div key={t}><dt className="font-semibold text-heading">{t}</dt>{d && <dd>{d}</dd>}</div>)}</dl>
)

/** Two columns of closed rows: the longer detail on the left, the FAQ on the right. Everything stays in the HTML. */
export default function IndustryQuestions({ data, tone = 'white' }) {
  const { story, challenges, segments, process, integrations, faq } = data
  const only = challenges && !story && !segments && !process && !integrations // a single topic is simply shown
  const more = story || challenges || segments || process || integrations
  return (
    <Section tone={tone}>
      <div className="grid gap-x-16 gap-y-14 lg:grid-cols-2">
        {only && (
          <div id="how-we-help" className="scroll-mt-24">
            <h2 className="mb-6 text-h2">{challenges.heading}</h2>
            <div className="max-w-[60ch] text-copy text-body"><Pairs rows={challenges.items.map((c) => [c.title, c.desc])} /></div>
          </div>
        )}
        {more && !only && (
          <div id="how-we-help" className="scroll-mt-24">
            <h2 className="mb-6 text-h2">{story ? story.heading : 'How it works, in more detail'}</h2>
            <div className="border-t border-line">
              {challenges && <Fold title={challenges.heading}><Pairs rows={challenges.items.map((c) => [c.title, c.desc])} /></Fold>}
              {story?.blocks.map((b) => (
                <Fold key={b.h3} title={b.h3}>
                  {b.text && <p><RichText text={b.text} /></p>}
                  {b.bullets && <ul className="grid list-disc gap-3 pl-5 marker:text-body-soft">{b.bullets.map((x) => <li key={x}><RichText text={x} /></li>)}</ul>}
                </Fold>
              ))}
              {process && <Fold title={process.heading}><Pairs rows={process.steps.map((x, i) => [`${i + 1}. ${x.title}`, x.text])} /></Fold>}
              {segments && <Fold title={segments.heading}><Pairs rows={segments.items.map((x) => [x.name, x.desc])} /></Fold>}
              {integrations && <Fold title={integrations.heading}><p className="font-semibold text-heading">{sentence(integrations.tools)}</p><p className="mt-3">{integrations.body}</p></Fold>}
            </div>
          </div>
        )}
        <div id="faq" className={more ? 'scroll-mt-24' : 'scroll-mt-24 lg:col-span-2'}>
          <h2 className="mb-6 text-h2">{faq.heading}</h2>
          <FaqAccordion items={faq.items} />
          {faq.readNext && <p className="mt-8 border-t border-line pt-6 text-copy text-body"><RichText text={faq.readNext} /></p>}
        </div>
      </div>
    </Section>
  )
}
