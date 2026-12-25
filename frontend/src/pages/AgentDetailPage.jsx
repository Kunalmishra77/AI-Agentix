import { useParams } from 'react-router-dom'
import NotFoundPage from './NotFoundPage'
import Seo from '../components/common/Seo'
import { getAgentPage, agentIndex } from '../data/agents'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import ScrollProgress from '../components/common/ScrollProgress'
import ScrollToHash from '../components/common/ScrollToHash'
import AgentHero from '../components/agent-detail/AgentHero'
import QuickAnswer from '../components/solution-detail/QuickAnswer'
import AgentPipeline from '../components/agent-detail/AgentPipeline'
import AgentCapabilities from '../components/agent-detail/AgentCapabilities'
import AgentStack from '../components/agent-detail/AgentStack'
import AgentIntegrations from '../components/agent-detail/AgentIntegrations'
import AgentFaq from '../components/agent-detail/AgentFaq'
import AgentFleetNav from '../components/agent-detail/AgentFleetNav'
import AgentCta from '../components/agent-detail/AgentCta'
import HeroBreadcrumb from '../components/common/HeroBreadcrumb'

export default function AgentDetailPage() {
  const { slug } = useParams()
  const agent = getAgentPage(slug)

  // Unknown agents fall back to the Technology page.
  if (!agent) return <NotFoundPage />

  const index = agentIndex.findIndex((a) => a.slug === slug)

  return (
    <>
      <Seo title={agent.meta.title} description={agent.meta.description} faqs={agent.faq} />
      <ScrollProgress />
      <ScrollToHash />
      <SiteNav />
      <main id="main" tabIndex={-1} className="relative outline-none">
        <HeroBreadcrumb title={agent.meta.title} />
        {/* Tone rhythm: only the hero is dark, everything else alternates white/alt. */}
        <AgentHero agent={agent} index={index} total={agentIndex.length} />
        <QuickAnswer quickAnswer={agent.quickAnswer} tone="alt" />
        <AgentPipeline agent={agent} />
        <AgentCapabilities agent={agent} />
        <AgentStack agent={agent} />
        <AgentIntegrations agent={agent} />
        <AgentFaq agent={agent} />
        <AgentFleetNav currentSlug={slug} />
        <AgentCta agent={agent} />
      </main>
      <SiteFooter />
    </>
  )
}
