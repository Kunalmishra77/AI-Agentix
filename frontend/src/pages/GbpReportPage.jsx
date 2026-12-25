import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Seo from '../components/common/Seo'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import Section from '../components/common/Section'
import { PageHero, LinkCards, FaqList, ContentSections, softwareItems, locationItems } from '../components/seo-pages/PageParts'
import { gbpReport as data } from '../data/gbpReport'

export default function GbpReportPage() {
  return (
    <>
      <Seo title={data.meta.title} description={data.meta.description} breadcrumb={data.breadcrumb} faqs={data.faqs} />
      <SiteNav />
      <main id="main" tabIndex={-1} className="outline-none">
        <PageHero breadcrumb={data.breadcrumb} h1={data.h1} intro={data.quickAnswer}>
          <a href={data.appUrl} rel="noopener" className="btn-primary">Get your free report <ArrowUpRight className="h-4 w-4" aria-hidden /></a>
          <Link to="/book-a-demo" className="btn border border-white/25 text-white hover:bg-white/10">Book a free consultation <ArrowRight className="h-4 w-4" aria-hidden /></Link>
        </PageHero>

        <Section tone="white">
          <div className="max-w-3xl space-y-12">
            <ContentSections sections={data.sections} />
            <a href={data.appUrl} rel="noopener" className="btn-primary">Open the AGENTiX app <ArrowUpRight className="h-4 w-4" aria-hidden /></a>
          </div>
        </Section>

        <FaqList faqs={data.faqs} tone="alt" />
        <LinkCards id="gbp-software" tone="white" heading="Software for local businesses" items={softwareItems(['crm', 'whatsapp-ai-agent', 'instagram-automation'])} />
        <LinkCards id="gbp-locations" tone="alt" heading="Our office" items={locationItems(['dwarka'])} />
      </main>
      <SiteFooter />
    </>
  )
}
