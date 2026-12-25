import { cn } from '../../lib/cn'
import { COVERS } from './covers'

const TONES = {
  night: 'bg-night text-white [--soft:rgba(255,255,255,.66)] [--rule:rgba(255,255,255,.16)] [--mark:#F26522]',
  mist: 'bg-[#E3E9F1] text-heading [--soft:#4A5261] [--rule:rgba(18,20,26,.16)] [--mark:#D4541A]',
  sand: 'bg-[#F3E3D6] text-heading [--soft:#5B4F47] [--rule:rgba(18,20,26,.16)] [--mark:#D4541A]',
  orange: 'bg-accent-cta text-white [--soft:rgba(255,255,255,.92)] [--rule:rgba(255,255,255,.3)] [--mark:#fff]',
}
// Type inside a poster scales with the poster itself (cqw), like type inside a picture.
const CAP = 'text-[max(12px,3.4cqw)] leading-[1.25] text-[color:var(--soft)]'
const BIG = 'block font-display font-semibold tracking-[-0.03em]'

function Names({ figure, caption, names }) {
  return (
    <div className="grid h-full grid-cols-[1.05fr_1fr] gap-[5cqw]">
      <div className="flex flex-col justify-between">
        <span className={cn(BIG, 'text-[52cqw] leading-[.72] text-[color:var(--mark)]')}>{figure}</span>
        <span className={CAP}>{caption}</span>
      </div>
      <ul className="flex flex-col justify-between font-display text-[4.6cqw] font-medium leading-none">
        {names.map((n) => <li key={n} className="flex-1 border-t border-[color:var(--rule)] pt-[1.5cqw] last:flex-none">{n}</li>)}
      </ul>
    </div>
  )
}

/** Bars are drawn to scale: the longest is the dearest message. */
function Rates({ figure, caption, rows }) {
  const max = Math.max(...rows.map((r) => r[1]))
  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        <p className={cn(BIG, 'text-[17cqw] leading-[.8]')}>{figure}</p>
        <p className={cn(CAP, 'mt-[3.4cqw]')}>{caption}</p>
      </div>
      <ul className="space-y-[1.9cqw]">
        {rows.map(([label, v], i) => (
          <li key={label}>
            <span className={cn('flex justify-between', CAP)}><span>{label}</span><span className="tabular-nums">{v}</span></span>
            <span className={cn('mt-[.8cqw] block h-[2cqw]', i ? 'bg-current' : 'bg-[color:var(--mark)]')} style={{ width: `${(v / max) * 100}%` }} />
          </li>
        ))}
      </ul>
    </div>
  )
}

function Series({ rows }) {
  return (
    <div className="flex h-full flex-col justify-between">
      {rows.map(([n, t], i) => (
        <div key={n} className={cn(i && 'border-t border-[color:var(--rule)] pt-[4cqw]')}>
          <p className={cn(BIG, 'text-[24cqw] leading-[.78] tabular-nums', !i && 'text-[color:var(--mark)]')}>{n}</p>
          <p className={cn(CAP, 'mt-[2cqw]')}>{t}</p>
        </div>
      ))}
    </div>
  )
}

function Question({ text, caption }) {
  return (
    <div className="flex h-full flex-col justify-between">
      <p className={cn(BIG, 'max-w-[9ch] text-[17.5cqw] leading-[.92]')}>{text}</p>
      <p className={CAP}>{caption}</p>
    </div>
  )
}

function Verbs({ rows }) {
  return (
    <div className="flex h-full flex-col justify-between">
      {rows.map(([who, what], i) => (
        <div key={who} className={cn('flex-1', i && 'border-t border-[color:var(--rule)] pt-[2.6cqw]')}>
          <p className={CAP}>{who}</p>
          <p className={cn(BIG, 'mt-[.6cqw] text-[12.4cqw] leading-none', i === 2 && 'text-[color:var(--mark)]')}>{what}</p>
        </div>
      ))}
    </div>
  )
}

/** Twenty chat bubbles to count, fading towards the oldest. */
function Enquiries({ count, caption }) {
  return (
    <div className="flex h-full flex-col justify-between">
      <div className="grid grid-cols-5 gap-x-[3cqw] gap-y-[2.8cqw]">
        {Array.from({ length: count }, (_, i) => (
          <span key={i} className={cn('h-[9.6cqw] rounded-[2.4cqw] rounded-bl-[.4cqw]', i ? 'bg-current' : 'bg-[color:var(--mark)]')} style={i ? { opacity: Math.max(0.08, 1 - i * 0.05) } : undefined} />
        ))}
      </div>
      <p className="max-w-[15ch] font-display text-[7cqw] font-semibold leading-none tracking-[-0.02em]">{caption}</p>
    </div>
  )
}

const KINDS = { names: Names, rates: Rates, series: Series, question: Question, verbs: Verbs, enquiries: Enquiries }

/** Typographic cover of an article: one fact from it, set large. Decorative, the title stands beside it as text. */
export default function Poster({ slug, className }) {
  const cover = COVERS[slug]
  if (!cover) return null
  const Kind = KINDS[cover.kind]
  return (
    <div aria-hidden className={cn('overflow-hidden rounded-card [container-type:inline-size]', TONES[cover.tone], className)}>
      <div className="aspect-[4/3] w-full p-[6cqw]"><Kind {...cover} /></div>
    </div>
  )
}
