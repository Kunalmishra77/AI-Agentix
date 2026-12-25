// Site identity + JSON-LD builders, used at runtime by <Seo>. It loads on every page, so keep
// page data out of it. The route list for the build is in seoRoutes.js.
import { contactInfo, SOCIALS, productApp } from '../data/site'
import { leadership } from '../data/leadership'

export const SITE_URL = 'https://ai-agentix.com'
export const SITE_NAME = 'AGENTiX'
export const DEFAULT_OG_IMAGE = '/og-default.jpg'

export const canonicalUrl = (path) => SITE_URL + (path === '/' ? '/' : path.replace(/\/+$/, ''))

// ---------------------------------------------------------------------------------------------
// JSON-LD builders (Task 8 / C-7). All return plain objects; <Seo>/<PageSchema> render them.
// No AggregateRating / Review / Speakable anywhere (by design).
// ---------------------------------------------------------------------------------------------
export const ORG_ID = `${SITE_URL}/#organization`
const MAP_URL = 'https://www.google.com/maps/place/AGENTiX/@28.5945938,77.0536346,17z/data=!3m1!4b1!4m6!3m5!1s0x390d1bba6cc1b833:0x806aa5c891f7ca9d!8m2!3d28.5945938!4d77.0536346!16s%2Fg%2F11_0gms5_p'

// What the company is about, tied to the pages that explain each topic (entity signals).
const KNOWS_ABOUT = ['WhatsApp CRM', 'WhatsApp AI agent', 'AI voice agent', 'WhatsApp Business Platform', 'Instagram automation', 'Business process automation', 'Custom software development']

/**
 * Short Organization node for inner pages, so that provider / publisher references to ORG_ID
 * resolve on the page itself. The full node stays on Home, Contact and About.
 */
export function organizationRefJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'AGENTiX',
    legalName: 'Santure AI Private Limited',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/favicon-512.png`,
  }
}

/** Organization + ProfessionalService (C-7). Rendered on Home, Contact and About. */
export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORG_ID,
    name: 'AGENTiX',
    alternateName: ['AI Agentix', 'Santure AI'],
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
    knowsAbout: KNOWS_ABOUT,
    founder: leadership.members.filter((x) => /founder/i.test(x.role)).map((x) => ({ '@type': 'Person', name: x.name, jobTitle: x.role })),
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
  'case-studies': { name: 'Case Studies', path: '/case-studies' },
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
