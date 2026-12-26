import { cn } from '../../lib/cn'

/** Section wrapper: one vertical rhythm for the whole site. tone: white | alt (cool mist) | dark (ink) | night (video blue-black). */
const TONES = {
  white: 'bg-surface text-body',
  alt: 'bg-surface-alt text-body',
  dark: 'bg-ink text-ink-muted',
  night: 'bg-night text-ink-muted',
}

export default function Section({ id, tone = 'white', className = '', containerClassName = '', children, full = false }) {
  return (
    <section id={id} data-tone={tone === 'dark' || tone === 'night' ? 'dark' : 'light'} data-bg={tone} className={cn('py-16 md:py-24 2xl:py-32', TONES[tone], className)}>
      {full ? children : <div className={cn('container-x', containerClassName)}>{children}</div>}
    </section>
  )
}
