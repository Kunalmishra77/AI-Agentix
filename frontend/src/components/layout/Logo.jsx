import { Link } from 'react-router-dom'
import { cn } from '../../lib/cn'

/**
 * Real AGENTiX brand logo.
 * `dark` = sitting on a DARK background -> use the light/white logo.
 * `dark={false}` = on a LIGHT background -> use the dark logo.
 */
export default function Logo({ dark = true, className = '', imgClassName = 'h-11' }) {
  const src = dark ? '/agentix-logo-white.png' : '/agentix-logo-dark.png'
  return (
    <Link to="/" aria-label="AGENTiX Home" className={cn('inline-flex shrink-0 items-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-transparent', className)}>
      <img src={src} alt="AGENTiX" width="300" height="125" decoding="async" className={cn('w-auto', imgClassName)} />
    </Link>
  )
}
