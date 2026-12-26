import { useParams } from 'react-router-dom'
import NotFoundPage from './NotFoundPage'
import Seo from '../components/common/Seo'
import { getSolutionPage } from '../data/solutionPages'
import { RelatedLinks } from '../components/seo-pages/PageParts'
import { caseItems } from '../components/seo-pages/caseItems'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import ScrollToHash from '../components/common/ScrollToHash'
import HeroBreadcrumb from '../components/common/HeroBreadcrumb'
import SolutionHero from '../components/solution-detail/SolutionHero'
import QuickAnswer from '../components/solution-detail/QuickAnswer'
import SolutionCapabilities from '../components/solution-detail/SolutionCapabilities'
import SolutionSignature from '../components/solution-detail/SolutionSignature'
import SolutionCompare from '../components/solution-detail/SolutionCompare'
import SolutionNotes from '../components/solution-detail/SolutionNotes'
import SolutionFaq from '../components/solution-detail/SolutionFaq'
import SolutionCta from '../components/solution-detail/SolutionCta'
import { SOLUTION_SCENES } from '../components/solution-detail/solutionScenes'

export default function SolutionDetailPage() {
  const { slug } = useParams()
  const data = getSolutionPage(slug)

  // Unknown slugs show the 404 page (AGX-005).
  if (!data) return <NotFoundPage />
  const scenes = SOLUTION_SCENES[slug]
  // Calculators sit on white; the chat, plant board and hospital day are the page's one dark band.
  const light = data.signature.type === 'calculator'

  return (
    <>
      <Seo title={data.meta.title} description={data.meta.description} service faqs={data.faq.items} />
      <ScrollToHash />
      <SiteNav />
      <main id="main" tabIndex={-1} className="relative outline-none" key={slug}>
        <HeroBreadcrumb title={data.meta.title} />
        <SolutionHero hero={data.hero} flow={scenes.hero} />
        <QuickAnswer quickAnswer={data.quickAnswer} />
        <SolutionCapabilities capabilities={data.capabilities} scenes={scenes.items} process={data.process} />
        <SolutionCompare compare={data.compare} />
        <SolutionSignature signature={data.signature} />
        <SolutionNotes scope={data.scope} integrations={data.integrations} tone={light ? 'alt' : 'white'} />
        <SolutionFaq faq={data.faq} tone={light ? 'white' : 'alt'} />
        <SolutionCta cta={data.cta} tone={light ? 'alt' : 'white'} />
        <RelatedLinks tone={light ? 'alt' : 'white'} groups={[{ title: 'Related projects', items: caseItems('solutions', slug), wide: true }]} />
      </main>
      <SiteFooter />
    </>
  )
}
