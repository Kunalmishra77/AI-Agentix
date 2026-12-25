import { useParams } from 'react-router-dom'
import { Navigation, Phone } from 'lucide-react'
import NotFoundPage from './NotFoundPage'
import Seo from '../components/common/Seo'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import Section from '../components/common/Section'
import Scene from '../components/seo-pages/Scene'
import { Actions, Closing, LazyMap, ProductBody, VisitCard } from '../components/seo-pages/ProductParts'
import { PageHero, FaqList, RelatedLinks, softwareItems, industryItems, locationItems } from '../components/seo-pages/PageParts'
import { getLocationPage, findUs } from '../data/locationPages'
import { leadership } from '../data/leadership'
import { BLOG_LIST } from '../data/blog'
import { contactInfo, whatsappLink } from '../data/site'

/** Map, directions and the people behind the office. Dwarka only. */
function Office() {
  return (
    <Section tone="white" id="find-us" className="py-12 md:py-20 2xl:py-28">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="text-h2 text-heading">{findUs.heading}</h2>
          <p className="mt-3 max-w-2xl text-copy text-body">Third floor, Pankaj Arcade, near Kendriya Vidyalaya in Sector 5. Visits are by appointment.</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:shrink-0">
          <a href={contactInfo.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-dark"><Navigation className="h-4 w-4" aria-hidden /> Get directions</a>
          <a href={findUs.mapUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">Open in Google Maps</a>
        </div>
      </div>
      <LazyMap title="AGENTiX office on Google Maps, Sector 5, Dwarka" src={contactInfo.mapEmbedUrl} className="mt-8 h-[320px] md:mt-10 md:h-[440px] 2xl:h-[540px]" />
      <h2 className="mt-14 text-h3 text-heading md:mt-20">The people who run AGENTiX</h2>
      <ul className="mt-6 grid gap-6 sm:grid-cols-3 sm:gap-8">
        {leadership.members.map((m) => (
          <li key={m.name} className="flex items-center gap-4">
            <img src={m.image} alt={`Portrait of ${m.name}`} width="88" height="88" loading="lazy" decoding="async" className="h-20 w-20 shrink-0 rounded-card object-cover object-top md:h-[88px] md:w-[88px]" />
            <p className="text-base text-body"><span className="block text-h4 text-heading">{m.name}</span>{m.role}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export default function LocationPage() {
  const { slug } = useParams()
  const data = getLocationPage(slug)
  if (!data) return <NotFoundPage />
  const { visual, isOffice } = data
  const wa = whatsappLink('Hi AGENTiX, I would like to know about your software services.')
  const posts = BLOG_LIST.filter((p) => !data.related.blog || data.related.blog.includes(p.slug)).map((p) => ({ label: p.h1, to: p.path }))

  return (
    <>
      <Seo title={data.meta.title} description={data.meta.description} breadcrumb={data.breadcrumb} faqs={data.faqs} noindex={data.noindex} />
      <SiteNav />
      <main id="main" tabIndex={-1} className="outline-none">
        <PageHero breadcrumb={data.breadcrumb} h1={data.h1} intro={data.lead} layout={visual.layout}
          visual={isOffice ? <VisitCard /> : <Scene spec={visual.hero} className="mx-auto w-full" />}>
          <Actions wa={wa} dark />
        </PageHero>

        <ProductBody data={data} visual={visual} />
        {isOffice && <Office />}
        {visual.after && <ProductBody data={data} visual={visual} order={visual.after} />}

        <FaqList faqs={data.faqs} />

        <Closing heading={isOffice ? 'Come over, or talk to us first' : 'Talk to us about your business'} text={isOffice ? 'The first consultation and the demo are free. You get a quote after we understand your requirement.' : undefined}>
          {isOffice ? <><Actions wa={wa} /><a href={contactInfo.phoneHref} className="btn-outline max-sm:w-full"><Phone className="h-4 w-4" aria-hidden /> Call {contactInfo.phone}</a></> : <Actions wa={wa} />}
        </Closing>
        <RelatedLinks groups={[
          { title: 'Software we build', items: softwareItems(data.related.software) },
          { title: 'Industries we work with', items: industryItems(data.related.industries) },
          { title: 'From our blog', items: posts, wide: true },
          { title: 'Other areas we serve', items: [...locationItems(data.related.locations), { label: 'Contact AGENTiX', to: '/contact' }] },
        ]} />
      </main>
      <SiteFooter />
    </>
  )
}
