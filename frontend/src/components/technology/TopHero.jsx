import { SceneStage } from '../scenes'
import { Crumbs } from '../seo-pages/PageParts'
import { Actions } from '../seo-pages/ProductParts'

/** Dark hero with the picture across the page. On short laptop screens the type steps down, so words and picture share the first screen. */
export default function TopHero({ breadcrumb, h1, intro, visual, wa }) {
  return (
    <section data-tone="dark" className="bg-night text-ink-muted">
      <SceneStage rounded={false} className="!p-0">
        <div className="container-x pb-12 pt-24 md:pb-16 md:pt-28 2xl:pb-28 2xl:pt-36 [@media(min-width:1024px)_and_(max-height:820px)]:!pt-24">
          <Crumbs items={breadcrumb} className="mb-4 md:mb-6 [@media(min-width:1024px)_and_(max-height:820px)]:!mb-3" />
          <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h1 className="text-display text-white lg:col-span-7 [@media(min-width:1024px)_and_(max-height:820px)]:!text-[2.75rem] [@media(min-width:1024px)_and_(max-height:820px)]:!leading-[1.06]">{h1}</h1>
            <div className="lg:col-span-5 lg:pb-1.5">
              <p className="max-w-2xl text-lead text-white/80 lg:text-copy 2xl:text-lead">{intro}</p>
              <div className="mt-6 flex flex-wrap gap-2 lg:mt-5 lg:flex-nowrap [&>a]:whitespace-nowrap [@media(min-width:1024px)_and_(max-width:1199px)]:[&>a]:!gap-1.5 [@media(min-width:1024px)_and_(max-width:1199px)]:[&>a]:!px-2.5"><Actions wa={wa} dark /></div>
            </div>
          </div>
          <div className="mt-9 lg:mt-10 [@media(min-width:1024px)_and_(max-height:820px)]:!mt-6">{visual}</div>
        </div>
      </SceneStage>
    </section>
  )
}
