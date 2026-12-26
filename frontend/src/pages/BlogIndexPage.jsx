import { Link } from 'react-router-dom'
import Seo from '../components/common/Seo'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import HeroBreadcrumb from '../components/common/HeroBreadcrumb'
import Section from '../components/common/Section'
import PostCard from '../components/blog/PostCard'
import { softwareItems } from '../components/seo-pages/PageParts'
import { blogIndex, blogTerms, BLOG_LIST } from '../data/blog'
import { SOFTWARE_LIST } from '../data/softwarePages'

const [lead, ...rest] = BLOG_LIST

export default function BlogIndexPage() {
  return (
    <>
      <Seo title={blogIndex.meta.title} description={blogIndex.meta.description} />
      <SiteNav tone="light" />
      <main id="main" tabIndex={-1} className="relative outline-none" data-tone="light">
        <HeroBreadcrumb crumbs={blogIndex.breadcrumb} tone="light" />
        <div className="container-x pb-16 pt-32 md:pb-24 md:pt-36">
          <header className="grid gap-4 pb-8 md:grid-cols-12 md:items-end md:gap-10 md:pb-10">
            <h1 className="text-hero text-heading md:col-span-7">{blogIndex.h1}</h1>
            <p className="text-lead text-body md:col-span-5">{blogIndex.intro}</p>
          </header>
          <h2 className="sr-only">All articles, newest first</h2>
          <PostCard post={lead} lead />
          <ul className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 md:mt-20 lg:grid-cols-6 lg:gap-y-16">
            {rest.map((p, i) => <li key={p.slug} className={i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}><PostCard post={p} /></li>)}
          </ul>
        </div>
        <Section className="pt-0 md:pt-0 2xl:pt-0">
          <div className="grid gap-6 border-t border-line pt-10 lg:grid-cols-12 lg:gap-10">
            <h2 className="text-h2 text-heading lg:col-span-4">{blogTerms.heading}</h2>
            <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:col-span-8">
              {blogTerms.items.map((t) => (
                <div key={t.term}>
                  <dt><Link to={t.to} className="inline-flex min-h-[44px] items-center rounded text-h4 text-heading underline decoration-accent/50 underline-offset-4 hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">{t.term}</Link></dt>
                  <dd className="text-copy text-body">{t.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>
        <Section tone="alt">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
            <h2 className="text-h2 text-heading lg:col-span-4">Our software</h2>
            <ul className="grid gap-x-10 border-t border-line sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
              {softwareItems(SOFTWARE_LIST.map((p) => p.slug)).map((s) => (
                <li key={s.to} className="border-b border-line">
                  <Link to={s.to} className="flex min-h-[56px] items-center rounded text-copy font-medium text-heading hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">{s.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  )
}
