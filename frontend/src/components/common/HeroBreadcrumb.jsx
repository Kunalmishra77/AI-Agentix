import { Link, useLocation } from 'react-router-dom'
import { autoBreadcrumb } from '../../lib/seo'
import { cn } from '../../lib/cn'

/**
 * Visible breadcrumb laid over the top of a dark page hero, just under the fixed nav.
 * Uses the same crumbs as the BreadcrumbList JSON-LD (autoBreadcrumb), so the two always match.
 * tone="light" for a page whose top is light. The page's <main> must be `relative`. Renders nothing on the home page.
 */
export default function HeroBreadcrumb({ title, crumbs, tone = 'dark' }) {
  const { pathname } = useLocation()
  const items = crumbs || autoBreadcrumb(pathname, title)
  if (items.length < 2) return null
  const light = tone === 'light'
  return (
    <nav aria-label="Breadcrumb" className="pointer-events-none absolute inset-x-0 top-[78px] z-20 md:top-[84px]">
      <div className="container-x">
        <ol className={cn('pointer-events-auto flex min-w-0 items-center text-caption', light ? 'text-body' : 'text-white/65')}>
          {items.map((b, i) => {
            const last = i === items.length - 1
            return (
              <li key={b.path} className={cn('flex items-center', last ? 'min-w-0' : 'shrink-0')}>
                {i > 0 && <span className="px-2 opacity-50" aria-hidden>/</span>}
                {last
                  ? <span aria-current="page" className={cn('truncate', light ? 'text-heading' : 'text-white/90')}>{b.name}</span>
                  : <Link to={b.path} className={cn('-my-3 rounded py-3 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent', light ? 'hover:text-heading' : 'hover:text-white')}>{b.name}</Link>}
              </li>
            )
          })}
        </ol>
      </div>
    </nav>
  )
}
