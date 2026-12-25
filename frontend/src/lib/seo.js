// Site identity + the list of indexable routes. Used at runtime by <Seo> and at
// build time by scripts/prerender-meta.mjs (per-route HTML + sitemap.xml).
import { meta as homeMeta } from '../data/home'
import { meta as aboutMeta } from '../data/about'
import { meta as solutionsMeta } from '../data/solutions'
import { meta as industriesMeta } from '../data/industries'
import { meta as technologyMeta } from '../data/technology'
import { meta as caseStudiesMeta } from '../data/caseStudies'
import { meta as aiStudioMeta } from '../data/aiStudio'
import { meta as contactMeta } from '../data/contact'
import { privacy, terms, refund } from '../data/legal'
import { SOLUTION_PAGES } from '../data/solutionPages'
import { INDUSTRY_PAGES } from '../data/industryPages'
import { agentIndex, getAgentPage } from '../data/agents'
import { contactInfo, footer, SOCIALS, productApp } from '../data/site'
import { SOFTWARE_PAGES, softwareIndex } from '../data/softwarePages'
import { LOCATION_PAGES } from '../data/locationPages'
import { BLOG_POSTS, blogIndex } from '../data/blog'
import { gbpReport } from '../data/gbpReport'

export const SITE_URL = 'https://ai-agentix.com'
export const SITE_NAME = 'AGENTiX'
export const DEFAULT_OG_IMAGE = '/og-default.jpg'

export const canonicalUrl = (path) => SITE_URL + (path === '/' ? '/' : path.replace(/\/+$/, ''))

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

// ---------------------------------------------------------------------------------------------
// JSON-LD builders (Task 8 / C-7). All return plain objects; <Seo>/<PageSchema> render them.
// No AggregateRating / Review / Speakable anywhere (by design).
// ---------------------------------------------------------------------------------------------
export const ORG_ID = `${SITE_URL}/#organization`
const MAP_URL = 'https://www.google.com/maps/place/AGENTiX/@28.5945938,77.0536346,17z/data=!3m1!4b1!4m6!3m5!1s0x390d1bba6cc1b833:0x806aa5c891f7ca9d!8m2!3d28.5945938!4d77.0536346!16s%2Fg%2F11_0gms5_p'

/** Organization + ProfessionalService (C-7). Rendered on every indexable page so @id references resolve. */
export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORG_ID,
    name: 'AGENTiX',
    alternateName: ['AI Agentix', 'Agentix India', 'Santure AI'],
    legalName: 'Santure AI Private Limited',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/favicon-512.png`,
    image: `${SITE_URL}/favicon-512.png`,
    description: 'Software company in Dwarka, New Delhi, building AI agents, CRM and custom software for businesses across India.',
    telephone: '+919182343956',
    email: 'aiagentix2025@gmail.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'T-1, Pankaj Arcade, 3rd Floor, Plot No. 16, Sector 5, Dwarka',
      addressLocality: 'New Delhi',
      addressRegion: 'Delhi',
      postalCode: '110075',
      addressCountry: 'IN',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 28.5945938, longitude: 77.0536346 },
    hasMap: MAP_URL,
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '10:00',
      closes: '19:00',
    }],
    areaServed: [
      { '@type': 'Country', name: 'India' },
      { '@type': 'Place', name: 'Dwarka' },
      { '@type': 'Place', name: 'West Delhi' },
      { '@type': 'City', name: 'New Delhi' },
      { '@type': 'City', name: 'Gurugram' },
      { '@type': 'City', name: 'Noida' },
    ],
    contactPoint: [{
      '@type': 'ContactPoint',
      telephone: '+919217167347',
      contactType: 'sales',
      areaServed: 'IN',
      availableLanguage: ['en', 'hi'],
    }, {
      '@type': 'ContactPoint',
      email: contactInfo.supportEmail,
      contactType: 'customer support',
      areaServed: 'IN',
      availableLanguage: ['en', 'hi'],
    }],
    // Same list as the footer icons (SOCIALS in data/site.js) + the Google Maps listing.
    sameAs: [...SOCIALS.map((x) => x.href), MAP_URL],
  }
}

/** WebSite node (home page only), tied to the Organization by @id. */
export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: 'AGENTiX',
    inLanguage: 'en-IN',
    publisher: { '@id': ORG_ID },
  }
}

/** The product app (separate domain, same brand). No price / offers by design (DEV-TASKS P1-5). */
export function softwareApplicationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'AGENTiX',
    url: productApp.href,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    publisher: { '@id': ORG_ID },
  }
}

/** Service (software / solution pages). provider is a reference to the Organization @id. */
export function serviceJsonLd({ name, description, path }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: canonicalUrl(path),
    provider: { '@id': ORG_ID },
    areaServed: { '@type': 'Country', name: 'India' },
  }
}

/** BreadcrumbList. items = [{ name, path }] in order, Home first. */
export function breadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: canonicalUrl(it.path) })),
  }
}

/** FAQPage. faqs = [{ q, a }] - must be the FAQ text that is visible on the page. */
export function faqJsonLd(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
}

/** BlogPosting. post = { title, description, path, datePublished, dateModified?, author?, image? } */
export function blogPostingJsonLd(post) {
  const img = post.image || DEFAULT_OG_IMAGE
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${canonicalUrl(post.path)}#post`,
    headline: post.title,
    description: post.description,
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl(post.path) },
    url: canonicalUrl(post.path),
    image: img.startsWith('http') ? img : SITE_URL + img,
    datePublished: post.datePublished,
    dateModified: post.dateModified || post.datePublished,
    inLanguage: 'en-IN',
    author: { '@type': 'Organization', name: post.author || 'AGENTiX Team', url: `${SITE_URL}/` },
    publisher: { '@id': ORG_ID },
  }
}

// Parent crumbs for nested routes. Only list parents whose index page really exists.
const BREADCRUMB_PARENTS = {
  solutions: { name: 'Solutions', path: '/solutions' },
  industries: { name: 'Industries', path: '/industries' },
  technology: { name: 'Technology', path: '/technology' },
  software: { name: 'Software', path: '/software' },
  blog: { name: 'Blog', path: '/blog' },
}
/** Short label from a page title: "CRM & Lead Management Software in India | AGENTiX" -> "CRM & Lead Management Software in India". */
export const shortTitle = (t = '') => t.split(/\s+[|—–-]\s+/)[0].trim()

/** Home > (parent) > this page, derived from the URL path. Returns [] for the home page. */
export function autoBreadcrumb(pathname, title) {
  const clean = pathname.replace(/\/+$/, '') || '/'
  if (clean === '/') return []
  const parts = clean.split('/').filter(Boolean)
  const crumbs = [{ name: 'Home', path: '/' }]
  const parent = parts.length > 1 ? BREADCRUMB_PARENTS[parts[0]] : null
  if (parent) crumbs.push(parent)
  crumbs.push({ name: shortTitle(title), path: clean })
  return crumbs
}
