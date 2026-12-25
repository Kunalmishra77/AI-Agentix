import { Link } from 'react-router-dom'
import { MessagesSquare, ArrowRight } from 'lucide-react'
import Section from '../common/Section'
import FaqAccordion from '../solution-detail/FaqAccordion'

// Premium FAQ — same visual language as the rest of the site (consistency was a
// hard requirement): sticky heading + help card on the left, numbered accordion right.
export default function AgentFaq({ agent }) {
  return (
    <Section tone="white" id="faq" className="scroll-mt-20">
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <span className="eyebrow mb-4">
            <span className="h-px w-6 bg-accent" aria-hidden />
            FAQ
          </span>
          <h2 className="text-h2 text-heading">Questions about the {agent.name}</h2>
          <div className="relative mt-7 overflow-hidden rounded-2xl bg-ink p-6">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent">
              <MessagesSquare className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-white">Still have questions?</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">Talk to an engineer about where the {agent.name} fits in your workflow.</p>
            <Link to="/contact" className="btn-primary mt-5">
              Talk to Us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <FaqAccordion items={agent.faq} />
      </div>
    </Section>
  )
}
