import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import Seo from '../components/common/Seo'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import Section from '../components/common/Section'
import { PageHero, LinkCards, softwareItems, locationItems } from '../components/seo-pages/PageParts'
import { gbpReport as data } from '../data/gbpReport'

export default function GbpReportPage() {
  return (
    <>
      <Seo title={data.meta.title} description={data.meta.description} breadcrumb={data.breadcrumb} />
      <SiteNav />
      <main id="main" tabIndex={-1} className="outline-none">
        <PageHero breadcrumb={data.breadcrumb} h1={data.h1} intro={data.quickAnswer}>
          <a href={data.appUrl} rel="noopener" className="btn-primary">Get your free report <ArrowUpRight className="h-4 w-4" aria-hidden /></a>
          <Link to="/book-a-demo" className="btn border border-white/25 text-white hover:bg-white/10">Book a free consultation <ArrowRight className="h-4 w-4" aria-hidden /></Link>
        </PageHero>

        <Section tone="white">
          <div className="max-w-3xl space-y-12">
            {data.sections.map((sec) => (
              <div key={sec.h2}>
                <h2 className="text-h2 text-heading">{sec.h2}</h2>
                {sec.text && <p className="mt-4 text-base leading-relaxed text-body md:text-lg">{sec.text}</p>}
                {sec.bullets && (
                  <ul className="mt-5 space-y-3">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3 text-base text-body"><Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden /> <span>{b}</span></li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            <a href={data.appUrl} rel="noopener" className="btn-primary">Open the AGENTiX app <ArrowUpRight className="h-4 w-4" aria-hidden /></a>
          </div>
        </Section>

        <LinkCards id="gbp-software" tone="alt" heading="Software for local businesses" items={softwareItems(['crm', 'whatsapp-ai-agent', 'instagram-automation'])} />
        <LinkCards id="gbp-locations" tone="white" heading="Our office" items={locationItems(['dwarka'])} />
      </main>
      <SiteFooter />
    </>
  )
}
