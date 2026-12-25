import { Plus } from 'lucide-react'
import { hero, people } from '../../data/about'
import { leadership } from '../../data/leadership'
import { cn } from '../../lib/cn'

/** The top of the About page: the three founders, large, with their full profile one tap away. */
export default function Founders() {
  return (
    <section id="leadership" data-tone="light" className="scroll-mt-20 bg-surface-alt pb-12 pt-28 md:pb-20 md:pt-32 2xl:pb-28">
      <div className="container-x">
        <div className="grid gap-3 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h1 className="text-display text-heading lg:col-span-8">{hero.heading}</h1>
          <p className="text-copy text-body lg:col-span-4 lg:pb-1">{hero.body}</p>
        </div>

        <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-3 md:gap-x-6 lg:mt-8 xl:gap-x-8">
          {leadership.members.map((m, i) => (
            <li key={m.name} className={cn('min-w-0', i === 0 && 'max-md:col-span-2')}>
              <div className="overflow-hidden rounded-card bg-line">
                <img
                  src={m.image} alt={`${m.name}, ${m.role} of AGENTiX`} width="480" height="480" decoding="async"
                  fetchpriority={i === 0 ? 'high' : undefined} style={people[i].crop}
                  className="aspect-square w-full object-cover lg:aspect-[8/7] [@media(min-width:1024px)_and_(max-height:820px)]:!aspect-[4/3]"
                />
              </div>
              <h2 className="mt-4 text-h3 text-heading max-md:text-h4">{m.name}</h2>
              <p className="mt-0.5 text-base font-medium text-heading">{m.role}</p>
              <p className="mt-0.5 text-base text-body">{m.qualification}</p>
              <p className="mt-3 text-base text-body">{people[i].line}</p>
              <details className="group">
                <summary className="inline-flex min-h-[44px] cursor-pointer list-none items-center gap-1.5 rounded text-base font-medium text-heading underline decoration-accent/50 underline-offset-4 hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent [&::-webkit-details-marker]:hidden">
                  Full profile<span className="sr-only"> of {m.name}</span>
                  <Plus className="h-4 w-4 transition-transform duration-200 group-open:rotate-45" aria-hidden />
                </summary>
                <p className="pb-2 pt-1 text-base text-body">{m.bio}</p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
