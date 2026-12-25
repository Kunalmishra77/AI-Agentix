import { Plus } from 'lucide-react'
import Section from '../common/Section'
import { SceneStage } from '../scenes'
import { sentence, splitFirst } from '../solution-detail/parts'

/** The parts we set up, as pictures. Two by two with uneven widths; one row to swipe on a phone. */
export default function IndustryModules({ solutions, scenes, tone = 'white' }) {
  return (
    <Section tone={tone}>
      <h2 className="max-w-4xl text-h2">{solutions.heading}</h2>
      <ul className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mt-12 lg:mx-0 lg:grid lg:grid-cols-12 lg:gap-x-8 lg:gap-y-0 lg:overflow-visible lg:px-0">
        {solutions.items.map((s, i) => {
          const [first, rest] = splitFirst(s.desc)
          return (
            <li key={s.name} className={`flex w-[88%] shrink-0 snap-start flex-col sm:w-[62%] lg:row-span-2 lg:grid lg:w-auto lg:grid-rows-subgrid ${i % 4 === 0 || i % 4 === 3 ? 'lg:col-span-7' : 'lg:col-span-5'}`}>
              <SceneStage tone="light" className="grid flex-1 place-items-center !p-3.5 sm:!p-6 lg:min-h-[430px] lg:!p-8">
                <div className="w-full max-w-[600px]">{scenes?.[i]}</div>
              </SceneStage>
              <details className="group mt-4 lg:mb-14">
                <summary className="flex min-h-[44px] cursor-pointer list-none items-start gap-4 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent [&::-webkit-details-marker]:hidden">
                  <span className="flex-1">
                    <h3 className="text-h3">{s.name}</h3>
                    <span className="mt-1.5 block text-copy text-body">{first}</span>
                  </span>
                  <Plus className="mt-1 h-5 w-5 shrink-0 text-body transition-transform duration-200 group-open:rotate-45" aria-hidden />
                </summary>
                <div className="pr-9">
                  {rest && <p className="mt-1.5 text-copy text-body">{rest}</p>}
                  <p className="mt-2 text-caption text-body-soft">{sentence(s.points)}</p>
                </div>
              </details>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
