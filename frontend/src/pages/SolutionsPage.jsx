import Seo from '../components/common/Seo'
import { meta, faq } from '../data/solutions'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import ScrollProgress from '../components/common/ScrollProgress'
import ScrollToHash from '../components/common/ScrollToHash'
import SolutionsHero from '../components/solutions/SolutionsHero'
import SolutionsFit from '../components/solutions/SolutionsFit'
import SolutionsCatalog from '../components/solutions/SolutionsCatalog'
import SolutionsDemo from '../components/solutions/SolutionsDemo'
import SolutionsProcess from '../components/solutions/SolutionsProcess'
import SolutionsCompare from '../components/solutions/SolutionsCompare'
import SolutionsFinalCta from '../components/solutions/SolutionsFinalCta'
import SolutionFaq from '../components/solution-detail/SolutionFaq'
import HeroBreadcrumb from '../components/common/HeroBreadcrumb'

export default function SolutionsPage() {
  return (
    <>
      <Seo title={meta.title} description={meta.description} faqs={faq.items} />
      <ScrollProgress />
      <ScrollToHash />
      <SiteNav />
      <main id="main" tabIndex={-1} className="relative outline-none">
        <HeroBreadcrumb title={meta.title} />
        <SolutionsHero />
        <SolutionsFit />
        <SolutionsCatalog />
        <SolutionsDemo />
        <SolutionsProcess />
        <SolutionsCompare />
        <SolutionFaq faq={faq} />
        <SolutionsFinalCta />
      </main>
      <SiteFooter />
    </>
  )
}
