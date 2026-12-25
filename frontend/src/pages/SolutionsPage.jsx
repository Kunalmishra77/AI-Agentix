import Seo from '../components/common/Seo'
import { meta, faq, fit, compare, process, finalCta } from '../data/solutions'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import ScrollToHash from '../components/common/ScrollToHash'
import HeroBreadcrumb from '../components/common/HeroBreadcrumb'
import Section from '../components/common/Section'
import SolutionsHero from '../components/solutions/SolutionsHero'
import SolutionsFit from '../components/solutions/SolutionsFit'
import SolutionsCatalog from '../components/solutions/SolutionsCatalog'
import QuickAnswer from '../components/solution-detail/QuickAnswer'
import SolutionCompare from '../components/solution-detail/SolutionCompare'
import SolutionFaq from '../components/solution-detail/SolutionFaq'
import SolutionCta from '../components/solution-detail/SolutionCta'
import { StepLine } from '../components/solution-detail/parts'

const [task, manual, automated] = compare.cols
const difference = { heading: compare.heading, cols: [task, automated, manual], rows: compare.rows.map((r) => ({ cap: r.metric, ai: r.ai, traditional: r.manual })) }

export default function SolutionsPage() {
  return (
    <>
      <Seo title={meta.title} description={meta.description} faqs={faq.items} />
      <ScrollToHash />
      <SiteNav />
      <main id="main" tabIndex={-1} className="relative outline-none">
        <HeroBreadcrumb title={meta.title} />
        <SolutionsHero />
        <QuickAnswer quickAnswer={fit.answer} />
        <SolutionsFit />
        <SolutionsCatalog />
        <SolutionCompare compare={difference} />
        <Section tone="white" className="!pb-0">
          <h2 className="text-h2">{process.heading}</h2>
          <p className="mb-9 mt-3 text-copy text-body">{process.body}</p>
          <StepLine steps={process.steps} />
        </Section>
        <SolutionFaq faq={faq} />
        <SolutionCta cta={finalCta} />
      </main>
      <SiteFooter />
    </>
  )
}
