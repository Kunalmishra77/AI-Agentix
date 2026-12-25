import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Section from '../common/Section'
import Reveal from '../common/Reveal'
import { caseStudies } from '../../data/home'

// Static grid: every project and its link is in the HTML (no slideshow, no result figures).
export default function CaseStudies() {
  return (
    <Section tone="dark">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <Reveal>
          <span className="mb-5 block h-1 w-10 rounded-full bg-accent" aria-hidden />
          <h2 className="text-h2 max-w-2xl text-white">{caseStudies.eyebrow}</h2>
          <p className="mt-3 max-w-2xl text-lg font-semibold text-white/75 md:text-xl">{caseStudies.heading}</p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted md:text-base">{caseStudies.sub}</p>
        </Reveal>
        <Link to="/case-studies" className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-white hover:text-accent">
          View all case studies
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
      </div>

      <ul className="mt-12 grid gap-5 md:grid-cols-2">
        {caseStudies.items.map((c, i) => (
          <li key={c.slug}>
            <Reveal delay={(i % 2) * 0.08} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-accent/50 md:p-8">
                <p className="flex flex-wrap items-center gap-3 text-sm text-ink-muted">
                  <span className="rounded-pill bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">{c.status}</span>
                  {c.client}
                </p>
                <h3 className="mt-4 text-xl font-bold text-white md:text-2xl">{c.name}</h3>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted"><span className="font-semibold text-white/90">Problem: </span>{c.problem}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted"><span className="font-semibold text-white/90">What we built: </span>{c.built}</p>
                <Link to={`/case-studies/${c.slug}`} className="group mt-auto inline-flex w-fit items-center gap-1.5 pt-6 text-sm font-semibold text-white hover:text-accent">
                  Read about the {c.name}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </Link>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
