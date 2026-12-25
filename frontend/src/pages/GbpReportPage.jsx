import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Seo from '../components/common/Seo'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import Section from '../components/common/Section'
import Scene from '../components/seo-pages/Scene'
import { Closing, ProductBody } from '../components/seo-pages/ProductParts'
import { PageHero, FaqList, RelatedLinks, RichText, softwareItems, locationItems } from '../components/seo-pages/PageParts'
import { gbpReport as data } from '../data/gbpReport'
import { brand } from '../data/site'

const Report = () => <a href={data.appUrl} rel="noopener" className="btn-primary">Get your free report <ArrowUpRight className="h-4 w-4" aria-hidden /></a>

export default function GbpReportPage() {
  const { visual, ranking } = data
  return (
    <>
      <Seo title={data.meta.title} description={data.meta.description} breadcrumb={data.breadcrumb} faqs={data.faqs} />
      <SiteNav />
      <main id="main" tabIndex={-1} className="outline-none">
        <PageHero breadcrumb={data.breadcrumb} h1={data.h1} intro={data.lead} visual={<Scene spec={visual.hero} className="mx-auto w-full" />}>
          <Report />
          <Link to={brand.book.to} className="btn border border-white/25 text-white hover:border-white">{brand.book.label}</Link>
        </PageHero>

        <ProductBody data={data} visual={visual} />

        <Section tone="night" className="py-12 md:py-20 2xl:py-28">
          <h2 className="text-lead font-medium text-ink-muted">{ranking.heading}</h2>
          <dl className="mt-6 grid gap-6 md:mt-10 md:grid-cols-3 md:gap-10">
            {ranking.factors.map(([t, d]) => (
              <div key={t}>
                <dt className="font-display text-display text-white">{t}</dt>
                <dd className="mt-2 max-w-[26ch] text-copy">{d}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-9 max-w-3xl text-copy md:mt-14"><RichText text={ranking.text} /></p>
        </Section>

        <ProductBody data={data} visual={visual} order={visual.after} />
        <FaqList faqs={data.faqs} />
        <Closing heading="Check your profile now" text="The report is free. It opens in the AGENTiX app."><Report /></Closing>
        <RelatedLinks groups={[
          { title: 'Software for local businesses', items: softwareItems(['crm', 'whatsapp-ai-agent', 'instagram-automation']) },
          { title: 'Our office', items: [...locationItems(['dwarka']), { label: 'Contact AGENTiX', to: '/contact' }] },
        ]} />
      </main>
      <SiteFooter />
    </>
  )
}
