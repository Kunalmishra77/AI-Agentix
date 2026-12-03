import Seo from '../components/common/Seo'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import { PageHero, LinkCards, softwareItems, locationItems } from '../components/seo-pages/PageParts'
import { softwareIndex, SOFTWARE_LIST } from '../data/softwarePages'
import { LOCATION_LIST } from '../data/locationPages'

export default function SoftwareIndexPage() {
  return (
    <>
      <Seo title={softwareIndex.meta.title} description={softwareIndex.meta.description} />
      <SiteNav />
      <main id="main" tabIndex={-1} className="outline-none">
        <PageHero breadcrumb={softwareIndex.breadcrumb} h1={softwareIndex.h1} intro={softwareIndex.intro} />
        <LinkCards tone="white" heading="Our software" items={softwareItems(SOFTWARE_LIST.map((p) => p.slug))} />
        <LinkCards tone="alt" heading="Where we work" intro="Our office is in Dwarka, New Delhi. We serve businesses across India." items={locationItems(LOCATION_LIST.map((p) => p.slug))} />
      </main>
      <SiteFooter />
    </>
  )
}
