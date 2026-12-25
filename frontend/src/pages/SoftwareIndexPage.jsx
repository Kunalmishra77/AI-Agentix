import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Seo from '../components/common/Seo'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import Section from '../components/common/Section'
import Scene from '../components/seo-pages/Scene'
import { Actions, Closing } from '../components/seo-pages/ProductParts'
import { PageHero, RelatedLinks, RichText, industryItems, locationItems } from '../components/seo-pages/PageParts'
import { softwareIndex, SOFTWARE_PAGES } from '../data/softwarePages'
import { CATALOGUE } from '../data/softwareVisuals'
import { BLOG_LIST } from '../data/blog'
import { whatsappLink } from '../data/site'
import { cn } from '../lib/cn'

const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2'
const { chooser } = softwareIndex
const posts = ['whatsapp-crm-chatbot-or-ai-agent', 'how-to-choose-ai-automation-company-delhi'].map((s) => BLOG_LIST.find((p) => p.slug === s)).filter(Boolean).map((p) => ({ label: p.h1, to: p.path }))

/** One ready product: the whole tile is the link, the product itself is the picture. */
function Tile({ slug, line, scene, className, wide }) {
  const p = SOFTWARE_PAGES[slug]
  return (
    <li className={cn('min-w-0', className)}>
      <Link to={p.path} className={cn('group flex h-full flex-col rounded-card bg-surface-alt p-5 transition-colors hover:bg-surface-2 sm:p-8', wide && 'lg:grid lg:grid-cols-12 lg:items-center lg:gap-10', FOCUS)}>
        <div className={wide ? 'lg:col-span-4' : undefined}>
          <h3 className="flex items-start justify-between gap-4 text-h3 text-heading transition-colors group-hover:text-accent">
            {p.name}<ArrowRight className="mt-0.5 h-6 w-6 shrink-0" aria-hidden />
          </h3>
          <p className="mt-1.5 max-w-[46ch] text-copy text-body">{line}</p>
        </div>
        <div className={cn('pt-6 sm:pt-8', wide ? 'lg:col-span-8 lg:pt-0' : 'my-auto')}><Scene spec={{ tone: 'light', ...scene }} className="mx-auto w-full" /></div>
      </Link>
    </li>
  )
}

export default function SoftwareIndexPage() {
  const wa = whatsappLink('Hi AGENTiX, I would like to know about your software services.')
  return (
    <>
      <Seo title={softwareIndex.meta.title} description={softwareIndex.meta.description} />
      <SiteNav />
      <main id="main" tabIndex={-1} className="outline-none">
        <PageHero breadcrumb={softwareIndex.breadcrumb} h1={softwareIndex.h1} intro={softwareIndex.intro}><Actions wa={wa} dark /></PageHero>

        <Section tone="white" className="py-12 md:py-20 2xl:py-24">
          <h2 className="text-h2 text-heading">Ready products</h2>
          <p className="mt-3 max-w-2xl text-copy text-body">For enquiries and follow-ups, set up on a subscription.</p>
          <ul className="mt-7 grid gap-4 md:mt-10 lg:grid-cols-12 lg:gap-5">
            {CATALOGUE.ready.map((t) => <Tile key={t.slug} {...t} />)}
          </ul>
        </Section>

        <Section tone="night" className="py-12 md:py-20 2xl:py-28">
          <div className="grid gap-9 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-6">
              <h2 className="text-h2 text-white">Systems built around one business</h2>
              <ul className="mt-6 divide-y divide-white/10 border-y border-white/10 md:mt-8">
                {CATALOGUE.built.map(({ slug, line }) => (
                  <li key={slug}>
                    <Link to={SOFTWARE_PAGES[slug].path} className={cn('group flex items-center justify-between gap-6 rounded py-4 md:py-5', FOCUS, 'focus-visible:ring-offset-night')}>
                      <span>
                        <span className="block font-display text-h3 text-white transition-colors group-hover:text-accent">{SOFTWARE_PAGES[slug].name}</span>
                        <span className="mt-1 block text-base">{line}</span>
                      </span>
                      <ArrowRight className="h-5 w-5 shrink-0 transition-colors group-hover:text-accent" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="min-w-0 lg:col-span-6"><Scene spec={{ tone: 'dark', ...CATALOGUE.builtScene }} /></div>
          </div>
        </Section>

        <Section tone="white" id="which-software" className="py-12 md:py-20 2xl:py-28">
          <div className="grid gap-7 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="text-h2 text-heading">{chooser.heading}</h2>
              <p className="mt-4 text-copy text-body">{chooser.text}</p>
              <p className="mt-4 text-copy text-body max-lg:hidden"><RichText text={chooser.after} /></p>
            </div>
            <table className="w-full text-left lg:col-span-8 max-sm:block">
              <thead className="sr-only"><tr>{chooser.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
              <tbody className="border-t border-line max-sm:block">
                {chooser.rows.map((r) => (
                  <tr key={r.slug} className="border-b border-line max-sm:block max-sm:py-3">
                    <td className="py-3.5 pr-6 text-copy text-body max-sm:block max-sm:p-0">{r.need}</td>
                    <td className="py-1 text-copy sm:w-[34%] max-sm:block max-sm:p-0"><RichText text={`[${SOFTWARE_PAGES[r.slug].name}](${SOFTWARE_PAGES[r.slug].path})`} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-copy text-body lg:hidden"><RichText text={chooser.after} /></p>
          </div>
        </Section>

        <Closing heading="Not sure where to start?" text="Tell us what costs you the most customers or time. The demo is free, and you get a quote in the free consultation."><Actions wa={wa} /></Closing>
        <RelatedLinks groups={[
          { title: 'Where we work', items: [...locationItems(['dwarka', 'west-delhi']), { label: 'Contact AGENTiX', to: '/contact' }] },
          { title: 'Industries', items: industryItems(['healthcare', 'education', 'real-estate', 'retail-ecommerce']) },
          { title: 'From our blog', items: posts, wide: true },
        ]} />
      </main>
      <SiteFooter />
    </>
  )
}
