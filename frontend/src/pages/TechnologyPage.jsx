import Seo from '../components/common/Seo'
import { meta, hero, faq, finalCta } from '../data/technology'
import { whatsappLink } from '../data/site'
import { autoBreadcrumb } from '../lib/seo'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import Scene from '../components/seo-pages/Scene'
import { FaqList } from '../components/seo-pages/PageParts'
import TopHero from '../components/technology/TopHero'
import CompanyCta from '../components/about/CompanyCta'
import { HERO_FLOW, TechAnswer, TechAgents, TechSecurity, TechStack } from '../components/technology/TechSections'

const wa = whatsappLink('Hi AGENTiX, I have a technical question about your AI agents.')

export default function TechnologyPage() {
  return (
    <>
      <Seo title={meta.title} description={meta.description} faqs={faq.items} />
      <SiteNav />
      <main id="main" tabIndex={-1} className="outline-none">
        <TopHero breadcrumb={autoBreadcrumb('/technology', meta.title)} h1={hero.heading} intro={hero.body} visual={<Scene spec={HERO_FLOW} />} wa={wa} />
        <TechAnswer />
        <TechAgents />
        <TechStack />
        <TechSecurity />
        <FaqList faqs={faq.items} heading={faq.heading} />
        <CompanyCta {...finalCta} tone="alt" wa={wa} />
      </main>
      <SiteFooter />
    </>
  )
}
