import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, ChevronRight, Info } from 'lucide-react'
import Section from '../common/Section'
import { industriesMega } from '../../data/site'
import { SOFTWARE_PAGES } from '../../data/softwarePages'
import { LOCATION_PAGES } from '../../data/locationPages'

/** Inline text with **bold** and [label](url) links. Internal paths use <Link>, others <a>. */
export function RichText({ text }) {
  const parts = String(text).split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).filter(Boolean)
  return parts.map((part, i) => {
    const bold = part.match(/^\*\*([^*]+)\*\*$/)
    if (bold) return <strong key={i} className="font-semibold text-heading">{bold[1]}</strong>
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link) {
      const cls = 'font-semibold text-accent underline underline-offset-2 hover:text-accent-cta-hover'
      return link[2].startsWith('/')
        ? <Link key={i} to={link[2]} className={cls}>{link[1]}</Link>
        : <a key={i} href={link[2]} className={cls} target="_blank" rel="noopener noreferrer">{link[1]}</a>
    }
    return <Fragment key={i}>{part}</Fragment>
  })
}

/** Dark hero with real breadcrumb nav, the single H1 and an optional intro + actions. */
export function PageHero({ breadcrumb, h1, intro, children }) {
  return (
    <section className="relative overflow-hidden bg-ink pb-14 pt-32 text-white md:pb-20 md:pt-40">
      <div className="pointer-events-none absolute inset-0 opacity-70" aria-hidden
        style={{ backgroundImage: 'radial-gradient(50% 60% at 80% 0%, rgba(242,101,34,0.25) 0%, transparent 60%)' }} />
      <div className="container-x relative z-10">
        <div className="max-w-4xl">
        {breadcrumb && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
              {breadcrumb.map((b, i) => (
                <li key={b.path} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden />}
                  {i === breadcrumb.length - 1
                    ? <span aria-current="page" className="text-white">{b.name}</span>
                    : <Link to={b.path} className="hover:text-white">{b.name}</Link>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1 className="font-display text-[clamp(1.9rem,4.4vw,3.2rem)] font-bold leading-[1.1] text-white">{h1}</h1>
        {intro && <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/80 md:text-lg">{intro}</p>}
        {children && <div className="mt-8 flex flex-wrap items-center gap-3">{children}</div>}
        </div>
      </div>
    </section>
  )
}

/** Content sections: [{ h2, text?, bullets?, steps?, note?, after? }]. text, bullets and after accept RichText markup. */
export function ContentSections({ sections }) {
  return sections.map((sec) => (
    <div key={sec.h2} className={sec.note ? 'rounded-2xl border border-accent/30 bg-accent-soft/40 p-6' : undefined}>
      <h2 className="text-h2 text-heading">{sec.note && <Info className="mr-2 inline h-6 w-6 align-[-3px] text-accent" aria-hidden />}{sec.h2}</h2>
      {sec.text && <p className="mt-4 text-base leading-relaxed text-body md:text-lg"><RichText text={sec.text} /></p>}
      {sec.bullets && (
        <ul className="mt-5 space-y-3">
          {sec.bullets.map((b) => (
            <li key={b} className="flex items-start gap-3 text-base text-body">
              <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden /> <span><RichText text={b} /></span>
            </li>
          ))}
        </ul>
      )}
      {sec.steps && (
        <ol className="mt-5 grid gap-3 sm:grid-cols-2">
          {sec.steps.map((st, i) => (
            <li key={st} className="flex items-center gap-3 rounded-2xl border border-line bg-white p-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-sm font-bold text-accent">{i + 1}</span>
              <span className="text-sm font-semibold text-heading md:text-base">{st}</span>
            </li>
          ))}
        </ol>
      )}
      {sec.after && <p className="mt-5 text-base leading-relaxed text-body"><RichText text={sec.after} /></p>}
    </div>
  ))
}

/** Comparison table: { heading, text?, cols: [], rows: [[]], after? }. First cell of a row is its header; cells accept RichText markup. */
export function CompareTable({ compare }) {
  if (!compare) return null
  return (
    <div>
      <h2 className="text-h2 text-heading">{compare.heading}</h2>
      {compare.text && <p className="mt-4 text-base leading-relaxed text-body md:text-lg"><RichText text={compare.text} /></p>}
      <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="bg-surface-2 text-heading">
            <tr>{compare.cols.map((c) => <th key={c} scope="col" className="px-4 py-3 font-semibold">{c}</th>)}</tr>
          </thead>
          <tbody>
            {compare.rows.map((r) => (
              <tr key={r[0]} className="border-t border-line">
                {r.map((cell, i) => i === 0
                  ? <th key={i} scope="row" className="px-4 py-3 font-semibold text-heading"><RichText text={cell} /></th>
                  : <td key={i} className="px-4 py-3 text-body"><RichText text={cell} /></td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {compare.after && <p className="mt-5 text-base leading-relaxed text-body"><RichText text={compare.after} /></p>}
    </div>
  )
}

/** Visible FAQ list (all answers in the DOM; same text feeds FAQPage JSON-LD). */
export function FaqList({ faqs, heading = 'Frequently asked questions', tone = 'white' }) {
  if (!faqs?.length) return null
  return (
    <Section tone={tone} id="faq">
      <div className="max-w-3xl">
        <h2 className="text-h2 text-heading">{heading}</h2>
        <dl className="mt-8 space-y-4">
          {faqs.map((f) => (
            <div key={f.q} className="rounded-2xl border border-line bg-white p-5">
              <dt className="text-base font-semibold text-heading"><h3 className="text-base font-semibold">{f.q}</h3></dt>
              <dd className="mt-2 text-sm leading-relaxed text-body md:text-base">{f.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  )
}

/** Grid of link cards (real <a>) used for cross-linking between hub and spokes. */
export function LinkCards({ heading, intro, items, tone = 'alt', id }) {
  if (!items?.length) return null
  return (
    <Section tone={tone} id={id}>
      <h2 className="text-h2 text-heading">{heading}</h2>
      {intro && <p className="mt-3 max-w-2xl text-base text-body">{intro}</p>}
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it) => (
          <li key={it.to}>
            <Link to={it.to} className="group flex h-full flex-col rounded-2xl border border-line bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-card">
              <span className="text-base font-bold text-heading group-hover:text-accent">{it.label}</span>
              {it.desc && <span className="mt-1.5 text-sm leading-relaxed text-body-soft">{it.desc}</span>}
              <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-accent">
                {it.cta || `Explore ${it.label}`} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  )
}

// Link-card item builders for cross-links.
export const softwareItems = (slugs) => slugs.map((s) => SOFTWARE_PAGES[s]).filter(Boolean)
  .map((p) => ({ label: p.name, to: p.path, desc: p.meta.description }))
export const industryItems = (slugs) => slugs.map((s) => industriesMega.items.find((i) => i.to === `/industries/${s}`)).filter(Boolean)
  .map((i) => ({ label: i.label, to: i.to, desc: i.desc }))
export const locationItems = (slugs) => slugs.map((s) => LOCATION_PAGES[s]).filter((p) => p && !p.noindex)
  .map((p) => ({ label: p.name, to: p.path, desc: p.meta.description }))
