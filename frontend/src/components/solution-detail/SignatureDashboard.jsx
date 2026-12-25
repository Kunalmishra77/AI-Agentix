import Section from '../common/Section'

/** The administrator's morning in four large figures. Sample data, and says so. */
export default function SignatureDashboard({ signature: s }) {
  return (
    <Section tone="night">
      <div className="grid gap-x-12 gap-y-4 lg:grid-cols-12 lg:items-end">
        <h2 className="text-h2 text-white lg:col-span-7">{s.heading}</h2>
        <p className="text-copy text-white/75 lg:col-span-5">{s.body}</p>
      </div>
      <dl className="mt-10 grid grid-cols-2 border-t border-white/15 md:mt-14 lg:grid-cols-4">
        {s.metrics.map((m) => (
          <div key={m.label} className="flex flex-col border-b border-white/15 py-6 pr-4 odd:border-r even:pl-5 md:py-8 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0">
            <dt className="order-2 mt-3 text-copy font-semibold text-white">{m.label}</dt>
            <dd className="order-1 font-display text-hero tabular-nums text-white">{m.value}</dd>
            <dd className="order-3 mt-0.5 text-caption text-white/65">{m.sub}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 text-caption text-white/65">{s.note} {s.footer}</p>
    </Section>
  )
}
