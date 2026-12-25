import { FlowScene, SceneStage } from '../scenes'
import { Actions } from './parts'

/** The department's own flow, drawn across the page under one headline. flow = FlowScene props. */
export default function SolutionHero({ hero, flow }) {
  return (
    <section data-tone="dark" className="bg-night">
      <SceneStage rounded={false} className="!px-0 !pb-12 !pt-[122px] md:!pb-20 md:!pt-[136px] lg:!pb-24 [@media(min-width:1024px)_and_(max-height:820px)]:!pt-[112px]">
        <div className="container-x">
          <div className="grid gap-x-10 gap-y-5 lg:grid-cols-12 lg:items-end">
            <h1 className="text-display text-white lg:col-span-7 [@media(min-width:1024px)_and_(max-height:820px)]:!text-[2.625rem] [@media(min-width:1024px)_and_(max-height:820px)]:!leading-[1.08]">{hero.heading}</h1>
            <div className="lg:col-span-5">
              <p className="text-copy text-white/80">{hero.body}</p>
              <Actions ctas={hero.ctas} dark className="mt-5" />
            </div>
          </div>
          <div className="mt-9 lg:mt-8 2xl:mt-14 [@media(min-width:1024px)_and_(max-height:820px)]:!mt-6"><FlowScene {...flow} /></div>
        </div>
      </SceneStage>
    </section>
  )
}
