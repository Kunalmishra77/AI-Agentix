import Seo from '../components/common/Seo'
import { meta, hero, finalCta } from '../data/aiStudio'
import { whatsappLink } from '../data/site'
import { autoBreadcrumb } from '../lib/seo'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import ScrollToHash from '../components/common/ScrollToHash'
import Scene from '../components/seo-pages/Scene'
import { PageHero } from '../components/seo-pages/PageParts'
import { Actions } from '../components/seo-pages/ProductParts'
import CompanyCta from '../components/about/CompanyCta'
import { HERO_SCENE, StudioShown, StudioApproval, StudioFormats, StudioChannels } from '../components/ai-studio/StudioSections'

const wa = whatsappLink('Hi AGENTiX, I would like to know about AI Studio.')

export default function AIStudioPage() {
  return (
    <>
      <Seo title={meta.title} description={meta.description} />
      <ScrollToHash />
      <SiteNav />
      <main id="main" tabIndex={-1} className="outline-none">
        <PageHero breadcrumb={autoBreadcrumb('/ai-studio', meta.title)} h1={hero.heading} intro={hero.body} visual={<Scene spec={HERO_SCENE} />}>
          <div className="flex flex-wrap gap-2 max-sm:w-full"><Actions wa={wa} dark /></div>
        </PageHero>
        <StudioShown />
        <StudioApproval />
        <StudioFormats />
        <StudioChannels />
        <CompanyCta id="packages" {...finalCta} wa={wa} />
      </main>
      <SiteFooter />
    </>
  )
}
