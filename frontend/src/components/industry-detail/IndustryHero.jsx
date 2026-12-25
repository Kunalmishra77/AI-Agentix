import { Actions } from '../solution-detail/parts'

/** Headline beside the list this trade works from all day. */
export default function IndustryHero({ hero, scene }) {
  return (
    <section data-tone="dark" className="bg-ink pb-12 pt-[122px] md:pb-24 md:pt-[140px] lg:pt-[150px] 2xl:pb-32 2xl:pt-[180px]">
      <div className="container-x grid gap-x-12 gap-y-10 lg:grid-cols-12 lg:items-center xl:gap-x-16">
        <div className="lg:col-span-6 xl:col-span-5">
          <h1 className="text-display text-white">{hero.heading}</h1>
          <p className="mt-5 text-lead text-white/75">{hero.subheading}</p>
          <Actions ctas={hero.ctas} dark className="mt-7" />
        </div>
        <div className="lg:col-span-6 xl:col-span-7">{scene}</div>
      </div>
    </section>
  )
}
