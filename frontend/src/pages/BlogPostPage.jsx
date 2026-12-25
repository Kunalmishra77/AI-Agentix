import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import NotFoundPage from './NotFoundPage'
import Seo from '../components/common/Seo'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import Section from '../components/common/Section'
import { PageHero, RichText, LinkCards, softwareItems } from '../components/seo-pages/PageParts'
import { getBlogPost } from '../data/blog'

const fmtDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' })

// Block text supports **bold**, internal links and external links (RichText adds target="_blank" rel="noopener noreferrer").
function Block({ b }) {
  switch (b.type) {
    case 'h2': return <h2 className="mt-10 text-h2 text-heading">{b.text}</h2>
    case 'ul': return <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-body">{b.items.map((t) => <li key={t}><RichText text={t} /></li>)}</ul>
    case 'table': return (
      <div className="mt-6 overflow-x-auto rounded-xl border border-line">
        <table className="w-full min-w-[560px] border-collapse text-left text-sm leading-relaxed md:text-base">
          <thead className="bg-surface-alt text-heading">
            <tr>{b.head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>)}</tr>
          </thead>
          <tbody className="text-body">
            {b.rows.map((r) => (
              <tr key={r[0]} className="border-t border-line">
                {r.map((c, i) => (i === 0
                  ? <th key={i} scope="row" className="px-4 py-3 font-semibold text-heading"><RichText text={c} /></th>
                  : <td key={i} className="px-4 py-3"><RichText text={c} /></td>))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
    case 'ol': return <ol className="mt-4 list-decimal space-y-2 pl-6 text-base leading-relaxed text-body">{b.items.map((t) => <li key={t}><RichText text={t} /></li>)}</ol>
    default: return <p className="mt-4 text-base leading-relaxed text-body md:text-lg"><RichText text={b.text} /></p>
  }
}

export default function BlogPostPage() {
  const { slug } = useParams()
  const post = getBlogPost(slug)
  if (!post) return <NotFoundPage />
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
      </Helmet>
      <SiteNav />
      <main id="main" tabIndex={-1} className="outline-none">
        <PageHero breadcrumb={post.breadcrumb} h1={post.h1}>
          <p className="text-sm text-white/70">By {post.author} · <time dateTime={post.datePublished}>{fmtDate(post.datePublished)}</time>{post.dateModified > post.datePublished && <> · Updated <time dateTime={post.dateModified}>{fmtDate(post.dateModified)}</time></>}</p>
        </PageHero>
        <Section tone="white">
          <article className="max-w-3xl">
            {post.blocks.map((b, i) => <Block key={i} b={b} />)}
            <h2 className="mt-10 text-h2 text-heading">{post.faqsHeading}</h2>
            <dl className="mt-4 space-y-4">
              {post.faqs.map((f) => (
                <div key={f.q}>
                  <dt><h3 className="text-base font-semibold text-heading">{f.q}</h3></dt>
                  <dd className="mt-1 text-base leading-relaxed text-body">{f.a}</dd>
                </div>
              ))}
            </dl>
            <h2 className="mt-10 text-h2 text-heading">{post.closing.heading}</h2>
            <p className="mt-4 text-base leading-relaxed text-body md:text-lg"><RichText text={post.closing.text} /></p>
            {post.closing.readNext && <p className="mt-4 text-base leading-relaxed text-body md:text-lg"><RichText text={post.closing.readNext} /></p>}
            <p className="mt-8"><Link to="/blog" className="font-semibold text-accent hover:underline">All articles</Link></p>
          </article>
        </Section>
        <LinkCards tone="alt" heading="Related software" items={softwareItems(post.related.software)} />
      </main>
      <SiteFooter />
    </>
  )
}
