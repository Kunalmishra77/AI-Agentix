import { useParams, Link } from 'react-router-dom'
import { ArrowRight, MapPin, MessageCircle, Phone } from 'lucide-react'
import NotFoundPage from './NotFoundPage'
import Seo from '../components/common/Seo'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import Section from '../components/common/Section'
import { PageHero, LinkCards, softwareItems, industryItems, locationItems } from '../components/seo-pages/PageParts'
import { getLocationPage, findUs } from '../data/locationPages'
import { BLOG_LIST } from '../data/blog'
import { contactInfo, whatsappLink } from '../data/site'

export default function LocationPage() {
  const { slug } = useParams()
  const data = getLocationPage(slug)
  if (!data) return <NotFoundPage />
  const posts = BLOG_LIST.map((p) => ({ label: p.h1, to: p.path, desc: p.meta.description }))

  return (
    <>
      <Seo title={data.meta.title} description={data.meta.description} breadcrumb={data.breadcrumb} />
      <SiteNav />
      <main id="main" tabIndex={-1} className="outline-none">
        <PageHero breadcrumb={data.breadcrumb} h1={data.h1}>
          <Link to="/book-a-demo" className="btn-primary">Book a free consultation <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          <a href={whatsappLink('Hi AGENTiX, I would like to know about your software services.')} target="_blank" rel="noopener noreferrer" className="btn border border-white/25 text-white hover:bg-white/10">
            <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
          </a>
        </PageHero>

        <Section tone="white">
          <div className="max-w-3xl">
            <p className="text-base leading-relaxed text-body md:text-lg">{data.body}</p>
          </div>
        </Section>

        {data.isOffice && (
          <Section tone="alt" id="find-us">
            <div className="max-w-3xl">
              <h2 className="text-h2 text-heading">{findUs.heading}</h2>
              <p className="mt-4 text-base leading-relaxed text-body"><MapPin className="mr-1.5 inline h-4 w-4 text-accent" aria-hidden />{findUs.text}</p>
              <p className="mt-2 text-sm text-body-soft">Hours: {findUs.hours}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={contactInfo.phoneHref} className="btn-primary"><Phone className="h-4 w-4" aria-hidden /> Call {contactInfo.phone}</a>
                <a href={findUs.mapUrl} target="_blank" rel="noopener noreferrer" className="btn-outline"><MapPin className="h-4 w-4" aria-hidden /> Open in Google Maps</a>
              </div>
            </div>
          </Section>
        )}

        <LinkCards id="location-software" tone={data.isOffice ? 'white' : 'alt'} heading="Software we build" items={softwareItems(data.related.software)} />
        <LinkCards id="location-industries" tone={data.isOffice ? 'alt' : 'white'} heading="Industries we work with" items={industryItems(data.related.industries)} />
        <LinkCards id="location-areas" tone={data.isOffice ? 'white' : 'alt'} heading="Other areas we serve" items={locationItems(data.related.locations)} />
        <LinkCards id="location-blog" tone={data.isOffice ? 'alt' : 'white'} heading="From our blog" items={posts} />
      </main>
      <SiteFooter />
    </>
  )
}
