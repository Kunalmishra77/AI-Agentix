import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'
import {
  SITE_NAME, DEFAULT_OG_IMAGE, SITE_URL, canonicalUrl,
  organizationJsonLd, organizationRefJsonLd, websiteJsonLd, serviceJsonLd, breadcrumbJsonLd, faqJsonLd, blogPostingJsonLd, autoBreadcrumb,
} from '../../lib/seo'

// JSON.stringify + escape "<" so a "</script>" inside text can never close the tag.
const ld = (obj) => JSON.stringify(obj).replace(/</g, '\\u003c')
const FULL_ORG_PAGES = ['/', '/contact', '/about']

/**
 * Builds the JSON-LD objects for a page. Shared by <Seo> and <PageSchema>.
 *  - org        : true -> full Organization + ProfessionalService (always on Home, Contact, About);
 *                 'ref' -> short Organization node (default on other indexable pages)
 *  - breadcrumb : undefined = auto from the URL (inner pages), array = [{name,path}], false = none
 *  - service    : true | { name, description } -> Service (software / solution pages)
 *  - faqs       : [{ q, a }] - only pass FAQ text that is visible on the page -> FAQPage
 *  - article    : { datePublished, dateModified?, author?, image? } -> BlogPosting
 *  - jsonLd     : any extra object(s)
 * Never emits AggregateRating / Review / Speakable.
 */
export function buildSchemas({ pathname, title, description, org, breadcrumb, service, faqs, article, jsonLd, noindex }) {
  const out = []
  if (org === true || FULL_ORG_PAGES.includes(pathname)) out.push(organizationJsonLd())
  else if (org === 'ref') out.push(organizationRefJsonLd())
  if (pathname === '/' && org) out.push(websiteJsonLd())
  if (!noindex) {
    const crumbs = breadcrumb === false ? [] : (breadcrumb || autoBreadcrumb(pathname, title))
    if (crumbs.length > 1) out.push(breadcrumbJsonLd(crumbs))
    if (service) {
      const s = service === true ? {} : service
      out.push(serviceJsonLd({ name: s.name || (title || '').split(/\s+[|—–]\s+/)[0], description: s.description || description, path: pathname }))
    }
    if (faqs && faqs.length) out.push(faqJsonLd(faqs))
    if (article) out.push(blogPostingJsonLd({ title: article.headline || (title || '').split(/\s+[|—–]\s+/)[0], description, path: pathname, ...article }))
  }
  if (jsonLd) out.push(...(Array.isArray(jsonLd) ? jsonLd : [jsonLd]))
  return out
}

/**
 * Standalone JSON-LD for a page (use when a page needs schema but not the meta tags,
 * e.g. a nested section that owns its FAQ list). Props as in buildSchemas.
 */
export function PageSchema(props) {
  const { pathname } = useLocation()
  const schemas = buildSchemas({ pathname, ...props })
  if (!schemas.length) return null
  return (
    <Helmet>
      {schemas.map((s, i) => <script key={i} type="application/ld+json">{ld(s)}</script>)}
    </Helmet>
  )
}

/** Per-page title, description, canonical, Open Graph, Twitter tags and JSON-LD (AGX-005, Task 6/8). */
export default function Seo({
  title, description, image = DEFAULT_OG_IMAGE, noindex = false, ogType,
  org = false, breadcrumb, service, faqs, article, jsonLd,
}) {
  const { pathname } = useLocation()
  const url = canonicalUrl(pathname)
  const img = image.startsWith('http') ? image : SITE_URL + image
  const schemas = buildSchemas({ pathname, title, description, org: org || (noindex ? false : 'ref'), breadcrumb, service, faqs, article, jsonLd, noindex })
  return (
    <Helmet>
      <title>{title}</title>
      {description && <meta name="description" content={description} />}
      {noindex ? <meta name="robots" content="noindex" /> : <link rel="canonical" href={url} />}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content={ogType || (article ? 'article' : 'website')} />
      <meta property="og:title" content={title} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:url" content={url} />
      <meta property="og:image" content={img} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      {description && <meta name="twitter:description" content={description} />}
      <meta name="twitter:image" content={img} />
      {schemas.map((s, i) => <script key={i} type="application/ld+json">{ld(s)}</script>)}
    </Helmet>
  )
}
