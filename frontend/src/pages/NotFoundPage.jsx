import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { ArrowRight } from 'lucide-react'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import { whatsappLink } from '../data/site'

const REPLIES = [
  { label: 'See all software', to: '/software' },
  { label: 'See our work', to: '/case-studies' },
  { label: 'Contact the team', to: '/contact' },
]

// Unknown URLs and invalid slugs: a real "not found" page (the server answers 404 for the
// same URLs), marked noindex. The chat is the page's menu: every reply is a link.
export default function NotFoundPage() {
  const reply = 'flex min-h-[52px] items-center justify-between gap-3 px-4 text-base font-semibold text-heading transition-colors hover:bg-surface-alt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent'
  return (
    <>
      <Helmet>
        <title>Page Not Found | AGENTiX</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <SiteNav />
      <main id="main" tabIndex={-1} className="outline-none">
        <section data-tone="dark" className="bg-night pb-20 pt-28 text-white md:pb-28 md:pt-40">
          <div className="container-x grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h1 className="text-display text-white">Page not found</h1>
              <p className="mt-5 max-w-md text-lead text-ink-muted">The page may have moved, or the link has a typing mistake.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/" className="btn-primary">Go to the home page</Link>
                <a href={whatsappLink('Hi AGENTiX, I would like to know about your software services.')} target="_blank" rel="noopener noreferrer" className="btn border border-white/25 text-white hover:border-white/60">Message on WhatsApp</a>
              </div>
            </div>

            <div className="flex w-full max-w-md flex-col gap-3 lg:col-span-5 lg:col-start-8 lg:max-w-none">
              <p className="ml-auto w-fit rounded-card rounded-br-[4px] bg-[#D9FDD3] px-4 py-2.5 text-base text-heading">Is this page here?</p>
              <div className="w-[88%] overflow-hidden rounded-card rounded-bl-[4px] bg-white">
                <p className="px-4 py-3 text-base text-heading">Not this one (404). Where would you like to go?</p>
                <ul className="divide-y divide-line border-t border-line">
                  {REPLIES.map((r) => (
                    <li key={r.to}><Link to={r.to} className={reply}>{r.label} <ArrowRight className="h-4 w-4 text-accent" aria-hidden /></Link></li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
