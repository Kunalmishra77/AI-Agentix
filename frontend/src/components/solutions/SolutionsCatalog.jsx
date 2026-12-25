import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import Section from '../common/Section'
import { StepLine, sentence } from '../solution-detail/parts'
import { items, demo } from '../../data/solutions'
import { cn } from '../../lib/cn'

/** The ten things we build by name (closed rows), then the steps inside a workflow. */
export default function SolutionsCatalog() {
  const [active, setActive] = useState(0)
  const flow = demo.flows[active]
  return (
    <Section tone="white" id="catalog" className="scroll-mt-20">
      <h2 className="text-h2">What we build, by name</h2>
      <div className="mt-6 grid gap-x-12 border-t border-line md:mt-8 lg:grid-cols-2">
        {[items.slice(0, 5), items.slice(5)].map((col, k) => (
          <div key={k}>
            {col.map((s) => (
              <details key={s.name} className="group border-b border-line">
                <summary className="flex min-h-[64px] cursor-pointer list-none items-center gap-4 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent [&::-webkit-details-marker]:hidden">
                  <span className="flex-1"><h3 className="inline text-h4">{s.name}</h3><span className="block text-caption text-body sm:ml-3 sm:inline">{s.tagline}</span></span>
                  <Plus className="h-5 w-5 shrink-0 text-body transition-transform duration-200 group-open:rotate-45" aria-hidden />
                </summary>
                <div className="pb-6 pr-9">
                  <p className="text-copy text-body">{s.desc}</p>
                  <p className="mt-2 text-caption text-body-soft">{sentence(s.features)}</p>
                  <Link to={s.to} className="mt-2 inline-flex min-h-[44px] items-center font-semibold text-accent underline underline-offset-4">More about {/^(AI|HR)/.test(s.name) ? s.name : s.name[0].toLowerCase() + s.name.slice(1)}</Link>
                </div>
              </details>
            ))}
          </div>
        ))}
      </div>

      <div id="demo" className="mt-20 scroll-mt-24 md:mt-28">
        <h2 className="text-h2">{demo.heading}</h2>
        <div className="mt-6 flex flex-wrap gap-x-7 gap-y-1 border-b border-line" role="group" aria-label="Workflow">
          {demo.flows.map((f, i) => (
            <button key={f.key} type="button" aria-pressed={i === active} onClick={() => setActive(i)}
              className={cn('-mb-px min-h-[48px] border-b-2 text-copy font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent', i === active ? 'border-accent text-heading' : 'border-transparent text-body hover:text-heading')}>
              {f.name}
            </button>
          ))}
        </div>
        <p className="mb-7 mt-6 text-lead text-body">{flow.summary}</p>
        <StepLine steps={flow.steps.map((title) => ({ title }))} />
      </div>
    </Section>
  )
}
