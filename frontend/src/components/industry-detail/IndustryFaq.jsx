import { Link } from 'react-router-dom'
import { MessagesSquare, ArrowRight } from 'lucide-react'
import Section from '../common/Section'
import FaqAccordion from '../solution-detail/FaqAccordion'

export default function IndustryFaq({ faq, tone = 'alt' }) {
  return (
    <Section tone={tone} id="faq" className="scroll-mt-20">
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        {/* left: heading + help card */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <span className="eyebrow mb-4">
            <span className="h-px w-6 bg-accent" aria-hidden />
            FAQ
          </span>
          <h2 className="text-h2 max-w-sm text-heading">{faq.heading}</h2>
          <div className="mt-8 overflow-hidden rounded-2xl bg-gradient-to-br from-accent to-accent-hover p-6 text-white">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
              <MessagesSquare className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-lg font-bold">Still have questions?</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-white/90">Tell our team how you work today and we will say what is worth automating first.</p>
            <Link to="/contact" className="btn mt-5 bg-white text-accent hover:bg-white/90">
              Talk to Us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <FaqAccordion items={faq.items} />
      </div>
    </Section>
  )
}
