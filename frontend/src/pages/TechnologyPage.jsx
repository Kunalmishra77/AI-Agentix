import Seo from '../components/common/Seo'
import { meta, quickAnswer, faq } from '../data/technology'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import ScrollProgress from '../components/common/ScrollProgress'
import TechHero from '../components/technology/TechHero'
import TechAgents from '../components/technology/TechAgents'
import TechStack from '../components/technology/TechStack'
import TechIntegrations from '../components/technology/TechIntegrations'
import TechSecurity from '../components/technology/TechSecurity'
import TechCta from '../components/technology/TechCta'
import QuickAnswer from '../components/solution-detail/QuickAnswer'
import SolutionFaq from '../components/solution-detail/SolutionFaq'
import HeroBreadcrumb from '../components/common/HeroBreadcrumb'

export default function TechnologyPage() {
  return (
    <>
      <Seo title={meta.title} description={meta.description} faqs={faq.items} />
      <ScrollProgress />
      <SiteNav />
      <main id="main" tabIndex={-1} className="relative outline-none">
        <HeroBreadcrumb title={meta.title} />
        <TechHero />
        <QuickAnswer quickAnswer={quickAnswer} tone="alt" />
        <TechAgents />
        <TechStack />
        <TechIntegrations />
        <TechSecurity />
        <SolutionFaq faq={faq} />
        <TechCta />
      </main>
      <SiteFooter />
    </>
  )
}
