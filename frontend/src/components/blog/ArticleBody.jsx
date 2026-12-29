import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { RichText, FaqRows } from '../seo-pages/PageParts'
import { headingId } from './format'
import { cn } from '../../lib/cn'

const MEASURE = 'max-w-[66ch]'
const QUICK = '**Quick answer:** '

/** Every row stays visible: on phones a row becomes its first cell as a title, then label and value lines. */
function Table({ head, rows }) {
  return (
    <table role="table" className="mt-7 w-full border-t border-heading text-left text-base max-md:block md:mt-9">
      <thead role="rowgroup" className="max-md:sr-only">
        <tr role="row">{head.map((h) => <th role="columnheader" key={h} scope="col" className="border-b border-line py-3 pr-6 align-bottom text-sm font-semibold text-heading last:pr-0">{h}</th>)}</tr>
      </thead>
      <tbody role="rowgroup" className="max-md:block">
        {rows.map((r) => {
          const total = r[0] === 'Total'
          return (
            <tr role="row" key={r[0]} className={cn('border-b max-md:block max-md:py-4', total ? 'border-heading' : 'border-line')}>
              <th role="rowheader" scope="row" className="py-3.5 pr-6 align-top font-semibold text-heading max-md:block max-md:p-0 max-md:pb-1.5 max-md:text-copy md:w-[27%]"><RichText text={r[0]} /></th>
              {r.slice(1).map((c, i) => (
                <td role="cell" key={head[i + 1]} className={cn('py-3.5 pr-6 align-top last:pr-0 max-md:block max-md:p-0 max-md:pt-1', total ? 'font-semibold text-heading' : 'text-body')}>
                  <span className="block text-caption font-normal text-body-soft md:hidden">{head[i + 1]}</span>
                  <span className={cn(/^Rs [\d,.]+$/.test(c) && 'tabular-nums')}><RichText text={c} /></span>
                </td>
              ))}
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

function Block({ b, first }) {
  switch (b.type) {
    case 'h2': return <h2 id={headingId(b.text)} className="max-w-[34ch] scroll-mt-24 pt-11 text-h3 text-heading md:pt-14">{b.text}</h2>
    case 'ul': return <ul className={cn('mt-5 list-disc space-y-3 pl-5 text-copy text-body marker:text-body-soft', MEASURE)}>{b.items.map((t) => <li key={t} className="pl-1"><RichText text={t} /></li>)}</ul>
    case 'ol': return <ol className={cn('mt-5 list-decimal space-y-3 pl-6 text-copy text-body marker:font-medium marker:text-heading', MEASURE)}>{b.items.map((t) => <li key={t} className="pl-1.5"><RichText text={t} /></li>)}</ol>
    case 'table': return <Table {...b} />
    case 'quote': return <blockquote className={cn('mt-5 border-l-4 border-accent pl-5 text-copy italic text-heading', MEASURE)}><p><RichText text={b.text} /></p></blockquote>
    default:
      if (b.text.startsWith(QUICK)) {
        return (
          <div className={cn('rounded-card bg-surface-alt p-6 md:w-fit md:p-8', !first && 'mt-6')}>
            <p className="max-w-[62ch] text-lead text-heading"><strong className="font-semibold">Quick answer.</strong> <RichText text={b.text.slice(QUICK.length)} /></p>
          </div>
        )
      }
      return <p className={cn(first ? 'text-lead text-heading' : 'mt-5 text-copy text-body', MEASURE)}><RichText text={b.text} /></p>
  }
}

function TocLinks({ items, active, onPick }) {
  return (
    <ol className="space-y-0.5">
      {items.map((h) => (
        <li key={h.id}>
          <a href={`#${h.id}`} onClick={onPick} aria-current={active === h.id ? 'location' : undefined}
            className={cn('block rounded py-2 text-base leading-snug transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:py-1.5 lg:text-sm', active === h.id ? 'font-semibold text-heading' : 'text-body')}>
            {h.text}
          </a>
        </li>
      ))}
    </ol>
  )
}

/** Article text with its contents list: beside the text on laptops, folded above it on phones. */
export default function ArticleBody({ post, children }) {
  const items = [...post.blocks.filter((b) => b.type === 'h2').map((b) => b.text), post.faqsHeading].map((text) => ({ text, id: headingId(text) }))
  const [active, setActive] = useState(null)
  useEffect(() => {
    let frame = 0
    const read = () => {
      frame = 0
      const passed = items.filter((h) => (document.getElementById(h.id)?.getBoundingClientRect().top ?? Infinity) < 160)
      setActive(passed.length ? passed[passed.length - 1].id : null)
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(read) }
    read()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame) }
  }, [post.slug]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14 xl:grid-cols-[17rem_minmax(0,1fr)] xl:gap-20">
      <nav aria-label="On this page" className="hidden lg:block">
        <div className="sticky top-28 max-h-[calc(100vh-9rem)] overflow-y-auto pr-2">
          <p className="mb-2 text-sm font-semibold text-heading">On this page</p>
          <TocLinks items={items} active={active} />
        </div>
      </nav>
      <article className="min-w-0">
        <details className="group mb-7 border-y border-line lg:hidden">
          <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between rounded text-base font-semibold text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent [&::-webkit-details-marker]:hidden">
            On this page <ChevronDown className="h-5 w-5 text-body-soft transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <nav aria-label="On this page" className="pb-4"><TocLinks items={items} onPick={(e) => e.currentTarget.closest('details').removeAttribute('open')} /></nav>
        </details>
        {post.blocks.map((b, i) => <Block key={i} b={b} first={i === 0} />)}
        <h2 id={headingId(post.faqsHeading)} className="scroll-mt-24 pt-11 text-h3 text-heading md:pt-14">{post.faqsHeading}</h2>
        <FaqRows faqs={post.faqs} className="mt-7" />
        {children}
      </article>
    </div>
  )
}
