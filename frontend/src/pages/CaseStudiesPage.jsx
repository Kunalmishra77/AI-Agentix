import Seo from '../components/common/Seo'
import { meta, CASE_STUDY_LIST } from '../data/caseStudies'
import { canonicalUrl } from '../lib/seo'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import HeroBreadcrumb from '../components/common/HeroBreadcrumb'
import WorkIndex from '../components/case-studies/WorkIndex'
import WorkCta from '../components/case-studies/WorkCta'

const crumbs = [{ name: 'Home', path: '/' }, { name: 'Case Studies', path: '/case-studies' }]
const itemList = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'AGENTiX case studies',
  itemListElement: CASE_STUDY_LIST.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, url: canonicalUrl(c.path) })),
}

export default function CaseStudiesPage() {
  return (
    <>
      <Seo title={meta.title} description={meta.description} breadcrumb={crumbs} jsonLd={itemList} />
      <SiteNav />
      <main id="main" tabIndex={-1} className="relative outline-none">
        <HeroBreadcrumb crumbs={crumbs} />
        <WorkIndex />
        <WorkCta />
      </main>
      <SiteFooter />
    </>
  )
}
