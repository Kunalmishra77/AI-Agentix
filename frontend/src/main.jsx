import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { MotionConfig } from 'framer-motion'
import App from './App.jsx'
import { captureUtm } from './lib/leads'
import { initAnalytics } from './lib/analytics'
import './index.css'
// Prerendered pages already contain the redrawn product screens, so their styles must be there at first
// paint. Loaded only with the lazy screens chunk, the unstyled drawing collapsed later and moved the page.
import './components/screens/screens.css'

captureUtm()
initAnalytics()

const container = document.getElementById('root')

const tree = (
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        {/* honour the OS "reduce motion" setting in every framer-motion animation (AGX-032) */}
        <MotionConfig reducedMotion="user">
          <App />
        </MotionConfig>
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
)

// Build-time prerendered pages (scripts/prerender.mjs) already contain the real HTML:
// hydrate it. The dev server, dist/404.html and any non-prerendered route have an empty
// #root, so they render client-side as before.
if (container.hasChildNodes() && container.dataset.ssr === '1') {
  ReactDOM.hydrateRoot(container, tree)
} else {
  ReactDOM.createRoot(container).render(tree)
}

// The preloader only covers the time the bundle takes to download (client-rendered pages);
// prerendered pages have it stripped from the HTML. Remove it as soon as the app has painted (AGX-026).
requestAnimationFrame(() => {
  const el = document.getElementById('agx-preloader')
  if (!el) return
  el.classList.add('agx-hide')
  setTimeout(() => el.remove(), 300)
})
