import { cn } from '../../lib/cn'

const MARK = {
  Live: 'bg-current',
  'In development': 'bg-[linear-gradient(90deg,currentColor_50%,transparent_50%)]',
  Prototype: '',
}

/** Project status in plain words: a full mark for Live, half for In development, empty for Prototype. */
export default function StatusBadge({ status, className }) {
  return (
    <span className={cn('inline-flex items-center gap-2 whitespace-nowrap text-caption font-medium', className)}>
      <span className={cn('h-2.5 w-2.5 shrink-0 rounded-full border-[1.5px] border-current', MARK[status])} aria-hidden />
      {status}
    </span>
  )
}
