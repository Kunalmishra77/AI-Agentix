import { useParams, Link } from 'react-router-dom'
import { ArrowRight, MapPin, MessageCircle, Phone, Navigation, Check } from 'lucide-react'
import NotFoundPage from './NotFoundPage'
import Seo from '../components/common/Seo'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import Section from '../components/common/Section'
import { PageHero, LinkCards, FaqList, RichText, softwareItems, industryItems, locationItems } from '../components/seo-pages/PageParts'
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
      <Seo title={data.meta.title} description={data.meta.description} breadcrumb={data.breadcrumb} faqs={data.faqs} noindex={data.noindex} />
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
            {data.sections?.map((sec) => (
              <div key={sec.h2} className="mt-12">
                <h2 className="text-h2 text-heading">{sec.h2}</h2>
                {sec.text && <p className="mt-4 text-base leading-relaxed text-body md:text-lg"><RichText text={sec.text} /></p>}
                {sec.bullets && (
                  <ul className="mt-5 space-y-3">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3 text-base text-body"><Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden /> <span><RichText text={b} /></span></li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </Section>

        {data.isOffice && (
          <Section tone="alt" id="find-us">
            <div className="max-w-3xl">
              <h2 className="text-h2 text-heading">How to reach us</h2>
              <p className="mt-4 text-base leading-relaxed text-body"><MapPin className="mr-1.5 inline h-4 w-4 text-accent" aria-hidden />{findUs.text}</p>
              <p className="mt-2 text-sm text-body-soft">Hours: {findUs.hours}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={contactInfo.phoneHref} className="btn-primary"><Phone className="h-4 w-4" aria-hidden /> Call {contactInfo.phone}</a>
                <a href={contactInfo.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline"><Navigation className="h-4 w-4" aria-hidden /> Get directions</a>
                <a href={findUs.mapUrl} target="_blank" rel="noopener noreferrer" className="btn-outline"><MapPin className="h-4 w-4" aria-hidden /> Open in Google Maps</a>
              </div>
            </div>
            <div className="mt-8 overflow-hidden rounded-2xl border border-line">
              <iframe title="AGENTiX office on Google Maps, Sector 5, Dwarka" src={contactInfo.mapEmbedUrl} className="h-[320px] w-full md:h-[380px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </Section>
        )}

        <FaqList faqs={data.faqs} tone={data.isOffice ? 'white' : 'alt'} />
        <LinkCards id="location-software" tone={data.isOffice ? 'white' : 'alt'} heading="Software we build" items={softwareItems(data.related.software)} />
        <LinkCards id="location-industries" tone={data.isOffice ? 'alt' : 'white'} heading="Industries we work with" items={industryItems(data.related.industries)} />
        <LinkCards id="location-areas" tone={data.isOffice ? 'white' : 'alt'} heading="Other areas we serve" items={locationItems(data.related.locations)} />
        <LinkCards id="location-blog" tone={data.isOffice ? 'alt' : 'white'} heading="From our blog" items={posts} />
      </main>
      <SiteFooter />
    </>
  )
}
