import { Link } from 'react-router-dom'
import Section from '../common/Section'
import FaqAccordion from './FaqAccordion'

export default function SolutionFaq({ faq, tone = 'white' }) {
  return (
    <Section tone={tone} id="faq" className="scroll-mt-20">
      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="text-h2">{faq.heading}</h2>
          <p className="mt-4 text-copy text-body">Something else? <Link to="/contact" className="font-semibold text-accent underline underline-offset-4">Ask our team</Link>.</p>
        </div>
        <div className="lg:col-span-7"><FaqAccordion items={faq.items} /></div>
      </div>
    </Section>
  )
}
