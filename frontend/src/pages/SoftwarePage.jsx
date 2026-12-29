import { useParams } from 'react-router-dom'
import NotFoundPage from './NotFoundPage'
import Seo from '../components/common/Seo'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import Scene from '../components/seo-pages/Scene'
import { Actions, Closing, ProductBody } from '../components/seo-pages/ProductParts'
import { PageHero, FaqList, RelatedLinks, RichText, softwareItems, industryItems, locationItems } from '../components/seo-pages/PageParts'
import { caseItems } from '../components/seo-pages/caseItems'
import { getSoftwarePage } from '../data/softwarePages'
import { SOFTWARE_VISUALS } from '../data/softwareVisuals'
import { BLOG_LIST } from '../data/blog'
import { whatsappLink } from '../data/site'

export default function SoftwarePage() {
  const { slug } = useParams()
  const data = getSoftwarePage(slug)
  if (!data) return <NotFoundPage />
  const visual = SOFTWARE_VISUALS[slug]
  const endTone = visual.faqTone === 'alt' ? 'white' : 'alt'
  const wa = whatsappLink(data.whatsappText)
  // Only the posts that fit this page; slugs without a published post are skipped.
  const posts = BLOG_LIST.filter((p) => !data.related.blog || data.related.blog.includes(p.slug)).map((p) => ({ label: p.h1, to: p.path }))

  return (
    <>
      <Seo title={data.meta.title} description={data.meta.description} breadcrumb={data.breadcrumb} service={data.service} faqs={data.faqs} />
      <SiteNav />
      <main id="main" tabIndex={-1} className="outline-none">
        <PageHero breadcrumb={data.breadcrumb} h1={data.h1} intro={data.lead} layout={visual.layout} visual={<Scene spec={visual.hero} className="mx-auto w-full" />}>
          <Actions wa={wa} slug={data.slug} dark />
        </PageHero>

        <ProductBody data={data} visual={visual} />

        <FaqList faqs={data.faqs} tone={visual.faqTone || 'white'} after={data.readNext && <p className="mt-8 border-t border-line pt-6 text-copy text-body"><RichText text={data.readNext} /></p>} />

        <Closing tone={endTone} heading={data.closing}><Actions wa={wa} slug={data.slug} /></Closing>
        <RelatedLinks tone={endTone} groups={[
          { title: 'Related software', items: softwareItems(data.related.software) },
          { title: 'Related projects', items: caseItems('software', slug), wide: true },
          { title: 'Industries this software fits', items: industryItems(data.related.industries) },
          { title: 'From our blog', items: posts, wide: true },
          { title: 'Where we work', items: [...locationItems(data.related.locations), { label: 'Contact AGENTiX', to: '/contact' }] },
        ]} />
      </main>
      <SiteFooter />
    </>
  )
}
