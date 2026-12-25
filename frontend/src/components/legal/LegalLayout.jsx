import { ChevronDown } from 'lucide-react'
import Seo from '../common/Seo'
import SiteNav from '../layout/SiteNav'
import SiteFooter from '../layout/SiteFooter'
import HeroBreadcrumb from '../common/HeroBreadcrumb'

const jump = (i) => (e) => {
  e.preventDefault()
  document.getElementById(`sec-${i}`)?.scrollIntoView({ behavior: 'smooth' })
}

function Contents({ sections }) {
  return (
    <ol>
      {sections.map((s, i) => (
        <li key={s.title}>
          <a href={`#sec-${i}`} onClick={jump(i)} className="flex min-h-[44px] items-center gap-3 rounded py-1.5 text-base leading-snug text-body transition-colors hover:text-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:min-h-[38px]">
            <span className="w-5 shrink-0 tabular-nums text-body-soft">{i + 1}</span> {s.title}
          </a>
        </li>
      ))}
    </ol>
  )
}

/** Runs of paragraphs that start with a bullet are set as a real list; the text itself is unchanged. */
function blocks(paragraphs) {
  const out = []
  for (const p of paragraphs) {
    if (!p.startsWith('• ')) out.push(p)
    else if (Array.isArray(out[out.length - 1])) out[out.length - 1].push(p.slice(2))
    else out.push([p.slice(2)])
  }
  return out
}

/** Reading page for the policies: contents on the left, one comfortable column of text. */
export default function LegalLayout({ data }) {
  return (
    <>
      <Seo title={data.meta.title} description={data.meta.description} />
      <SiteNav tone="light" />
      <main id="main" tabIndex={-1} className="relative bg-surface outline-none" data-tone="light">
        <HeroBreadcrumb title={data.meta.title} tone="light" />
        <header className="container-x pt-28 md:pt-32">
          <div className="border-b border-line pb-9 lg:grid lg:grid-cols-12 lg:gap-12 lg:pb-12">
            <h1 className="text-display text-heading lg:col-span-4">{data.heading}</h1>
            <div className="mt-4 lg:col-span-8 lg:mt-1 xl:col-span-7">
              <p className="text-lead text-heading">{data.body}</p>
              <p className="mt-4 text-base text-body">Last updated: {data.updated}<br />Applies to: {data.appliesTo}<br />{data.badge}</p>
            </div>
          </div>
        </header>

        <div className="container-x pb-16 md:pb-24 lg:grid lg:grid-cols-12 lg:gap-12">
          <aside className="lg:col-span-4 lg:pt-12">
            <details className="group border-b border-line lg:hidden">
              <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between text-copy font-semibold text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent [&::-webkit-details-marker]:hidden">
                On this page <ChevronDown className="h-5 w-5 transition-transform duration-200 group-open:rotate-180" aria-hidden />
              </summary>
              <nav aria-label="On this page" className="pb-4"><Contents sections={data.sections} /></nav>
            </details>
            <nav aria-label="On this page" className="sticky top-28 hidden max-h-[calc(100vh-8rem)] overflow-y-auto lg:block">
              <p className="mb-2 text-base font-semibold text-heading">On this page</p>
              <Contents sections={data.sections} />
            </nav>
          </aside>

          <div className="min-w-0 lg:col-span-8 xl:col-span-7">
            {data.sections.map((s, i) => (
              <section key={s.title} id={`sec-${i}`} className="scroll-mt-24 border-b border-line py-9 md:py-12">
                <h2 className="text-h3 text-heading"><span className="tabular-nums">{i + 1}.</span> {s.title}</h2>
                <div className="mt-4 max-w-[70ch] space-y-4 text-copy text-body [overflow-wrap:anywhere]">
                  {blocks(s.paragraphs).map((p, j) => Array.isArray(p)
                    ? <ul key={j} className="list-disc space-y-3 pl-5 marker:text-body-soft">{p.map((t) => <li key={t} className="pl-1">{t}</li>)}</ul>
                    : <p key={j}>{p}</p>)}
                </div>
              </section>
            ))}

            <div className="pt-9 md:pt-12">
              <h2 className="text-h3 text-heading">{data.finalCta.heading}</h2>
              <p className="mt-2 text-copy text-body">{data.finalCta.body}</p>
              <a href={`mailto:${data.finalCta.email}`} className="btn-outline mt-5 max-w-full [overflow-wrap:anywhere]">{data.finalCta.email}</a>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
