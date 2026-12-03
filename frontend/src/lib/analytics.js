// Consent-aware Google tags (AGX-003): Google Tag Manager (public/agx-tags.js, loaded in
// <head> with consent defaults) plus optional direct GA4 / Google Ads tags below. Nothing loads until the visitor accepts
// analytics cookies; the choice is remembered in this browser and can be changed from the
// footer ("Cookie settings"). Uses Google Consent Mode v2: everything denied by default.
// Events never include personal data.
import { analytics } from '../data/site'

const STORE = 'agx_consent'
export const CONSENT_EVENT = 'agx:consent-open'
export const gtmEnabled = () => !!(typeof window !== 'undefined' && window.agxTags?.gtm?.length)
// No window = server prerender: GTM is always configured for this site, so render the same markup the browser will (hydration-safe).
export const analyticsEnabled = () => typeof window === 'undefined' || !!(analytics.ga4Id || analytics.googleAdsId || gtmEnabled())
// Advertising choice is always offered (Privacy Policy documents Google Ads cookies).
export const adCookiesUsed = () => !!(analytics.googleAdsId || analytics.adCookies)
export const adsEnabled = () => !!(analytics.googleAdsId && analytics.googleAdsLeadLabel)

export function getConsent() {
  try { return JSON.parse(localStorage.getItem(STORE) || 'null') } catch { return null }
}

// One gtag.js for both GA4 and Google Ads. Consent Mode v2: everything denied by default;
// each choice (analytics, ads) grants its own signals; ad_personalization follows the ads choice.
let base = false
function ensureGtag(id) {
  if (base) return
  base = true
  window.dataLayer = window.dataLayer || []
  if (typeof window.gtag !== 'function') window.gtag = function gtag() { window.dataLayer.push(arguments) } // eslint-disable-line prefer-rest-params
  // agx-tags.js already set the consent defaults (from the saved choice) before GTM loaded
  if (!window.agxConsentDefaultSet) {
    window.gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' })
    if (getConsent()) grant()
  }
  window.gtag('js', new Date())
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
  document.head.appendChild(s)
}
// Pushes the saved choice to Google Consent Mode v2 immediately (no reload needed).
export function applyConsent(c) {
  window.dataLayer = window.dataLayer || []
  if (typeof window.gtag !== 'function') window.gtag = function gtag() { window.dataLayer.push(arguments) } // eslint-disable-line prefer-rest-params
  window.gtag('consent', 'update', {
    analytics_storage: c.analytics ? 'granted' : 'denied',
    ad_storage: c.ads ? 'granted' : 'denied',
    ad_user_data: c.ads ? 'granted' : 'denied',
    ad_personalization: c.ads ? 'granted' : 'denied',
  })
}
const grant = () => applyConsent(getConsent() || { analytics: true, ads: false })

let gaLoaded = false
function loadGa() {
  if (gaLoaded || !analytics.ga4Id) return
  gaLoaded = true
  ensureGtag(analytics.ga4Id)
  grant()
  window.gtag('config', analytics.ga4Id, { anonymize_ip: true })
}

// Google Ads tag for the ads landing page. Loads in denied mode (cookieless pings only)
// so a conversion is still counted for visitors who never answer the cookie banner.
let adsLoaded = false
export function loadAds() {
  if (adsLoaded || !adsEnabled()) return
  adsLoaded = true
  ensureGtag(analytics.googleAdsId)
  window.gtag('config', analytics.googleAdsId)
}

/** Fires the Google Ads "lead" conversion once per lead id (refresh / Back never double-counts). */
export function reportAdsConversion(leadId) {
  if (!adsEnabled() || !leadId) return
  const key = `agx_conv_${leadId}`
  try { if (localStorage.getItem(key)) return; localStorage.setItem(key, '1') } catch { /* fire anyway */ }
  loadAds()
  window.gtag('event', 'conversion', { send_to: `${analytics.googleAdsId}/${analytics.googleAdsLeadLabel}`, transaction_id: leadId })
}

// c = { analytics: bool, ads: bool }. Saved as {"analytics":bool,"ads":bool,"at":ISO date}.
export function setConsent(c) {
  const choice = { analytics: !!c.analytics, ads: !!c.ads }
  try { localStorage.setItem(STORE, JSON.stringify({ ...choice, at: new Date().toISOString() })) } catch { /* private mode */ }
  applyConsent(choice)
  if (choice.analytics) loadGa()
  if (!choice.analytics || !choice.ads) {
    // withdrawing: remove Google cookies for this site (_ga* with analytics off, _gcl* with ads off)
    const strip = (n) => (!choice.analytics && n.startsWith('_ga')) || (!choice.ads && n.startsWith('_gcl'))
    document.cookie.split(';').map((x) => x.split('=')[0].trim()).filter(strip)
      .forEach((n) => { document.cookie = `${n}=; Max-Age=0; path=/; domain=.${location.hostname.replace(/^www\./, '')}`; document.cookie = `${n}=; Max-Age=0; path=/` })
  }
}

export function track(name, params = {}) {
  try {
    // dataLayer only (never gtag('event') as well: that would double-count in GTM). GTM triggers on these.
    if (gtmEnabled()) { window.dataLayer = window.dataLayer || []; window.dataLayer.push({ event: name, ...params }) }
  } catch { /* analytics must never break the page */ }
}

// The site is a single-page app: GTM's "All Pages" trigger fires on the first load only.
// Every later in-app navigation pushes agx_page_view (use it as a Custom Event trigger, or use
// GTM's built-in History Change trigger). No personal data: path and title only.
export function trackPageView(path) {
  if (!gtmEnabled()) return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event: 'agx_page_view', page_path: path, page_location: window.location.href, page_title: document.title })
}

// Called once at start-up: load GA if already accepted, and record clicks on contact links.
export function initAnalytics() {
  if (!analyticsEnabled()) return
  if (getConsent()?.analytics) loadGa()
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href]')
    if (!a) return
    const href = a.getAttribute('href')
    if (href.includes('wa.me/')) track('whatsapp_click', { link_location: a.getAttribute('aria-label') ? 'floating_button' : 'page' })
    else if (href.startsWith('tel:')) track('phone_click')
    else if (href.startsWith('mailto:')) track('email_click')
  }, { capture: true })
}
