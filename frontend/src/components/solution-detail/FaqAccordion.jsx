import { Plus } from 'lucide-react'

// Native <details> accordion: every answer is in the initial HTML, collapsed by the browser.
export default function FaqAccordion({ items }) {
  return (
    <div className="space-y-3">
      {items.map((f, i) => (
        <details key={f.q} open={i === 0} className="group rounded-2xl border border-line bg-white transition-colors hover:border-accent/40 open:border-accent/40 open:shadow-card">
          <summary className="flex cursor-pointer list-none items-center gap-4 rounded-2xl p-5 text-left [&::-webkit-details-marker]:hidden">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-xs font-bold text-accent transition-colors group-open:bg-accent group-open:text-white" aria-hidden>
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="flex-1 text-base font-semibold text-heading">{f.q}</h3>
            <Plus className="h-5 w-5 shrink-0 text-accent transition-transform duration-300 group-open:rotate-45" aria-hidden />
          </summary>
          <p className="px-5 pb-5 pl-16 text-sm leading-relaxed text-body">{f.a}</p>
        </details>
      ))}
    </div>
  )
}
