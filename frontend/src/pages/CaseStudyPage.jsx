import { useParams, Link } from 'react-router-dom'
import { ArrowRight, MessageCircle, Check } from 'lucide-react'
import NotFoundPage from './NotFoundPage'
import Seo from '../components/common/Seo'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import Section from '../components/common/Section'
import StatusBadge from '../components/case-studies/StatusBadge'
import { PageHero, FaqList, LinkCards, softwareItems, industryItems } from '../components/seo-pages/PageParts'
import { getCaseStudy, CASE_STUDY_LIST, STATUS_NOTES } from '../data/caseStudies'
import { solutionsMega, whatsappLink } from '../data/site'
import { ORG_ID, SITE_URL, canonicalUrl } from '../lib/seo'

const solutionItems = (slugs) => slugs.map((s) => solutionsMega.items.find((i) => i.to === `/solutions/${s}`)).filter(Boolean)
  .map((i) => ({ label: i.label, to: i.to, desc: i.desc }))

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
    ['Status', `${data.status}. ${STATUS_NOTES[data.status]}`],
    ['Technology', data.stack.join(', ')],
  ]
  // Same industry first, then the rest of the same group.
  const others = CASE_STUDY_LIST.filter((c) => c.slug !== data.slug && c.group === data.group)
    .sort((a, b) => (b.industry === data.industry) - (a.industry === data.industry))
    .slice(0, 3)
    .map((c) => ({ label: c.name, to: c.path, desc: `${c.status}. ${c.meta.description}`, cta: `See ${c.name}` }))
  const solutions = [...softwareItems(data.related.software), ...solutionItems(data.related.solutions)]

  return (
    <>
      <Seo title={data.meta.title} description={data.meta.description} breadcrumb={data.breadcrumb} faqs={data.faqs} ogType="article" jsonLd={articleJsonLd(data)} />
      <SiteNav />
      <main id="main" tabIndex={-1} className="outline-none">
        <PageHero breadcrumb={data.breadcrumb} h1={data.h1} intro={data.quickAnswer}>
          <StatusBadge status={data.status} />
          <Link to="/book-a-demo" className="btn-primary">Book a free consultation <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn border border-white/25 text-white hover:bg-white/10">
            <MessageCircle className="h-4 w-4" aria-hidden /> Message us on WhatsApp
          </a>
        </PageHero>

        <Section tone="white" id="overview">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
            <div className="max-w-3xl">
              <h2 className="text-h2 text-heading">What problem does this project address?</h2>
              <p className="mt-5 text-base leading-relaxed text-body md:text-lg">{data.problem}</p>
              <h2 className="mt-12 text-h2 text-heading">What does {data.group === 'product' ? data.name : `the ${proto ? 'prototype' : 'system'}`} do?</h2>
              <ul className="mt-5 space-y-3">
                {data.whatItDoes.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-base text-body">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden /> <span>{b}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-body-soft">These points describe what the software {building ? 'is designed to do' : 'does'}. They are not measured business results.</p>
            </div>
            <dl className="h-fit space-y-4 rounded-2xl border border-line bg-surface-alt p-6">
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs font-bold uppercase tracking-wider text-body-soft">{k}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-heading">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        <Section tone="alt" id="features">
          <h2 className="text-h2 text-heading">{building ? 'What is AGENTiX building?' : 'What did AGENTiX build?'}</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.whatWeBuilt.map((g) => (
              <li key={g.group} className="rounded-2xl border border-line bg-white p-5">
                <h3 className="text-base font-bold text-heading">{g.group}</h3>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-body">
                  {g.items.map((it) => <li key={it}>{it}</li>)}
                </ul>
              </li>
            ))}
          </ul>
        </Section>

        <Section tone="white" id="how-it-works">
          <h2 className="text-h2 text-heading">How does it work, step by step?</h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.howItWorks.map((step, i) => (
              <li key={step.title} className="flex items-start gap-4 rounded-2xl border border-line bg-white p-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-sm font-bold text-accent" aria-hidden>{i + 1}</span>
                <div>
                  <h3 className="text-base font-semibold text-heading">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-body">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
          {data.images.length > 0 && (
            <div className="mt-12 flex flex-wrap items-start gap-6">
              {data.images.map((im) => (
                <figure key={im.src} className="max-w-full" style={{ width: im.height > im.width ? 300 : 560 }}>
                  <img src={im.src} width={im.width} height={im.height} alt={im.alt} loading="lazy" decoding="async" className="h-auto w-full rounded-2xl border border-line" />
                  <figcaption className="mt-3 text-sm leading-relaxed text-body-soft">{im.caption}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </Section>

        <FaqList faqs={data.faqs} tone="alt" />

        <LinkCards id="related-software" tone="white" heading="Related AGENTiX software and solutions" items={solutions} />
        <LinkCards id="related-industries" tone="white" heading="Related industries" items={industryItems(data.related.industries)} />
        <LinkCards id="more-work" tone="alt" heading={data.group === 'client' ? 'Other client projects' : 'Other AGENTiX products'} items={others} />

        <Section tone="white">
          <div className="rounded-3xl bg-ink px-6 py-12 text-center md:px-12">
            <h2 className="text-h2 text-white">Discuss a similar project</h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-white/75">Tell AGENTiX how your business works today. The quote depends on the scope, and you get it in a free consultation.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link to="/book-a-demo" className="btn-primary">Book a free consultation <ArrowRight className="h-4 w-4" aria-hidden /></Link>
              <Link to="/case-studies" className="btn border border-white/25 text-white hover:bg-white/10">See all case studies</Link>
            </div>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  )
}
