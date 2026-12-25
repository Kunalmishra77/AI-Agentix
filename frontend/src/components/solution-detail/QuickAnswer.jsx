import Section from '../common/Section'
import { RichText } from '../seo-pages/PageParts'

/**
 * Short, self-contained answer near the top of a page: what it is, who it suits,
 * what AGENTiX builds. No motion wrapper, so it is readable in the prerendered HTML.
 * quickAnswer = { heading, text, more? }  (text / more accept [label](url) links)
 */
export default function QuickAnswer({ quickAnswer, tone = 'white' }) {
  if (!quickAnswer) return null
  return (
    <Section tone={tone} id="quick-answer" className="scroll-mt-20 !py-12 md:!py-16">
      <div className="max-w-3xl border-l-4 border-accent pl-6 md:pl-8">
        <h2 className="text-2xl font-bold text-heading md:text-3xl">{quickAnswer.heading}</h2>
        <p className="mt-4 text-base leading-relaxed text-body md:text-lg"><RichText text={quickAnswer.text} /></p>
        {quickAnswer.more && <p className="mt-4 text-base leading-relaxed text-body"><RichText text={quickAnswer.more} /></p>}
      </div>
    </Section>
  )
}
