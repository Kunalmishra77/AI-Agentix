import Seo from '../components/common/Seo'
import { meta } from '../data/about'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import ScrollProgress from '../components/common/ScrollProgress'
import ScrollToHash from '../components/common/ScrollToHash'
import AboutHero from '../components/about/AboutHero'
import AboutMission from '../components/about/AboutMission'
import AboutJourney from '../components/about/AboutJourney'
import AboutValues from '../components/about/AboutValues'
import AboutLeadership from '../components/about/AboutLeadership'
import AboutDifferent from '../components/about/AboutDifferent'
import AboutCompare from '../components/about/AboutCompare'
import AboutFinalCta from '../components/about/AboutFinalCta'
import HeroBreadcrumb from '../components/common/HeroBreadcrumb'

export default function AboutPage() {
  return (
    <>
      <Seo title={meta.title} description={meta.description} />
      <ScrollProgress />
      <ScrollToHash />
      <SiteNav />
      <main id="main" tabIndex={-1} className="relative outline-none">
        <HeroBreadcrumb title={meta.title} />
        <AboutHero />
        <AboutMission />
        <AboutJourney />
        <AboutValues />
        <AboutLeadership />
        <AboutDifferent />
        <AboutCompare />
        <AboutFinalCta />
      </main>
      <SiteFooter />
    </>
  )
}
