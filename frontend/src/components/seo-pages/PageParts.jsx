import { Fragment, useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronRight, Plus } from 'lucide-react'
import Section from '../common/Section'
import { SceneStage } from '../scenes'
import { industriesMega, softwareMega } from '../../data/site'
import { cn } from '../../lib/cn'

const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2'
const INTERNAL = /^\/(?!\/)/

/** Inline text with **bold** and [label](url) links. Internal paths use <Link>, others <a>. */
export function RichText({ text }) {
  const parts = String(text).split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).filter(Boolean)
  return parts.map((part, i) => {
    const bold = part.match(/^\*\*([^*]+)\*\*$/)
    if (bold) return <strong key={i} className="font-semibold text-heading">{bold[1]}</strong>
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link) {
      const cls = cn('rounded-sm font-medium text-heading [[data-tone=dark]_&]:text-white underline decoration-accent/50 decoration-1 underline-offset-4 transition-colors hover:decoration-accent', FOCUS)
      return INTERNAL.test(link[2])
        ? <Link key={i} to={link[2]} className={cls}>{link[1]}</Link>
        : <a key={i} href={link[2]} className={cls} target="_blank" rel="noopener noreferrer">{link[1]}</a>
    }
    return <Fragment key={i}>{part}</Fragment>
  })
}

/** Breadcrumb trail for dark heroes. */
export function Crumbs({ items, className }) {
  if (!items?.length) return null
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-x-1.5 text-sm text-white/65">
        {items.map((b, i) => (
          <li key={b.path} className="flex min-w-0 items-center gap-1.5">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden />}
            {i === items.length - 1
              ? <span aria-current="page" className="text-white/90">{b.name}</span>
              : <Link to={b.path} className="-my-1.5 inline-block rounded py-3 underline-offset-4 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">{b.name}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

/**
 * Dark hero with breadcrumb, the single H1, an optional intro and actions (children).
 * `visual` puts a product scene in the hero. layout: 'split' (words left, picture right), 'wide-split'
 * (picture gets more room) or 'top' (words in one row, picture across the page below).
 * Without a visual: heading across the page, intro and actions share the row under it.
 */
export function PageHero({ breadcrumb, h1, intro, children, visual, layout = 'split' }) {
  const actions = children && <div className="flex flex-wrap items-center gap-3 lg:shrink-0">{children}</div>
  const lead = intro && <p className="max-w-2xl text-lead text-white/80">{intro}</p>
  let body
  if (visual && layout === 'top') {
    body = (
      <>
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h1 className="text-display text-white lg:col-span-7 xl:col-span-8">{h1}</h1>
          <div className="space-y-6 lg:col-span-5 lg:pb-1.5 xl:col-span-4">{lead}{actions}</div>
        </div>
        <div className="mt-9 lg:mt-10">{visual}</div>
      </>
    )
  } else if (visual) {
    body = (
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12 xl:gap-16">
        <div className={layout === 'wide-split' ? 'lg:col-span-5' : 'lg:col-span-6'}>
          <h1 className="text-display text-white">{h1}</h1>
          <div className="mt-5 space-y-7 lg:mt-6">{lead}{actions}</div>
        </div>
        <div className={cn('min-w-0', layout === 'wide-split' ? 'lg:col-span-7' : 'lg:col-span-6')}>{visual}</div>
      </div>
    )
  } else {
    body = (
      <>
        <h1 className="max-w-[19ch] text-display text-white sm:max-w-[26ch]">{h1}</h1>
        {(lead || actions) && <div className="mt-6 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-12">{lead}{actions}</div>}
      </>
    )
  }
  return (
    <section data-tone="dark" className="bg-night text-ink-muted">
      <SceneStage rounded={false} className="!p-0">
        <div className="container-x pb-12 pt-24 md:pb-16 md:pt-28 2xl:pb-28 2xl:pt-36">
          <Crumbs items={breadcrumb} className="mb-4 md:mb-6" />
          {body}
        </div>
      </SceneStage>
    </section>
  )
}

/** Content sections: [{ h2, text?, bullets?, steps?, note?, after? }]. text, bullets and after accept RichText markup.
    Heading on the left, words on the right, a hairline between them. */
export function ContentSections({ sections }) {
  return (
    <div className="divide-y divide-line">
      {sections.map((sec) => (
        <div key={sec.h2} className="grid gap-4 py-9 first:pt-0 last:pb-0 md:grid-cols-12 md:gap-10 md:py-12">
          <h2 className="text-h3 text-heading md:col-span-5 lg:pr-10">{sec.h2}</h2>
          <div className="text-copy text-body md:col-span-7">
            {sec.text && <p><RichText text={sec.text} /></p>}
            {sec.bullets && (
              <ul className={cn('divide-y divide-line border-y border-line', sec.text && 'mt-5')}>
                {sec.bullets.map((b) => <li key={b} className="py-3"><RichText text={b} /></li>)}
              </ul>
            )}
            {sec.steps && (
              <ol className={cn('list-decimal space-y-2 pl-5 marker:text-body-soft', sec.text && 'mt-5')}>
                {sec.steps.map((st) => <li key={st} className="pl-1">{st}</li>)}
              </ol>
            )}
            {sec.after && <p className="mt-5"><RichText text={sec.after} /></p>}
          </div>
        </div>
      ))}
    </div>
  )
}

/** Phones only: opens the rest of a long list. The hidden rows are always in the DOM. */
function ShowAll({ onClick, children }) {
  return <button type="button" onClick={onClick} className={cn('btn-outline mt-5 w-full md:hidden', FOCUS)}>{children}</button>
}

/**
 * Comparison table: { heading, text?, cols: [], rows: [[]], after?, ours? }. First cell of a row is its header; cells accept
 * RichText markup. `ours`: index of the column (or, with oursRow, of the row) to mark. On phones each row becomes a short
 * labelled list (two or three rows, then a button for the rest), so nothing has to be scrolled sideways.
 */
export function CompareTable({ compare }) {
  const [all, setAll] = useState(false)
  if (!compare) return null
  const { heading, text, cols, rows, after, ours, oursRow } = compare
  const on = (r, c) => c === ours || r === oursRow
  return (
    <div>
      {heading && <h2 className="max-w-[24ch] text-h2 text-heading">{heading}</h2>}
      {text && <p className="mt-4 max-w-3xl text-copy text-body"><RichText text={text} /></p>}
      <table role="table" className="mt-7 w-full text-left text-base max-md:block md:mt-10 md:table-fixed">
        <thead role="rowgroup" className="max-md:sr-only">
          <tr role="row">
            {cols.map((c, i) => <th role="columnheader" key={c} scope="col" className={cn('border-b border-heading px-5 pb-3 align-bottom text-sm font-semibold first:pl-0', i === ours ? 'text-accent' : 'text-heading')}>{c}</th>)}
          </tr>
        </thead>
        <tbody role="rowgroup" className="max-md:block">
          {rows.map((r, ri) => (
            <tr role="row" key={r[0]} className={cn('border-b border-line max-md:block max-md:py-4 max-md:first:border-t', !all && rows.length > 3 && ri > 1 && ri !== oursRow && 'max-md:hidden')}>
              {r.map((cell, i) => i === 0
                ? <th role="rowheader" key={i} scope="row" className={cn('py-4 pr-5 align-top font-semibold max-md:block max-md:p-0 max-md:pb-2 max-md:text-h4', on(ri, -1) ? 'text-accent' : 'text-heading')}><RichText text={cell} /></th>
                : (
                  <td role="cell" key={i} className={cn('px-5 py-4 align-top max-md:grid max-md:grid-cols-[38%_1fr] max-md:gap-3 max-md:px-0 max-md:py-1', on(ri, i) ? 'font-medium text-heading md:bg-heading/[0.035]' : 'text-body')}>
                    {cols.length > 2 && <span className="text-sm leading-6 text-body-soft md:hidden">{cols[i]}</span>}
                    <span><RichText text={cell} /></span>
                  </td>
                ))}
            </tr>
          ))}
        </tbody>
      </table>
      {!all && rows.length > 3 && <ShowAll onClick={() => setAll(true)}>Show the full comparison</ShowAll>}
      {after && <p className="mt-6 max-w-3xl text-copy text-body"><RichText text={after} /></p>}
    </div>
  )
}

/** The plain text of RichText markup: what a visitor reads, for JSON-LD. */
export const plainText = (t = '') => String(t).replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')

/** One question. All answers stay in the DOM (native details). An entry may carry `rich`, `bullets` and `after` instead of plain `a`. */
export function FaqRows({ faqs, className }) {
  const [all, setAll] = useState(false)
  const cut = faqs.length > 8 && !all
  return (
    <div className={className}>
      <div className="divide-y divide-line border-y border-line">
        {faqs.map((f, i) => (
          <details key={f.q} className={cn('group', cut && i > 5 && 'max-md:hidden')}>
            <summary className={cn('flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-5 rounded py-3.5 text-heading transition-colors hover:text-accent [&::-webkit-details-marker]:hidden', FOCUS)}>
              <h3 className="font-body text-copy font-medium leading-snug text-current">{f.q}</h3>
              <Plus className="h-5 w-5 shrink-0 text-body-soft transition-transform duration-200 group-open:rotate-45" aria-hidden />
            </summary>
            <div className="max-w-[68ch] pb-6 pr-8 text-copy text-body">
              {(f.rich || !f.bullets) && <p>{f.rich ? <RichText text={f.rich} /> : f.a}</p>}
              {f.bullets && <ul className="list-disc space-y-2 pl-5 marker:text-body-soft [&:not(:first-child)]:mt-3">{f.bullets.map((b) => <li key={b}><RichText text={b} /></li>)}</ul>}
              {f.after && <p className="mt-3"><RichText text={f.after} /></p>}
            </div>
          </details>
        ))}
      </div>
      {cut && <ShowAll onClick={() => setAll(true)}>Show all {faqs.length} questions</ShowAll>}
    </div>
  )
}

/** FAQ accordion (all answers in the DOM; the same text feeds FAQPage JSON-LD). `children` sit under the heading. */
export function FaqList({ faqs, heading = 'Frequently asked questions', tone = 'white', children, after }) {
  if (!faqs?.length) return null
  return (
    <Section tone={tone} id="faq" className="py-12 md:py-20 2xl:py-28">
      <div className="grid gap-7 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 className="max-w-[12ch] text-h2 text-heading max-lg:max-w-none">{heading}</h2>
            {children}
          </div>
        </div>
        {after ? <div className="lg:col-span-8"><FaqRows faqs={faqs} />{after}</div> : <FaqRows faqs={faqs} className="lg:col-span-8" />}
      </div>
    </Section>
  )
}

/** A set of links as a quiet hairline list: heading on the left, the whole row is the link. `cta` on an item is still accepted, not shown. */
export function LinkCards({ heading, intro, items, tone = 'alt', id }) {
  if (!items?.length) return null
  const many = items.length > 3
  return (
    <Section tone={tone} id={id}>
      <div className={many ? undefined : 'grid gap-6 lg:grid-cols-12 lg:gap-10'}>
        <div className={many ? undefined : 'lg:col-span-4'}>
          <h2 className="text-h2 text-heading">{heading}</h2>
          {intro && <p className="mt-3 max-w-2xl text-copy text-body">{intro}</p>}
        </div>
        <ul className={many ? 'mt-7 grid gap-x-12 border-t border-line md:mt-10 md:grid-cols-2' : 'border-t border-line lg:col-span-8'}>
          {items.map((it) => (
            <li key={it.to} className="border-b border-line">
              <Link to={it.to} className={cn('group flex h-full min-h-[64px] items-center justify-between gap-6 rounded py-4', FOCUS)}>
                <span className="min-w-0">
                  <span className="block text-h4 text-heading transition-colors group-hover:text-accent">{it.label}</span>
                  {it.desc && <span className="mt-1 block text-base text-body">{it.desc}</span>}
                </span>
                <ArrowRight className="h-5 w-5 shrink-0 text-body-soft transition-colors group-hover:text-accent" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

/** All related links of a page in one block of plain text columns: groups [{ title, items: [{ label, to }], wide? = full width on phones }]. */
export function RelatedLinks({ groups, heading = 'Related pages', tone = 'alt', id = 'related' }) {
  const uid = useId()
  const list = groups.filter((g) => g.items?.length)
  if (!list.length) return null
  return (
    <Section tone={tone} id={id} className="py-12 md:py-16 2xl:py-20">
      <h2 className="sr-only">{heading}</h2>
      <div className={cn('grid grid-cols-2 gap-x-6 gap-y-8 sm:gap-x-10 lg:grid-cols-[repeat(var(--n),auto)]', list.length > 2 ? 'lg:justify-between' : 'lg:justify-start lg:gap-x-28')} style={{ '--n': list.length }}>
        {list.map((g, i) => (
          <div key={g.title} className={cn('min-w-0 lg:max-w-[21rem]', g.wide && 'max-md:order-last max-md:col-span-2')}>
            <h3 id={`${uid}${i}`} className="font-body text-base font-semibold text-heading">{g.title}</h3>
            <ul aria-labelledby={`${uid}${i}`} className="mt-2">
              {g.items.map((it) => (
                <li key={it.to}><Link to={it.to} className={cn('inline-flex min-h-[44px] items-center rounded py-1.5 text-base leading-snug text-body underline-offset-4 hover:text-accent hover:underline md:min-h-[36px]', FOCUS)}>{it.label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

// Link item builders for cross-links. Names and one-line descriptions come from the menu data (data/site.js),
// so these helpers do not pull the full page texts into other pages' bundles.
const pick = (items, base) => (slugs) => slugs.map((s) => items.find((i) => i.to === `${base}/${s}`)).filter(Boolean)
  .map((i) => ({ label: i.label, to: i.to, desc: i.desc }))
export const softwareItems = pick(softwareMega.items, '/software')
export const industryItems = pick(industriesMega.items, '/industries')
// Only the two indexable location pages; the noindex ones (Gurugram, Noida) stay out of link lists.
export const locationItems = pick([
  { label: 'Dwarka', to: '/locations/dwarka', desc: 'Our office in Sector 5. Visit by appointment.' },
  { label: 'West Delhi', to: '/locations/west-delhi', desc: 'Janakpuri, Vikaspuri, Uttam Nagar, Palam and Tilak Nagar.' },
], '/locations')
