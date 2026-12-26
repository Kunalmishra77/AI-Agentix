/*
 * Google Tag Manager for ai-agentix.com: two containers, both kept on purpose.
 * One container only: GTM-52VWQFQV holds GA4, the Google Ads base tag (AW-18596728896) and every
 * Ads conversion. GTM-WD65DKC2 was removed on 2026-12-22 (marketing DEV-TASKS P0-9) after its only
 * tag, the Ads base tag, was added to GTM-52VWQFQV (container version 11).
 * Loaded synchronously as the FIRST script in <head> on every page (index.html and every
 * prerendered route copy it). It lives in its own file, not inline, so the
 * Content-Security-Policy can keep forbidding inline scripts.
 *
 * The gtm.js download waits for page load / first interaction (see the end of this file).
 *
 * Order matters (DPDP Act and Google Consent Mode v2):
 *   1. consent defaults: everything denied, unless this visitor has already accepted
 *      cookies (choice saved by the cookie banner in localStorage 'agx_consent')
 *   2. one 'gtm.js' start event (one only, so the "All Pages" trigger fires once per container)
 *   3. both containers, sharing the same dataLayer
 * Google tags inside GTM follow these consent signals by themselves. Any non-Google tag added
 * in GTM (Meta pixel, LinkedIn, Hotjar, ...) must be given a consent check in GTM before publishing.
 *
 * Events the site pushes for GTM triggers:
 *   generate_lead {form_type}      THE conversion event: a form was accepted by the server (contact, audit, demo, lp,
 *                                  newsletter, popup). Count conversions from this only, not the thank-you page view.
 *   whatsapp_click / phone_click / email_click   clicks on wa.me / tel: / mailto: links
 *   agx_page_view {page_path, page_title}   in-app navigation (the site is a single-page app)
 */
(function (w, d) {
  var CONTAINERS = ['GTM-52VWQFQV'];
  w.agxTags = { gtm: CONTAINERS };
  w.dataLayer = w.dataLayer || [];
  if (typeof w.gtag !== 'function') w.gtag = function () { w.dataLayer.push(arguments); };

  var saved = null;
  try { saved = JSON.parse(localStorage.getItem('agx_consent') || 'null'); } catch (e) { /* private mode */ }
  var analytics = !!(saved && saved.analytics);
  var ads = !!(saved && saved.ads); // own flag; ad_personalization follows it
  w.gtag('consent', 'default', {
    analytics_storage: analytics ? 'granted' : 'denied',
    ad_storage: ads ? 'granted' : 'denied',
    ad_user_data: ads ? 'granted' : 'denied',
    ad_personalization: ads ? 'granted' : 'denied',
    functionality_storage: 'granted',
    security_storage: 'granted',
  });
  w.agxConsentDefaultSet = true;

  w.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });

  // The container itself is fetched once the page has loaded (or at the first touch, key, scroll or
  // click, or after 4 s), so it does not compete with the first paint. Events pushed before then wait in
  // the dataLayer and are processed when it arrives. Visitors from an ad or campaign link get it at once,
  // so the Ads click id is read from the landing URL before anything can change it.
  var started = false;
  var EVENTS = ['pointerdown', 'keydown', 'touchstart', 'scroll'];
  function load() {
    if (started) return;
    started = true;
    for (var e = 0; e < EVENTS.length; e++) w.removeEventListener(EVENTS[e], load, true);
    for (var i = 0; i < CONTAINERS.length; i++) {
      var s = d.createElement('script');
      s.async = true;
      s.src = 'https://www.googletagmanager.com/gtm.js?id=' + CONTAINERS[i];
      d.head.appendChild(s);
    }
  }
  if (/[?&#](gclid|gbraid|wbraid|dclid|gad_|_gl|utm_|gtm_|fbclid|msclkid)/i.test(w.location.href) || d.readyState === 'complete') {
    load();
  } else {
    for (var e = 0; e < EVENTS.length; e++) w.addEventListener(EVENTS[e], load, { capture: true, passive: true });
    w.addEventListener('load', load);
    w.setTimeout(load, 4000);
  }
})(window, document);
