import { useState } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/common/Seo'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import ScrollToHash from '../components/common/ScrollToHash'
import HeroBreadcrumb from '../components/common/HeroBreadcrumb'
import Section from '../components/common/Section'
import IndustryCta from '../components/industry-detail/IndustryCta'
import { INDUSTRY_SCENES } from '../components/industry-detail/industryScenes'
import { meta, hero, items, cta } from '../data/industries'
import { cn } from '../lib/cn'

/** "I run a ..." : the visitor finishes the sentence and the picture becomes their working day. */
function Hero() {
  const [active, setActive] = useState(0)
  const it = items[active]
  return (
    <section data-tone="dark" className="bg-ink pb-14 pt-[122px] md:pb-24 md:pt-[136px]">
      <div className="container-x grid gap-x-14 gap-y-7 lg:grid-cols-12 lg:grid-rows-[auto_auto]">
        <div className="lg:col-span-6 lg:self-end">
          <h1 className="text-h3 text-white/85">{hero.heading}</h1>
          <p className="mt-6 font-display text-display text-white">I run a</p>
          <ul className="mt-2 flex flex-wrap gap-x-7 lg:mt-3">
            {items.map((x, i) => {
              const on = i === active
              return (
                <li key={x.slug}>
                  <Link
                    to={`/industries/${x.slug}`} aria-label={`${x.run}: ${x.name}`}
                    onMouseEnter={() => window.matchMedia('(hover: hover)').matches && setActive(i)}
                    onFocus={(e) => e.currentTarget.matches(':focus-visible') && setActive(i)}
                    onClick={(e) => { if (!on) { e.preventDefault(); setActive(i) } }}
                    className={cn('inline-flex min-h-[48px] items-center rounded font-display text-h2 underline decoration-2 underline-offset-[7px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent', on ? 'text-white decoration-accent' : 'text-white/50 decoration-white/20 hover:text-white')}
                  >
                    {x.run}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
        <div key={active} className="grid lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:min-h-[530px] lg:items-center">{INDUSTRY_SCENES[it.slug].hero}</div>
          <div className="flex lg:col-span-6 lg:col-start-1 lg:row-start-2 lg:self-start flex-wrap items-center gap-x-5 gap-y-3">
            <Link to={`/industries/${it.slug}`} className="btn border border-white/25 text-white hover:border-white/60 hover:bg-white/5">See {it.name.toLowerCase()}</Link>
            <p className="min-w-0 flex-1 basis-56 text-copy text-white/75">{it.desc}</p>
          </div>
      </div>
    </section>
  )
}

export default function IndustriesPage() {
  return (
    <>
      <Seo title={meta.title} description={meta.description} />
      <ScrollToHash />
      <SiteNav />
      <main id="main" tabIndex={-1} className="relative outline-none">
        <HeroBreadcrumb title={meta.title} />
        <Hero />
        <Section tone="white">
          <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-h2">Industries we serve</h2>
              <p className="mt-4 text-copy text-body">{hero.sub}</p>
            </div>
            <ul className="border-t border-line lg:col-span-7">
              {items.map((x) => (
                <li key={x.slug}>
                  <Link to={`/industries/${x.slug}`} className="group grid gap-x-8 gap-y-0.5 border-b border-line py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:items-baseline">
                    <h3 className="text-h3 transition-colors group-hover:text-accent">{x.name}</h3>
                    <span className="text-copy text-body">{x.desc}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Section>
        <IndustryCta cta={cta} />
      </main>
      <SiteFooter />
    </>
  )
}
