import { useState } from 'react'
import { Link } from 'react-router-dom'
import { SceneStage } from '../scenes'
import { SOLUTION_SCENES } from '../solution-detail/solutionScenes'
import { useHold } from '../solution-detail/parts'
import { hero, departments } from '../../data/solutions'
import { cn } from '../../lib/cn'

const PICTURE = { 'sales-automation': 4, 'marketing-automation': 2, 'hrms-hiring': 3, 'finance-accounts': 2, operations: 1, 'supply-chain': 0, 'ai-voice-chat': 2, manufacturing: 0, 'hospital-management': 0 }
const picture = (slug) => SOLUTION_SCENES[slug].items[PICTURE[slug]]

/** Pick your department. Hover or focus changes the picture; on touch the first tap opens it and the second follows the link. */
export default function SolutionsHero() {
  const [active, setActive] = useState(0)
  const hold = useHold(active)
  const d = departments[active]
  const more = (x) => (
    <>
      <p className="text-lead text-white">{x.line}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Link to={`/solutions/${x.slug}`} className="btn border border-white/25 text-white hover:border-white/60 hover:bg-white/5">See {x.page}</Link>
        <Link to={hero.ctas[0].to} className="btn-primary max-md:hidden">{hero.ctas[0].label}</Link>
      </div>
    </>
  )
  return (
    <section data-tone="dark" className="bg-night">
      <SceneStage rounded={false} className="!px-0 !pb-14 !pt-[122px] md:!pb-24 md:!pt-[132px]">
        <div className="container-x grid gap-x-0 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h1 className="max-w-[24ch] text-h3 text-white/85">{hero.heading}</h1>
            <ul className="mt-5 lg:mt-6">
              {departments.map((x, i) => {
                const on = i === active
                return (
                  <li key={x.slug}>
                    <Link
                      to={`/solutions/${x.slug}`}
                      onMouseEnter={() => window.matchMedia('(hover: hover)').matches && setActive(i)}
                      onFocus={(e) => e.currentTarget.matches(':focus-visible') && setActive(i)}
                      onClick={(e) => { if (!on) { e.preventDefault(); hold(e.currentTarget); setActive(i) } }}
                      className={cn('flex min-h-[48px] items-center gap-5 rounded py-1 font-display text-h2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:min-h-0 lg:py-[3px]', on ? 'text-white' : 'text-white/50 hover:text-white')}
                    >
                      <span className="whitespace-nowrap">{x.name}</span>
                      <span aria-hidden className={cn('relative h-0.5 flex-1 bg-accent max-lg:hidden', !on && 'invisible')}><span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-accent" /></span>
                    </Link>
                    {on && <div className="pb-8 pt-3 lg:hidden"><div className="mb-5 max-w-[620px]">{picture(x.slug)}</div>{more(x)}</div>}
                  </li>
                )
              })}
            </ul>
          </div>
          <div className="hidden flex-col justify-center lg:col-span-6 lg:flex">
            <div key={active} className="grid min-h-[400px] items-center 2xl:min-h-[460px]">{picture(d.slug)}</div>
            <div className="mt-6">{more(d)}</div>
          </div>
        </div>
      </SceneStage>
    </section>
  )
}
