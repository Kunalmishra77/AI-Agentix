import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { ArrowRight, Home, MessageCircle } from 'lucide-react'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import { whatsappLink } from '../data/site'

// Unknown URLs and invalid slugs: a real "not found" page (the server answers 404 for the
// same URLs), marked noindex.
export default function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>Page Not Found | AGENTiX</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <SiteNav />
      <main id="main" tabIndex={-1} className="outline-none">
        <section className="relative overflow-hidden bg-ink pt-36 pb-24 text-white md:pt-44 md:pb-32">
          <div className="container-x relative z-10 text-center">
            <p className="font-display text-[clamp(4rem,12vw,8rem)] font-extrabold leading-none text-accent" aria-hidden>404</p>
            <h1 className="mt-4 font-display text-[clamp(1.8rem,3.6vw,2.6rem)] font-bold text-white">Page not found</h1>
            <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-white/75">The page you are looking for may have moved. Go to the home page, explore our software, or message us on WhatsApp.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/" className="btn-primary"><Home className="h-4 w-4" aria-hidden /> Home</Link>
              <Link to="/software/custom-software-development" className="btn border border-white/20 text-white hover:border-white/50">Software <ArrowRight className="h-4 w-4" aria-hidden /></Link>
              <a href={whatsappLink('Hi AGENTiX, I would like to know about your software services.')} target="_blank" rel="noopener noreferrer" className="btn border border-white/20 text-white hover:border-white/50">
                <MessageCircle className="h-4 w-4" aria-hidden /> WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
