import { Link, useLocation } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { autoBreadcrumb } from '../../lib/seo'

/**
 * Visible breadcrumb laid over the top of a dark page hero, just under the fixed nav.
 * Uses the same crumbs as the BreadcrumbList JSON-LD (autoBreadcrumb), so the two always match.
 * The page's <main> must be `relative`. Renders nothing on the home page.
 */
export default function HeroBreadcrumb({ title, crumbs }) {
  const { pathname } = useLocation()
  const items = crumbs || autoBreadcrumb(pathname, title)
  if (items.length < 2) return null
  return (
    <nav aria-label="Breadcrumb" className="pointer-events-none absolute inset-x-0 top-[78px] z-20 md:top-[84px]">
      <div className="container-x">
        <ol className="pointer-events-auto flex min-w-0 items-center gap-1.5 text-xs text-white/70 md:text-sm">
          {items.map((b, i) => {
            const last = i === items.length - 1
            return (
              <li key={b.path} className={`flex items-center gap-1.5 ${last ? 'min-w-0' : 'shrink-0'}`}>
                {i > 0 && <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden />}
                {last
                  ? <span aria-current="page" className="truncate text-white">{b.name}</span>
                  : <Link to={b.path} className="hover:text-white">{b.name}</Link>}
              </li>
            )
          })}
        </ol>
      </div>
    </nav>
  )
}
