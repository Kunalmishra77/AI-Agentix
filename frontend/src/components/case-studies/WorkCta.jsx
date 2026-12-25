import Section from '../common/Section'
import { Actions } from '../seo-pages/ProductParts'
import { closingCta } from '../../data/caseStudies'
import { whatsappLink } from '../../data/site'

/** Closing line of the work pages. */
export default function WorkCta({ wa = whatsappLink('Hi AGENTiX, I saw your case studies and want to discuss a similar project.'), tone = 'white' }) {
  return (
    <Section tone={tone}>
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
        <div className="lg:col-span-7">
          <h2 className="max-w-[18ch] text-h2 text-heading">{closingCta.heading}</h2>
          <p className="mt-3 max-w-xl text-copy text-body">{closingCta.body}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end"><Actions wa={wa} /></div>
      </div>
    </Section>
  )
}
