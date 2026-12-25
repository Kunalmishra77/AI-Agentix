// Build-time only: the list of indexable routes for scripts/prerender-meta.mjs (per-route HTML + sitemap.xml).
// It imports every page's data, so never import it from browser code: that puts all page text in the main bundle.
import { meta as homeMeta } from '../data/home'
import { meta as aboutMeta } from '../data/about'
import { meta as solutionsMeta } from '../data/solutions'
import { meta as industriesMeta } from '../data/industries'
import { meta as technologyMeta } from '../data/technology'
import { meta as caseStudiesMeta, CASE_STUDY_LIST } from '../data/caseStudies'
import { meta as aiStudioMeta } from '../data/aiStudio'
import { meta as contactMeta } from '../data/contact'
import { privacy, terms, refund } from '../data/legal'
import { SOLUTION_PAGES } from '../data/solutionPages'
import { INDUSTRY_PAGES } from '../data/industryPages'
import { agentIndex, getAgentPage } from '../data/agents'
import { SOFTWARE_PAGES, softwareIndex } from '../data/softwarePages'
import { LOCATION_PAGES } from '../data/locationPages'
import { BLOG_POSTS, blogIndex } from '../data/blog'
import { gbpReport } from '../data/gbpReport'

export function indexableRoutes() {
  const page = (path, m, priority = '0.7') => ({ path, title: m.title, description: m.description, priority })
  return [
    page('/', homeMeta, '1.0'),
    page('/about', aboutMeta, '0.8'),
    page('/solutions', solutionsMeta, '0.9'),
    ...Object.entries(SOLUTION_PAGES).map(([slug, d]) => page(`/solutions/${slug}`, d.meta, '0.8')),
    page('/industries', industriesMeta, '0.9'),
    ...Object.entries(INDUSTRY_PAGES).map(([slug, d]) => page(`/industries/${slug}`, d.meta, '0.8')),
    page('/technology', technologyMeta, '0.8'),
    ...agentIndex.map((a) => page(`/technology/${a.slug}`, getAgentPage(a.slug).meta, '0.6')),
    page('/case-studies', caseStudiesMeta, '0.8'),
    ...CASE_STUDY_LIST.map((c) => page(`/case-studies/${c.slug}`, c.meta, '0.7')),
    page('/ai-studio', aiStudioMeta, '0.7'),
    page('/contact', contactMeta, '0.9'),
    page('/software', softwareIndex.meta, '0.8'),
    ...Object.entries(SOFTWARE_PAGES).map(([slug, d]) => page(`/software/${slug}`, d.meta, '0.9')),
    ...Object.entries(LOCATION_PAGES).filter(([, d]) => !d.noindex).map(([slug, d]) => page(`/locations/${slug}`, d.meta, '0.7')),
    page(gbpReport.path, gbpReport.meta, '0.6'),
    page('/blog', blogIndex.meta, '0.6'),
    ...Object.entries(BLOG_POSTS).map(([slug, d]) => page(`/blog/${slug}`, d.meta, '0.6')),
    page('/privacy', privacy.meta, '0.3'),
    page('/terms', terms.meta, '0.3'),
    page('/refund', refund.meta, '0.3'),
  ]
}
