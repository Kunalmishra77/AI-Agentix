import { cn } from '../../lib/cn'

/**
 * Section heading: one strong line and, only if it adds something, one short sentence.
 * No eyebrow labels, no accent bars. `eyebrow` is ignored in the default variant; in the
 * "stacked" variant (home) it is the title and `heading` is the supporting line.
 */
export default function SectionHeading({ eyebrow, heading, sub, align = 'left', tone = 'light', variant = 'default', className = '', max = 'max-w-3xl' }) {
  const dark = tone === 'dark'
  const title = variant === 'stacked' ? eyebrow || heading : heading
  const line = variant === 'stacked' ? (eyebrow ? heading : sub) : sub
  return (
    <div className={cn('flex flex-col', align === 'center' && 'items-center text-center', className)}>
      {title && <h2 className={cn('text-h2', dark ? 'text-white' : 'text-heading', max)}>{title}</h2>}
      {line && <p className={cn('mt-4 text-lead', dark ? 'text-ink-muted' : 'text-body', 'max-w-2xl')}>{line}</p>}
    </div>
  )
}
