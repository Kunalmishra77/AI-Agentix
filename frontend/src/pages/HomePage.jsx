import Seo from '../components/common/Seo'
import { softwareApplicationJsonLd } from '../lib/seo'
import { meta, faqs as homeFaqs } from '../data/home'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import '../components/home/home.css'
import Hero from '../components/home/Hero'
import EnquiryStory from '../components/home/EnquiryStory'
import TrustStrip from '../components/home/TrustStrip'
import Products from '../components/home/Products'
import Work from '../components/home/Work'
import Industries from '../components/home/Industries'
import ProjectSteps from '../components/home/ProjectSteps'
import Questions from '../components/home/Questions'
import FirstMessage from '../components/home/FirstMessage'

export default function HomePage() {
  return (
    <>
      <Seo title={meta.title} description={meta.description} org faqs={homeFaqs} jsonLd={softwareApplicationJsonLd()} />
      <SiteNav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <EnquiryStory />
        <TrustStrip />
        <Products />
        <Work />
        <Industries />
        <ProjectSteps />
        <Questions />
        <FirstMessage />
      </main>
      <SiteFooter />
    </>
  )
}
