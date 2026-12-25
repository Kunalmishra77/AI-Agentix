import { useParams, Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import NotFoundPage from './NotFoundPage'
import Seo from '../components/common/Seo'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import Section from '../components/common/Section'
import HeroBreadcrumb from '../components/common/HeroBreadcrumb'
import StatusBadge from '../components/case-studies/StatusBadge'
import WorkShot from '../components/case-studies/WorkShot'
import WorkCover from '../components/case-studies/WorkCover'
import WorkCta from '../components/case-studies/WorkCta'
import { WORK_SCENES, WorkFlow, OpdQueue } from '../components/case-studies/WorkScene'
import { SceneStage } from '../components/scenes'
import { FaqList, RelatedLinks, softwareItems, industryItems } from '../components/seo-pages/PageParts'
import { getCaseStudy, CASE_STUDY_LIST, STATUS_NOTES } from '../data/caseStudies'
import { solutionsMega, whatsappLink } from '../data/site'
import { ORG_ID, SITE_URL, canonicalUrl } from '../lib/seo'
import { cn } from '../lib/cn'

const solutionItems = (slugs) => slugs.map((s) => solutionsMega.items.find((i) => i.to === `/solutions/${s}`)).filter(Boolean)
  .map((i) => ({ label: i.label, to: i.to }))

const articleJsonLd = (c) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${canonicalUrl(c.path)}#article`,
  headline: c.h1,
  description: c.meta.description,
  mainEntityOfPage: canonicalUrl(c.path),
  url: canonicalUrl(c.path),
  image: c.images.length ? c.images.map((i) => SITE_URL + i.src) : [`${SITE_URL}/og-default.jpg`],
  datePublished: c.datePublished,
  dateModified: c.dateModified || c.datePublished,
  inLanguage: 'en-IN',
  author: { '@id': ORG_ID },
  publisher: { '@id': ORG_ID },
})

// On phones the menu column of a full screen is skipped; short, wide pictures are shown whole.
const secondCrop = (im) => (im.width > 1000 ? { x: 0.237, y: 0, z: 1.45 } : { x: 0, y: 0, z: im.width > im.height * 2 ? 1 : 1.3 })

function HeroPicture({ data }) {
  const [first] = data.images
  if (!first) return <figure><OpdQueue /><figcaption className="mt-3 text-caption text-white/65">A drawing of the visit queue with sample data, not a screenshot.</figcaption></figure>
  if (first.phone) {
    return (
      <div className="flex justify-center gap-4 sm:gap-10 xl:gap-14">
        {data.images.map((im, i) => <WorkShot key={im.src} image={im} eager dark className={cn('w-[46%] max-w-[330px]', i && 'mt-10 md:mt-16')} />)}
      </div>
    )
  }
  return <WorkShot image={first} crop={data.crop} eager dark sizes="(min-width: 1920px) 1168px, (min-width: 1280px) 880px, 94vw" />
}

/** One project. Describes what was built and what it does; never presents these as measured results. */
export default function CaseStudyPage() {
  const { slug } = useParams()
  const data = getCaseStudy(slug)
  if (!data) return <NotFoundPage />
  const building = data.status === 'In development'
  const proto = data.status === 'Prototype'
  const wa = whatsappLink(`Hi AGENTiX, I read your case study "${data.name}" and want to discuss a similar project.`)
  const facts = [
    [data.group === 'client' ? 'Client' : 'Made by', data.client],
    ['Industry', data.industry],
    ['Status', <><StatusBadge status={data.status} className="text-base text-white" /><span className="mt-1 block text-caption text-white/65">{STATUS_NOTES[data.status]}</span></>],
    ['Technology', data.stack.join(', ')],
  ]
  const group = CASE_STUDY_LIST.filter((c) => c.group === data.group)
  const at = group.indexOf(data)
  const next = group[(at + 1) % group.length]
  const others = [2, 3].map((n) => group[(at + n) % group.length])
  const second = data.images[0]?.phone ? null : data.images[1]
  const flow = WORK_SCENES[slug]
  const pic = data.images[0]?.phone ? 1040 : Math.min(1168, Math.round((data.images[0]?.width || 900) * 1.2)) // widest hero picture that still looks sharp

  return (
    <>
      <Seo title={data.meta.title} description={data.meta.description} breadcrumb={data.breadcrumb} faqs={data.faqs} ogType="article" jsonLd={articleJsonLd(data)} />
      <SiteNav />
      <main id="main" tabIndex={-1} className="relative outline-none">
        <HeroBreadcrumb crumbs={data.breadcrumb} />
        <section data-tone="dark" className="bg-night text-ink-muted">
          <SceneStage rounded={false} className="!p-0">
            <div className="container-x pb-12 pt-[7.5rem] md:pb-20 md:pt-32 2xl:pt-36">
              <h1 className="max-w-[24ch] text-h2 text-white xl:max-w-[30ch] xl:text-display">{data.h1}</h1>
              <div className="mt-7 grid gap-9 md:mt-9 xl:grid-cols-[minmax(0,1fr)_17.5rem] xl:gap-10 3xl:grid-cols-[minmax(0,var(--pic))_minmax(0,1fr)] 3xl:gap-14" style={{ '--pic': `${pic}px` }}>
                <div className="min-w-0"><HeroPicture data={data} /></div>
                <dl className="grid content-start gap-x-8 border-t border-white/15 sm:grid-cols-2 xl:grid-cols-1">
                  {facts.map(([k, v]) => (
                    <div key={k} className="border-b border-white/15 py-3.5">
                      <dt className="text-caption text-white/65">{k}</dt>
                      <dd className="mt-0.5 text-base text-white">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </SceneStage>
        </section>

        <Section tone="white" id="overview">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
            <h2 className="max-w-[16ch] text-h2 text-heading max-lg:max-w-none lg:col-span-5">What problem does this project address?</h2>
            <div className="lg:col-span-7">
              <p className="text-h3 font-medium text-heading">{data.problem}</p>
              <p className="mt-6 max-w-[70ch] text-copy text-body">{data.quickAnswer}</p>
            </div>
          </div>
        </Section>

        <Section tone="alt" id="features">
          <h2 className="text-h2 text-heading">{building ? 'What is AGENTiX building?' : 'What did AGENTiX build?'}</h2>
          <dl className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2 md:mt-12 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none">
            {data.whatWeBuilt.map((g) => (
              <div key={g.group} className="border-t border-heading pt-4">
                <dt className="text-h4 font-semibold text-heading">{g.group}</dt>
                <dd className="mt-2"><ul className="space-y-1.5 text-base text-body">{g.items.map((it) => <li key={it}>{it}</li>)}</ul></dd>
              </div>
            ))}
          </dl>
          <div className={cn('mt-14 grid gap-9 md:mt-20 lg:grid-cols-12 lg:gap-12', second && 'lg:items-center')}>
            {second && <WorkShot image={second} crop={secondCrop(second)} sizes="(min-width: 1024px) 58vw, 94vw" className="min-w-0 lg:col-span-7" />}
            <div className={second ? 'lg:col-span-5' : 'lg:col-span-12 lg:grid lg:grid-cols-12 lg:gap-10'}>
              <h3 className="text-h3 text-heading lg:col-span-5">What does {data.group === 'product' ? data.name.replace(/^(?=AGENTiX platform)/, 'the ') : `the ${proto ? 'prototype' : 'system'}`} do?</h3>
              <div className={second ? 'mt-5' : 'max-lg:mt-5 lg:col-span-7'}>
                <ul className="divide-y divide-line border-y border-line">
                  {data.whatItDoes.map((b) => <li key={b} className="py-3.5 text-copy text-heading">{b}</li>)}
                </ul>
                <p className="mt-4 text-caption text-body">These points describe what the software {building ? 'is designed to do' : 'does'}. They are not measured business results.</p>
              </div>
            </div>
          </div>
        </Section>

        <Section tone="white" id="how-it-works" className={flow && 'pb-0 md:pb-0 2xl:pb-0'}>
          <h2 className="text-h2 text-heading">How does it work, step by step?</h2>
          <ol className="mt-8 grid gap-x-8 md:mt-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-10">
            {data.howItWorks.map((step, i) => (
              <li key={step.title} className="flex gap-4 border-t border-line py-4 lg:py-5">
                <span className="w-5 shrink-0 text-h4 tabular-nums text-body-soft" aria-hidden>{i + 1}</span>
                <div>
                  <h3 className="text-h4 text-heading">{step.title}</h3>
                  <p className="mt-1 text-base text-body">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
          {flow && <SceneStage tone="light" className="mt-8 md:mt-12"><WorkFlow slug={slug} /></SceneStage>}
        </Section>

        <FaqList faqs={data.faqs} tone="white" />

        <Section tone="alt" id="more-work">
          <h2 className="text-h2 text-heading">Next project</h2>
          <Link to={next.path} className="group mt-8 grid items-center gap-6 rounded-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 md:mt-10 md:grid-cols-12 md:gap-10">
            <WorkCover project={next} size="lg" sizes="(min-width: 768px) 58vw, 94vw" className="aspect-[4/3] md:col-span-7 md:aspect-[16/10]" />
            <div className="md:col-span-5">
              <h3 className="text-h2 text-heading transition-colors group-hover:text-accent">{next.name}</h3>
              <p className="mt-3 max-w-[40ch] text-lead text-body">{next.line}</p>
              <StatusBadge status={next.status} className="mt-4 text-body" />
            </div>
          </Link>
          <ul className="mt-10 grid border-t border-line md:grid-cols-3 md:gap-x-10">
            {[...others.map((c) => ({ label: c.name, to: c.path })), { label: 'All case studies', to: '/case-studies' }].map((l) => (
              <li key={l.to} className="border-b border-line">
                <Link to={l.to} className="group flex min-h-[60px] items-center justify-between gap-4 rounded text-copy font-medium text-heading hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                  {l.label} <ArrowRight className="h-5 w-5 shrink-0 text-body-soft group-hover:text-accent" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </Section>

        <WorkCta wa={wa} />
        <RelatedLinks tone="alt" groups={[
          { title: 'Related software', items: softwareItems(data.related.software) },
          { title: 'Related solutions', items: solutionItems(data.related.solutions) },
          { title: 'Related industries', items: industryItems(data.related.industries) },
        ]} />
      </main>
      <SiteFooter />
    </>
  )
}
