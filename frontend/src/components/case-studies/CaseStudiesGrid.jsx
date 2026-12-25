import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Section from '../common/Section'
import StatusBadge from './StatusBadge'
import { CASE_STUDY_GROUPS, STATUS_NOTES, conceptNote } from '../../data/caseStudies'

function Card({ s }) {
  return (
    <li>
      <Link to={s.path} className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-card">
        <span className="flex flex-wrap items-center gap-2">
          <StatusBadge status={s.status} />
          <span className="text-xs font-semibold text-body-soft">{s.industry}</span>
        </span>
        <h3 className="mt-4 text-lg font-bold leading-snug text-heading group-hover:text-accent">{s.name}</h3>
        <span className="mt-1 text-sm text-body-soft">{s.client}</span>
        <span className="mt-3 text-sm leading-relaxed text-body">{s.meta.description}</span>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-accent">
          {s.status === 'Prototype' ? 'See the prototype' : 'Read the case study'}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </span>
      </Link>
    </li>
  )
}

/** Client projects and AGENTiX's own products, in two separate groups of real links. */
export default function CaseStudiesGrid() {
  return (
    <>
      {CASE_STUDY_GROUPS.map((g, i) => (
        <Section key={g.id} id={g.id} tone={i % 2 ? 'white' : 'alt'} className="scroll-mt-20">
          <h2 className="text-h2 text-heading">{g.heading}</h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-body md:text-lg">{g.intro}</p>
          {i === 0 && (
            <ul className="mt-5 max-w-3xl space-y-2 text-sm text-body">
              {Object.entries(STATUS_NOTES).map(([status, note]) => <li key={status}>{note}</li>)}
            </ul>
          )}
          <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {g.items.map((s) => <Card key={s.slug} s={s} />)}
          </ul>

          <h3 className="mt-12 text-xl font-bold text-heading">{g.moreHeading}</h3>
          <ul className="mt-5 grid gap-4 md:grid-cols-2">
            {g.more.map((p) => (
              <li key={p.name} className="rounded-2xl border border-line bg-white p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-heading">{p.name}</span>
                  <StatusBadge status={p.status} />
                </div>
                <p className="mt-1 text-sm text-body-soft">{p.client}</p>
                <p className="mt-2 text-sm leading-relaxed text-body">{p.text}</p>
              </li>
            ))}
          </ul>
          {i === CASE_STUDY_GROUPS.length - 1 && (
            <p className="mt-10 max-w-3xl text-sm leading-relaxed text-body-soft">
              {conceptNote.text}{' '}
              <a href={conceptNote.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline underline-offset-2">{conceptNote.label}</a>.
            </p>
          )}
        </Section>
      ))}
    </>
  )
}
