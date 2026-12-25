import Section from '../common/Section'
import { Actions } from '../seo-pages/ProductParts'
import { whatsappLink } from '../../data/site'

/** Closing line of the company pages: one sentence and the same two buttons as everywhere else. */
export default function CompanyCta({ heading, body, tone = 'white', wa = whatsappLink(), id }) {
  return (
    <Section id={id} tone={tone} className="py-12 md:py-20 2xl:py-24">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
        <div className="lg:col-span-6">
          <h2 className="max-w-[20ch] text-h2 text-heading">{heading}</h2>
          <p className="mt-3 max-w-xl text-copy text-body">{body}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-6 lg:justify-end"><Actions wa={wa} /></div>
      </div>
    </Section>
  )
}
