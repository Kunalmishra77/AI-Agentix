import Seo from '../components/common/Seo'
import { softwareApplicationJsonLd } from '../lib/seo'
import { meta, faqs as homeFaqs } from '../data/home'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import ScrollProgress from '../components/common/ScrollProgress'
import Hero from '../components/home/Hero'
import PlatformMarquee from '../components/home/PlatformMarquee'
import ProblemSection from '../components/home/ProblemSection'
import Capabilities from '../components/home/Capabilities'
import TrackRecord from '../components/home/TrackRecord'
import HowItWorks from '../components/home/HowItWorks'
import Solutions from '../components/home/Solutions'
import Industries from '../components/home/Industries'
import CaseStudies from '../components/home/CaseStudies'
import WhyUs from '../components/home/WhyUs'
import Testimonials from '../components/home/Testimonials'
import RoiCase from '../components/home/RoiCase'
import FinalCta from '../components/home/FinalCta'
import { OurSoftware, OfficeAndFaqs } from '../components/home/HomeSeoSections'

export default function HomePage() {
  return (
    <>
      <Seo title={meta.title} description={meta.description} org faqs={homeFaqs} jsonLd={softwareApplicationJsonLd()} />
      <ScrollProgress />
      <SiteNav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <PlatformMarquee />
        <OurSoftware />
        <ProblemSection />
        <Capabilities />
        <TrackRecord />
        <HowItWorks />
        <Solutions />
        <Industries />
        <CaseStudies />
        <WhyUs />
        <Testimonials />
        <RoiCase />
        <OfficeAndFaqs />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  )
}
