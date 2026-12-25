import { Check } from 'lucide-react'
import Section from '../common/Section'
import SectionHeading from '../common/SectionHeading'
import { RichText } from '../seo-pages/PageParts'

/**
 * Plain scope cards: what the system needs, what stays with a person, where it stops.
 * scope = { eyebrow, heading, items: [{ title, points: [] }], work? }
 * `work` is an optional line about related AGENTiX work, always with its real status.
 */
export default function SolutionScope({ scope, tone = 'alt' }) {
  if (!scope?.items?.length) return null
  return (
    <Section tone={tone} id="scope" className="scroll-mt-20">
      <SectionHeading eyebrow={scope.eyebrow} heading={scope.heading} max="max-w-2xl" />
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {scope.items.map((c) => (
          <div
            key={c.title}
            className="group flex h-full flex-col rounded-3xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-accent hover:shadow-[0_18px_40px_-16px_rgba(242,101,34,0.4)]"
          >
            <h3 className="text-lg font-bold text-heading">{c.title}</h3>
            <ul className="mt-5 space-y-3">
              {c.points.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-sm leading-relaxed text-body">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-accent transition-transform duration-300 group-hover:scale-110" aria-hidden />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {scope.work && (
        <p className="mt-8 max-w-3xl text-base leading-relaxed text-body"><RichText text={scope.work} /></p>
      )}
    </Section>
  )
}
