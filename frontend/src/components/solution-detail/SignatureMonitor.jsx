import Section from '../common/Section'
import { cn } from '../../lib/cn'

const STATUS = { Running: 'text-[#6FDB9F]', 'Maintenance due': 'text-[#F0C56A]', Alert: 'text-[#FF9A6B]' }

/** Plant board with sample data: one row per line, OEE drawn to scale. signature.lines = [{ name, oee, status, detail? }] */
export default function SignatureMonitor({ signature: s }) {
  return (
    <Section tone="night">
      <div className="grid gap-x-12 gap-y-4 lg:grid-cols-12 lg:items-end">
        <h2 className="text-h2 text-white lg:col-span-7">{s.heading}</h2>
        <p className="text-copy text-white/75 lg:col-span-5">{s.body}</p>
      </div>
      <ul className="mt-10 border-t border-white/15 md:mt-14">
        {s.lines.map((l) => (
          <li key={l.name} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 gap-y-3 border-b border-white/15 py-5 md:grid-cols-[minmax(0,3fr)_minmax(0,5fr)_7rem] md:gap-x-10 md:py-6">
            <div>
              <h3 className="text-h3 text-white">{l.name}</h3>
              <p className="mt-1 text-caption text-white/70"><span className={cn('font-semibold', STATUS[l.status])}>{l.status}</span>{l.detail && `. ${l.detail}.`}</p>
            </div>
            <div aria-hidden className="relative col-span-2 row-start-2 h-3 rounded-[3px] bg-white/10 md:col-span-1 md:row-start-auto">
              <span className={cn('absolute inset-y-0 left-0 rounded-[3px]', l.status === 'Alert' ? 'bg-accent' : 'bg-white/45')} style={{ width: `${l.oee}%` }} />
            </div>
            <p className="text-right font-display text-h2 tabular-nums text-white">{l.oee}%<span className="block font-body text-caption tracking-normal text-white/65">OEE</span></p>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-caption text-white/65">{s.note} {s.footer}</p>
    </Section>
  )
}
