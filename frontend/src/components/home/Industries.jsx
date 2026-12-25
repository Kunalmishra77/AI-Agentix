import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Section from '../common/Section'
import { RecordScene } from '../scenes'
import { industries } from '../../data/home'
import { tabKeyHandler } from '../../lib/tabKeys'
import { cn } from '../../lib/cn'

const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'

/** (d) Choose a business, the same screen refills with its records. Every panel and link is in the HTML. */
export default function Industries() {
  const [on, setOn] = useState(0)
  const { items, all } = industries
  const onKeyDown = tabKeyHandler(items.length, on, setOn, 'ind')
  const pick = (i) => (e) => {
    setOn(i)
    const row = e.currentTarget.parentElement
    if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: e.currentTarget.offsetLeft - 20, behavior: 'smooth' })
  }
  return (
    <Section className="overflow-hidden py-12 md:py-24">
      <div className="grid gap-x-16 lg:grid-cols-12 lg:gap-x-20">
        <div className="min-w-0 lg:col-span-5">
          <h2 className="text-h2">{industries.heading}</h2>
          <div
            role="tablist" aria-label="Industries" onKeyDown={onKeyDown}
            className="no-scrollbar relative -mx-5 mt-5 flex gap-6 overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:mt-8 lg:block lg:px-0"
          >
            {items.map((it, i) => (
              <button
                key={it.to} type="button" role="tab" id={`ind-tab-${i}`} aria-controls={`ind-panel-${i}`} aria-selected={on === i} tabIndex={on === i ? 0 : -1}
                onClick={pick(i)}
                className={cn(
                  'shrink-0 whitespace-nowrap border-b-2 py-3 text-left font-display text-h4 transition-colors lg:block lg:w-full lg:border-b lg:border-line lg:py-3 lg:text-h3', FOCUS,
                  on === i ? 'border-accent text-heading lg:!border-accent' : 'border-transparent text-body-soft hover:text-heading',
                )}
              >
                {it.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 min-w-0 lg:col-span-7 lg:mt-0">
          {items.map((it, i) => (
            <div key={it.to} role="tabpanel" id={`ind-panel-${i}`} aria-labelledby={`ind-tab-${i}`} hidden={on !== i}>
              {on === i && <RecordScene tone="light" {...it.scene} />}
              <p className="mt-6 text-lead text-heading">{it.desc}</p>
              <Link to={it.to} className={cn('mt-2 inline-flex items-center gap-2 rounded py-2 text-base font-semibold text-heading underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-accent', FOCUS)}>
                {it.link} <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          ))}
          <Link to={all.to} className={cn('inline-block rounded py-2 text-base text-body underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-accent', FOCUS)}>{all.label}</Link>
        </div>
      </div>
    </Section>
  )
}
