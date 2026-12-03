// Server entry used ONLY by scripts/prerender.mjs (build time). Renders a route to an
// HTML string plus the <head> tags collected by react-helmet-async.
import React from 'react'
import { PassThrough } from 'node:stream'
import { renderToPipeableStream } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import { HelmetProvider } from 'react-helmet-async'
import { MotionConfig } from 'framer-motion'
import App from './App.jsx'

/** Resolves after every React.lazy route chunk has loaded (onAllReady), so no Suspense fallback is emitted. */
export function render(url) {
  const helmetContext = {}
  return new Promise((resolve, reject) => {
    let failed = null
    const { pipe, abort } = renderToPipeableStream(
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <MotionConfig reducedMotion="user">
            <App />
          </MotionConfig>
        </StaticRouter>
      </HelmetProvider>,
      {
        onAllReady() {
          const out = new PassThrough()
          const chunks = []
          out.on('data', (c) => chunks.push(c))
          out.on('end', () => {
            if (failed) return reject(failed)
            resolve({ html: Buffer.concat(chunks).toString('utf8'), helmet: helmetContext.helmet })
          })
          pipe(out)
        },
        onShellError: reject,
        onError(e) { failed = failed || e },
      },
    )
    setTimeout(() => { abort(); reject(new Error(`SSR timeout for ${url}`)) }, 30000).unref()
  })
}
