import { useState } from 'react'
import { Plus } from 'lucide-react'
import Section from '../common/Section'
import { SceneStage } from '../scenes'
import { Fold, StepLine, sentence, useHold } from './parts'
import { cn } from '../../lib/cn'

/** A list you can read down, with a product picture that follows the open row. scenes[i] belongs to items[i]. */
export default function SolutionCapabilities({ capabilities, scenes, process }) {
  const [active, setActive] = useState(0)
  const hold = useHold(active)

  return (
    <Section tone="white" className="!pt-0">
      <div className="grid gap-x-12 gap-y-8 border-t border-line pt-14 md:pt-20 lg:grid-cols-12 xl:gap-x-16">
        <div className="lg:col-span-5">
          <h2 className="text-h2">{capabilities.heading}</h2>
          <div className="mt-6 lg:mt-8">
            {capabilities.items.map((c, i) => {
              const on = i === active
              return (
                <details key={c.name} open={on} className="border-b border-line">
                  <summary
                    onClick={(e) => {
                      e.preventDefault()
                      if (on) return
                      hold(e.currentTarget)
                      setActive(i)
                    }}
                    className="flex min-h-[56px] cursor-pointer list-none items-center gap-4 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent [&::-webkit-details-marker]:hidden"
                  >
                    <h3 className={cn('flex-1 text-h3 transition-colors', on ? 'text-heading' : 'text-body hover:text-heading')}>{c.name}</h3>
                    <Plus className={cn('h-5 w-5 shrink-0 text-body', on && 'hidden')} aria-hidden />
                  </summary>
                  <div className="pb-6">
                    <p className="text-copy text-body">{c.desc}</p>
                    <p className="mt-3 text-caption text-body-soft">{sentence(c.points)}</p>
                    {on && <SceneStage tone="light" className="mt-5 !p-3.5 sm:!p-8 lg:hidden"><div className="mx-auto max-w-[600px]">{scenes?.[i]}</div></SceneStage>}
                  </div>
                </details>
              )
            })}
          </div>
        </div>
        <div className="hidden lg:col-span-7 lg:block">
          <SceneStage tone="light" className="sticky top-28 grid min-h-[560px] place-items-center !p-8 xl:!p-12 2xl:min-h-[640px]">
            <div key={active} className="w-full max-w-[640px] 2xl:max-w-[720px]">{scenes?.[active]}</div>
          </SceneStage>
        </div>
      </div>
      {process && !process.line && (
        <div className="mt-10 border-t border-line lg:mt-14"><Fold title={process.heading} open={false} className="[&>div]:max-w-none"><div className="pt-4"><StepLine steps={process.steps} /></div></Fold></div>
      )}
      {process?.line && (
        <div className="mt-16 md:mt-20">
          <h2 className="mb-8 text-h2 md:mb-10">{process.heading}</h2>
          <StepLine steps={process.steps} />
        </div>
      )}
    </Section>
  )
}
