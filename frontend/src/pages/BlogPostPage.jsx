import { Link, useParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import NotFoundPage from './NotFoundPage'
import Seo from '../components/common/Seo'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import HeroBreadcrumb from '../components/common/HeroBreadcrumb'
import Section from '../components/common/Section'
import ArticleBody from '../components/blog/ArticleBody'
import Poster from '../components/blog/Poster'
import PostCard from '../components/blog/PostCard'
import { fmtDate, readMinutes } from '../components/blog/format'
import { RichText, softwareItems } from '../components/seo-pages/PageParts'
import { getBlogPost, BLOG_LIST } from '../data/blog'

export default function BlogPostPage() {
  const { slug } = useParams()
  const post = getBlogPost(slug)
  if (!post) return <NotFoundPage />
  const at = BLOG_LIST.indexOf(post)
  const more = [1, 2, 3].map((n) => BLOG_LIST[(at + n) % BLOG_LIST.length])
  return (
    <>
      <Seo
        title={post.meta.title}
        description={post.meta.description}
        breadcrumb={post.breadcrumb}
        faqs={post.faqs}
        article={{ headline: post.h1, author: post.author, datePublished: post.datePublished, dateModified: post.dateModified }}
      />
      <Helmet>
        <meta property="og:type" content="article" />
        <meta property="article:published_time" content={post.datePublished} />
        <meta property="article:author" content={post.author} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta name="author" content={post.author} />
        {post.keywords && <meta name="keywords" content={post.keywords} />}
        <meta property="og:locale" content="en_IN" />
        <meta property="og:image:alt" content={post.meta.title} />
        <meta name="twitter:image:alt" content={post.meta.title} />
      </Helmet>
      <SiteNav tone="light" />
      <main id="main" tabIndex={-1} className="relative outline-none" data-tone="light">
        <HeroBreadcrumb crumbs={post.breadcrumb} tone="light" />
        <header className="container-x grid gap-8 pb-10 pt-32 md:grid-cols-12 md:items-end md:gap-10 md:pb-16 md:pt-36">
          <div className="md:col-span-7">
            <h1 className="text-h2 text-heading xl:text-display">{post.h1}</h1>
            <p className="mt-5 text-base text-body">
              By {post.author}, <time dateTime={post.datePublished}>{fmtDate(post.datePublished)}</time>
              {post.dateModified > post.datePublished && <>, updated <time dateTime={post.dateModified}>{fmtDate(post.dateModified)}</time></>}
              , <span className="whitespace-nowrap">{readMinutes(post)} min read</span>
            </p>
          </div>
          <Poster slug={post.slug} className="md:col-span-5" />
        </header>

        <div className="container-x pb-16 md:pb-24">
          <ArticleBody post={post}>
            <div className="mt-12 rounded-card bg-surface-alt p-6 md:mt-16 md:p-10">
              <h2 className="text-h3 text-heading">{post.closing.heading}</h2>
              <p className="mt-3 max-w-[66ch] text-copy text-body"><RichText text={post.closing.text} /></p>
              {post.closing.readNext && (
                <div className="mt-4 max-w-[66ch] space-y-2 border-t border-line pt-4 text-copy text-body">
                  {[].concat(post.closing.readNext).map((t) => <p key={t}><RichText text={t} /></p>)}
                </div>
              )}
            </div>
          </ArticleBody>
        </div>

        <Section tone="alt">
          <h2 className="text-h2 text-heading">More from the blog</h2>
          <ul className="mt-8 grid gap-x-8 gap-y-10 md:mt-10 md:grid-cols-3">{more.map((p) => <li key={p.slug}><PostCard post={p} /></li>)}</ul>
        </Section>
        <nav aria-label="Related pages" className="container-x py-10 md:py-14">
          <ul className="flex flex-wrap items-center gap-x-8">
            {[...softwareItems(post.related.software), { label: 'Case studies', to: '/case-studies' }, { label: 'All articles', to: '/blog' }].map((l) => (
              <li key={l.to}><Link to={l.to} className="flex min-h-[48px] items-center rounded text-copy font-medium text-heading underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      </main>
      <SiteFooter />
    </>
  )
}
