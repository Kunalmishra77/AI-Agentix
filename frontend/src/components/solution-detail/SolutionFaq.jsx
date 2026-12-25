import { Link } from 'react-router-dom'
import { MessagesSquare, ArrowRight } from 'lucide-react'
import Section from '../common/Section'
import FaqAccordion from './FaqAccordion'

export default function SolutionFaq({ faq }) {
  return (
    <Section tone="white" id="faq" className="scroll-mt-20">
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        {/* left: heading + help card */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <span className="eyebrow mb-4">
            <span className="h-px w-6 bg-accent" aria-hidden />
            FAQ
          </span>
          <h2 className="text-h2 text-heading">{faq.heading}</h2>
          <div className="mt-7 overflow-hidden rounded-2xl bg-ink p-6">
            <div className="pointer-events-none absolute" aria-hidden />
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent">
              <MessagesSquare className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-white">Still have questions?</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">Tell our team how you work today and we will say what is worth automating first.</p>
            <Link to="/contact" className="btn-primary mt-5">
              Talk to Us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <FaqAccordion items={faq.items} />
      </div>
    </Section>
  )
}
