import { Fold } from './parts'

// Native <details> rows on hairlines: every answer is in the initial HTML, collapsed by the browser.
export default function FaqAccordion({ items }) {
  return (
    <div className="border-t border-line">
      {items.map((f) => <Fold key={f.q} title={f.q}><p>{f.a}</p></Fold>)}
    </div>
  )
}
