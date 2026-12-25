import Seo from '../components/common/Seo'
import { meta, finalCta } from '../data/about'
import { whatsappLink } from '../data/site'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import ScrollToHash from '../components/common/ScrollToHash'
import HeroBreadcrumb from '../components/common/HeroBreadcrumb'
import Founders from '../components/about/Founders'
import { Mission, Beliefs, Today, Checks, Glance } from '../components/about/AboutSections'
import CompanyCta from '../components/about/CompanyCta'

export default function AboutPage() {
  return (
    <>
      <Seo title={meta.title} description={meta.description} />
      <ScrollToHash />
      <SiteNav tone="light" />
      <main id="main" tabIndex={-1} className="relative outline-none">
        <HeroBreadcrumb title={meta.title} tone="light" />
        <Founders />
        <Mission />
        <Beliefs />
        <Today />
        <Checks />
        <Glance />
        <CompanyCta {...finalCta} tone="alt" wa={whatsappLink('Hi AGENTiX, I would like to discuss my business process.')} />
      </main>
      <SiteFooter />
    </>
  )
}
