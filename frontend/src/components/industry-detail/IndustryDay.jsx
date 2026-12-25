import Section from '../common/Section'
import { SceneStage } from '../scenes'

/** One customer's request through the day: clock on the left, the orange line, then what happened and the screen that shows it. */
export default function IndustryDay({ day, tone = 'alt' }) {
  return (
    <Section tone={tone}>
      <h2 className="max-w-4xl text-h2">{day.heading}</h2>
      <ol className="mt-10 md:mt-14">
        {day.beats.map((b, i) => {
          const last = i === day.beats.length - 1
          return (
            <li key={b.title} className={`relative grid gap-x-10 gap-y-5 pl-8 lg:grid-cols-[9.5rem_minmax(0,4fr)_minmax(0,6fr)] lg:items-start lg:pl-0 xl:grid-cols-[11rem_minmax(0,4fr)_minmax(0,6fr)] xl:gap-x-14 ${last ? '' : 'pb-12 lg:pb-16'}`}>
              {!last && <span aria-hidden className="absolute bottom-0 left-[4px] top-3 w-0.5 bg-accent lg:left-[10.1rem] lg:top-5 lg:-bottom-5 xl:left-[12.1rem]" />}
              <span aria-hidden className="absolute left-0 top-2.5 h-2.5 w-2.5 rounded-full bg-accent lg:left-[calc(10.1rem-4px)] lg:top-4 xl:left-[calc(12.1rem-4px)]" />
              <p className="font-display whitespace-nowrap text-h3 tabular-nums text-heading lg:pt-1.5">{b.time}</p>
              <div className="-mt-3 lg:mt-0 lg:pl-6">
                <h3 className="text-h3">{b.title}</h3>
                <p className="mt-2 text-copy text-body">{b.text}</p>
              </div>
              <div className="w-full max-w-[680px] lg:ml-auto 2xl:max-w-[760px]"><SceneStage tone="light" rounded={false} className="!bg-transparent !p-0">{b.scene}</SceneStage></div>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
