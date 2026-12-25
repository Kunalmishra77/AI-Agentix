import Section from '../common/Section'
import { RichText } from '../seo-pages/PageParts'
import { splitFirst } from './parts'

/**
 * Short, self-contained answer near the top of a page: what it is, who it suits, what AGENTiX builds.
 * quickAnswer = { heading, text, more? }  (text / more accept [label](url) links)
 * The first sentence is set large, the rest small. layout: 'side' (heading left) or 'wide' (heading above).
 */
export default function QuickAnswer({ quickAnswer, tone = 'white', layout = 'side' }) {
  if (!quickAnswer) return null
  const [first, rest] = splitFirst(quickAnswer.text)
  const small = (
    <>
      {rest && <p className="text-copy text-body"><RichText text={rest} /></p>}
      {quickAnswer.more && <p className="mt-4 text-copy text-body"><RichText text={quickAnswer.more} /></p>}
    </>
  )
  return (
    <Section tone={tone} id="quick-answer" className="scroll-mt-20 !py-14 md:!py-20">
      {layout === 'wide' ? (
        <div className="grid gap-x-12 gap-y-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-h2">{quickAnswer.heading}</h2>
            <p className="mt-5 max-w-[36rem] text-lead font-medium text-heading 2xl:max-w-[44rem]"><RichText text={first} /></p>
          </div>
          <div className="lg:col-span-5 lg:pt-1.5">{small}</div>
        </div>
      ) : (
        <div className="grid gap-x-12 gap-y-5 lg:grid-cols-12">
          <h2 className="text-h2 lg:col-span-5">{quickAnswer.heading}</h2>
          <div className="lg:col-span-7 lg:pt-1">
            <p className="mb-4 text-lead font-medium text-heading"><RichText text={first} /></p>
            {small}
          </div>
        </div>
      )}
    </Section>
  )
}
