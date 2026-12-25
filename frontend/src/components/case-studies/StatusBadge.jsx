import { STATUS_NOTES } from '../../data/caseStudies'
import { cn } from '../../lib/cn'

const TONES = {
  Live: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  'In development': 'border-sky-200 bg-sky-50 text-sky-800',
  Prototype: 'border-amber-200 bg-amber-50 text-amber-900',
}

/** Plain-text project status: Live / In development / Prototype. */
export default function StatusBadge({ status, className }) {
  return (
    <span title={STATUS_NOTES[status]} className={cn('inline-flex rounded-pill border px-2.5 py-1 text-xs font-bold', TONES[status], className)}>
      {status}
    </span>
  )
}
