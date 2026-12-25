import { useParams, Link } from 'react-router-dom'
import { ArrowRight, MessageCircle } from 'lucide-react'
import NotFoundPage from './NotFoundPage'
import Seo from '../components/common/Seo'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import Section from '../components/common/Section'
import { PageHero, FaqList, LinkCards, RichText, ContentSections, CompareTable, softwareItems, industryItems, locationItems } from '../components/seo-pages/PageParts'
import { getSoftwarePage } from '../data/softwarePages'
import { BLOG_LIST } from '../data/blog'
import { whatsappLink } from '../data/site'

export default function SoftwarePage() {
  const { slug } = useParams()
  const data = getSoftwarePage(slug)
  if (!data) return <NotFoundPage />
  const wa = whatsappLink(data.whatsappText)
  // Only the posts that fit this page; slugs without a published post are skipped.
  const posts = BLOG_LIST.filter((p) => !data.related.blog || data.related.blog.includes(p.slug)).map((p) => ({ label: p.h1, to: p.path, desc: p.meta.description }))

  return (
    <>
      <Seo title={data.meta.title} description={data.meta.description} breadcrumb={data.breadcrumb} service={data.service} faqs={data.faqs} />
      <SiteNav />
      <main id="main" tabIndex={-1} className="outline-none">
        <PageHero breadcrumb={data.breadcrumb} h1={data.h1} intro={data.quickAnswer}>
          <Link to="/book-a-demo" className="btn-primary">Book a free consultation <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          <a href={wa} target="_blank" rel="noopener noreferrer" data-wa-software={data.slug} className="btn border border-white/25 text-white hover:bg-white/10">
            <MessageCircle className="h-4 w-4" aria-hidden /> Message us on WhatsApp
          </a>
        </PageHero>

        {data.body && (
          <Section tone="white">
            <div className="max-w-3xl">
              <h2 className="text-h2 text-heading">What it does</h2>
              <p className="mt-5 text-base leading-relaxed text-body md:text-lg">{data.body}</p>
            </div>
          </Section>
        )}

        {data.sections && (
          <Section tone="white" id="details">
            <div className="max-w-3xl space-y-12">
              <ContentSections sections={data.sections} />
              <CompareTable compare={data.compare} />

              {data.price && (
                <div>
                  <h2 className="text-h2 text-heading">{data.priceHeading || 'Price'}</h2>
                  <p className="mt-4 text-base leading-relaxed text-body md:text-lg"><RichText text={data.price} /></p>
                </div>
              )}
            </div>
          </Section>
        )}

        {data.process && (
          <Section tone="alt" id="process">
            <h2 className="text-h2 text-heading">{data.processHeading}</h2>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {data.process.map((step, i) => (
                <li key={step} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-sm font-bold text-accent">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-base font-semibold text-heading">{step}</span>
                </li>
              ))}
            </ol>
          </Section>
        )}

        <FaqList faqs={data.faqs} tone={data.process ? 'white' : 'alt'} />

        <LinkCards id="related-industries" tone={data.process ? 'alt' : 'white'} heading="Industries this software fits" items={industryItems(data.related.industries)} />
        <LinkCards id="related-software" tone={data.process ? 'white' : 'alt'} heading="Related software" items={softwareItems(data.related.software)} />
        <LinkCards id="related-locations" tone={data.process ? 'alt' : 'white'} heading="Where we work" intro="Our office is in Dwarka, New Delhi. We serve businesses across India." items={locationItems(data.related.locations)} />
        <LinkCards id="related-blog" tone={data.process ? 'white' : 'alt'} heading="From our blog" items={posts} />

        <Section tone="white">
          <div className="rounded-3xl bg-ink px-6 py-12 text-center md:px-12">
            <h2 className="text-h2 text-white">Talk to AGENTiX</h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-white/75">Book a free consultation or message us on WhatsApp. The price depends on your package and requirement; you get a quote in the free consultation.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link to="/book-a-demo" className="btn-primary">Book a free consultation <ArrowRight className="h-4 w-4" aria-hidden /></Link>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn border border-white/25 text-white hover:bg-white/10"><MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp</a>
              <Link to="/contact" className="btn border border-white/25 text-white hover:bg-white/10">Contact AGENTiX</Link>
            </div>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  )
}
