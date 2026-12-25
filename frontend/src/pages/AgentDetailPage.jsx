import { useParams } from 'react-router-dom'
import NotFoundPage from './NotFoundPage'
import Seo from '../components/common/Seo'
import { getAgentPage, agentIndex } from '../data/agents'
import { AGENT_VISUALS } from '../data/agentVisuals'
import { whatsappLink } from '../data/site'
import { autoBreadcrumb } from '../lib/seo'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import ScrollToHash from '../components/common/ScrollToHash'
import Scene from '../components/seo-pages/Scene'
import { PageHero, FaqList } from '../components/seo-pages/PageParts'
import { Actions } from '../components/seo-pages/ProductParts'
import TopHero from '../components/technology/TopHero'
import CompanyCta from '../components/about/CompanyCta'
import { AgentAnswer, AgentFlow, AgentWork, AgentDecides, AgentStack, OtherAgents, lower } from '../components/agent-detail/AgentSections'

export default function AgentDetailPage() {
  const { slug } = useParams()
  const agent = getAgentPage(slug)

  // Unknown agents fall back to the not found page.
  if (!agent) return <NotFoundPage />

  const v = AGENT_VISUALS[slug]
  const name = lower(agent.name)
  const wa = whatsappLink(`Hi AGENTiX, I would like to know about the AI ${name}.`)
  const hero = {
    breadcrumb: autoBreadcrumb(`/technology/${slug}`, agent.meta.title), h1: agent.headline, intro: agent.desc,
    visual: <Scene spec={v.hero} className="mx-auto w-full" />,
  }

  return (
    <>
      <Seo title={agent.meta.title} description={agent.meta.description} faqs={agent.faq} />
      <ScrollToHash />
      <SiteNav />
      <main id="main" tabIndex={-1} className="outline-none">
        {v.layout === 'top'
          ? <TopHero {...hero} wa={wa} />
          : <PageHero {...hero} layout={v.layout}><div className="flex flex-wrap gap-2 max-sm:w-full"><Actions wa={wa} dark /></div></PageHero>}
        <AgentAnswer agent={agent} />
        <AgentFlow agent={agent} people={v.people} />
        <AgentWork agent={agent} scene={v.scene} flip={v.layout === 'split'} />
        <AgentDecides decides={v.decides} />
        <AgentStack agent={agent} />
        <FaqList faqs={agent.faq} tone="alt" heading={`Questions about the ${name}`} />
        <CompanyCta heading={`See the ${name} with your own work`} wa={wa}
          body="Book a free demo. We look at how the work is done today and tell you what the agent should take on first, and what it should not." />
        <OtherAgents agents={agentIndex.filter((a) => a.slug !== slug)} />
      </main>
      <SiteFooter />
    </>
  )
}
