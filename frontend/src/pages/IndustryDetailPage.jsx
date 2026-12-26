import { useParams } from 'react-router-dom'
import NotFoundPage from './NotFoundPage'
import Seo from '../components/common/Seo'
import { getIndustryPage } from '../data/industryPages'
import { RelatedLinks } from '../components/seo-pages/PageParts'
import { caseItems } from '../components/seo-pages/caseItems'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import ScrollToHash from '../components/common/ScrollToHash'
import HeroBreadcrumb from '../components/common/HeroBreadcrumb'
import QuickAnswer from '../components/solution-detail/QuickAnswer'
import IndustryHero from '../components/industry-detail/IndustryHero'
import IndustryDay from '../components/industry-detail/IndustryDay'
import IndustryModules from '../components/industry-detail/IndustryModules'
import IndustryTrust from '../components/industry-detail/IndustryTrust'
import IndustryQuestions from '../components/industry-detail/IndustryQuestions'
import IndustryCta from '../components/industry-detail/IndustryCta'
import { INDUSTRY_SCENES } from '../components/industry-detail/industryScenes'

export default function IndustryDetailPage() {
  const { slug } = useParams()
  const data = getIndustryPage(slug)

  // Unknown slugs show the 404 page.
  if (!data) return <NotFoundPage />
  const scenes = INDUSTRY_SCENES[slug]

  return (
    <>
      <Seo title={data.meta.title} description={data.meta.description} faqs={data.faq.items} />
      <ScrollToHash />
      <SiteNav />
      <main id="main" tabIndex={-1} className="relative outline-none" key={slug}>
        <HeroBreadcrumb title={data.meta.title} />
        <IndustryHero hero={data.hero} scene={scenes.hero} />
        <QuickAnswer quickAnswer={data.quickAnswer} layout="wide" />
        <IndustryDay day={scenes.day} />
        <IndustryModules solutions={data.solutions} scenes={scenes.modules} />
        <IndustryTrust compliance={data.compliance} scope={data.scope} />
        <IndustryQuestions data={data} />
        <IndustryCta cta={data.cta} />
        <RelatedLinks groups={[{ title: 'Related projects', items: caseItems('industries', slug), wide: true }]} />
      </main>
      <SiteFooter />
    </>
  )
}
