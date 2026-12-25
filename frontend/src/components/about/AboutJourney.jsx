import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Section from '../common/Section'
import SectionHeading from '../common/SectionHeading'
import Reveal from '../common/Reveal'
import { journey } from '../../data/about'

export default function AboutJourney() {
  return (
    <Section tone="dark" id="journey" className="scroll-mt-20">
      <SectionHeading eyebrow={journey.eyebrow} heading={journey.heading} tone="dark" max="max-w-2xl" />

      <ol className="mt-12 grid gap-5 md:grid-cols-3">
        {journey.milestones.map((m, i) => (
          <li key={m.date}>
            <Reveal delay={i * 0.08} className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-7">
              <span className="inline-block rounded-pill bg-accent/15 px-3.5 py-1.5 text-sm font-bold text-accent">{m.date}</span>
              <h3 className="mt-4 text-xl font-bold text-white">{m.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted md:text-base">{m.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>

      <Link to={journey.cta.to} className="btn-primary mt-10">
        {journey.cta.label} <ArrowRight className="h-4 w-4" aria-hidden />
      </Link>
    </Section>
  )
}
