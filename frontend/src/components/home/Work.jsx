import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Section from '../common/Section'
import { ScreenFrame } from '../scenes'
import { work } from '../../data/home'
import { cn } from '../../lib/cn'

const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4'

function Status({ children }) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap text-caption text-body">
      <span className={cn('h-2 w-2 rounded-full', children === 'Live' ? 'bg-whatsapp' : 'border-2 border-body-soft')} aria-hidden />{children}
    </span>
  )
}

/** (c) Product screens, standing on one line from lg. Phones: a swipe row, one full card at a time with an even sliver of the next. */
export default function Work() {
  const t = work.textOnly
  return (
    <Section tone="alt" className="overflow-hidden py-12 md:py-24">
      <div className="lg:flex lg:items-end lg:justify-between lg:gap-12">
        <h2 className="max-w-[16ch] text-h2">{work.heading}</h2>
        <p className="mt-4 max-w-[34ch] text-copy lg:mt-0 lg:text-right">{work.note}</p>
      </div>

      <ul className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory items-start gap-4 overflow-x-auto px-5 pb-4 [scroll-padding-inline:20px] sm:-mx-8 sm:px-8 sm:[scroll-padding-inline:32px] lg:mx-0 lg:mt-12 lg:grid lg:snap-none lg:items-end lg:grid-cols-[minmax(0,4.7fr)_minmax(0,10fr)_minmax(0,10fr)] lg:gap-10 lg:overflow-visible lg:px-0 lg:pb-0">
        {work.items.map((w) => (
          <li key={w.slug} className={cn('shrink-0 snap-start lg:w-auto', w.slug === 'gym-crm' ? 'w-[94%] sm:w-[40%]' : 'w-[94%] sm:w-[62%]')}>
            <Link to={`/case-studies/${w.slug}`} className={cn('group block rounded-card', FOCUS)}>
              <ScreenFrame name={w.shot} alt={w.alt} defer className={w.slug === 'gym-crm' ? '!mx-auto !max-w-[272px] sm:!mx-0 lg:!max-w-[320px]' : '!mx-0'} />
              <div className="mt-5 lg:min-h-[8.5rem]">
                <Status>{w.status}</Status>
                <h3 className="mt-1 text-h4 decoration-accent decoration-2 underline-offset-4 group-hover:underline md:text-h3">{w.name}</h3>
                <p className="mt-1 max-w-[38ch] text-caption text-body md:text-base">{w.text}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-6 grid gap-x-10 border-t border-[#D8DDE6] lg:mt-8 lg:grid-cols-[1fr_auto] lg:items-center">
        <Link to={`/case-studies/${t.slug}`} className={cn('group block py-5 lg:flex lg:items-baseline lg:gap-6', FOCUS)}>
          <span className="block font-display text-h4 text-heading decoration-accent decoration-2 underline-offset-4 group-hover:underline">{t.name}</span>
          <span className="block text-caption text-body md:text-base">{t.text}</span>
          <Status>{t.status}</Status>
        </Link>
        <Link to="/case-studies" className={cn('btn-outline w-full sm:w-auto', FOCUS)}>All case studies <ArrowRight className="h-4 w-4" aria-hidden /></Link>
      </div>
    </Section>
  )
}
