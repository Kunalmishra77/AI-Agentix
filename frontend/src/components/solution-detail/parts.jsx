import { useEffect, useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { cn } from '../../lib/cn'

const NAMES = /^(AGENTiX|WhatsApp|Instagram|Excel|Tally|Meta|Google|GST|AI|ID|OEE|RERA)\b/
/** List of short points as one readable sentence. Points that contain a comma are separated by semicolons. */
export function sentence(points) {
  const sep = points.some((p) => p.includes(',') || p.split(' ').length > 6) ? '; ' : ', '
  const [first, ...rest] = points
  return [first, ...rest.map((p) => (NAMES.test(p) || /^[A-Z]{2}/.test(p) ? p : p[0].toLowerCase() + p.slice(1)))].join(sep) + '.'
}

/** First sentence, then the rest. */
export function splitFirst(text) {
  const m = text.match(/^(.*?[a-z0-9)]\.)\s+(?=[A-Z])([\s\S]*)$/)
  return m ? [m[1], m[2]] : [text, '']
}

/** The page's two actions: one orange, one outlined. */
export function Actions({ ctas, dark, className }) {
  return (
    <div className={cn('flex flex-wrap gap-3', className)}>
      {ctas.map((c) => (
        <Link key={c.label} to={c.to} className={c.primary ? 'btn-primary' : dark ? 'btn border border-white/25 text-white hover:border-white/60 hover:bg-white/5' : 'btn-outline'}>
          {c.label}
        </Link>
      ))}
    </div>
  )
}

/** One hairline row that opens. Closed content stays in the HTML. */
export function Fold({ title, open, children, className }) {
  return (
    <details open={open} className={cn('group border-b border-line', className)}>
      <summary className="flex min-h-[60px] cursor-pointer list-none items-center gap-4 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent [&::-webkit-details-marker]:hidden">
        <h3 className="flex-1 font-body text-copy font-semibold tracking-normal text-heading">{title}</h3>
        <Plus className="h-5 w-5 shrink-0 text-body transition-transform duration-200 group-open:rotate-45" aria-hidden />
      </summary>
      <div className="max-w-[68ch] pb-6 pr-9 text-copy text-body">{children}</div>
    </details>
  )
}

const useIsoLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect

/** Opening a lower row closes one above it. Call hold(element) before the change and the row stays under the finger. */
export function useHold(dep) {
  const held = useRef(null)
  useIsoLayout(() => {
    const t = held.current
    held.current = null
    const moved = t ? t.el.getBoundingClientRect().top - t.top : 0
    if (moved) window.scrollBy({ top: moved, behavior: 'instant' })
  }, [dep])
  return (el) => { held.current = { el, top: el.getBoundingClientRect().top } }
}

/** Ordered steps hung on the orange line: across on wide screens, down the left edge on phones. */
export function StepLine({ steps }) {
  return (
    <ol className={cn('grid gap-x-6 md:gap-y-10 xl:grid-cols-[repeat(var(--n),minmax(0,1fr))]', steps.length % 4 === 0 ? 'md:grid-cols-4' : 'md:grid-cols-3')} style={{ '--n': steps.length }}>
      {steps.map((s, i) => (
        <li key={s.title} className="relative pb-6 pl-7 last:pb-0 md:pb-0 md:pl-0 md:pt-7">
          <span aria-hidden className={cn('absolute left-[4px] top-2 h-full w-0.5 bg-accent md:left-0 md:top-[4px] md:h-0.5 md:w-[calc(100%+1.5rem)]', (i + 1) % (steps.length % 4 === 0 ? 4 : 3) === 0 && 'md:max-xl:!w-full', i === steps.length - 1 && 'hidden md:block md:!w-full')} />
          <span aria-hidden className="absolute left-0 top-2 h-2.5 w-2.5 rounded-full bg-accent md:top-0" />
          <h3 className="text-h4">{s.title}</h3>
          {s.text && <p className="mt-1 text-caption text-body">{s.text}</p>}
        </li>
      ))}
    </ol>
  )
}
