/* Loads the lead widget (CSS, config, script) after the page has loaded and the browser is idle,
   so it never competes with the LCP element. External file (not inline) so a strict CSP works. */
(function () {
  function load() {
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = '/lead-widget/lead-widget.css?v=2'; document.head.appendChild(l);
    var c = document.createElement('script'); c.src = '/lead-widget/config.js?v=3';
    c.onload = function () { var w = document.createElement('script'); w.src = '/lead-widget/lead-widget.js?v=4'; document.body.appendChild(w); };
    document.body.appendChild(c);
  }
  function idle() { (window.requestIdleCallback || function (f) { setTimeout(f, 800); })(load, { timeout: 4000 }); }
  if (document.readyState === 'complete') idle(); else window.addEventListener('load', idle);
})();
