import Seo from '../components/common/Seo'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import { PageHero, LinkCards, softwareItems } from '../components/seo-pages/PageParts'
import { blogIndex, BLOG_LIST } from '../data/blog'
import { SOFTWARE_LIST } from '../data/softwarePages'

export default function BlogIndexPage() {
  const fmt = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' })
  const posts = BLOG_LIST.map((p) => ({ label: p.h1, to: p.path, desc: `${p.cardText || p.meta.description} · ${fmt(p.datePublished)}`, cta: 'Read the article' }))
  return (
    <>
      <Seo title={blogIndex.meta.title} description={blogIndex.meta.description} />
      <SiteNav />
      <main id="main" tabIndex={-1} className="outline-none">
        <PageHero breadcrumb={blogIndex.breadcrumb} h1={blogIndex.h1} intro={blogIndex.intro} />
        <LinkCards tone="white" heading="All articles, newest first" items={posts} />
        <LinkCards tone="alt" heading="Our software" items={softwareItems(SOFTWARE_LIST.map((p) => p.slug))} />
      </main>
      <SiteFooter />
    </>
  )
}
