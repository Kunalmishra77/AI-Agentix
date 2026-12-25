import { useMemo, useState } from 'react'
import Section from '../common/Section'
import SectionHeading from '../common/SectionHeading'
import './tool.css'

const inr = (n) => Math.round(n).toLocaleString('en-IN')

function Field({ i, value, set }) {
  const [draft, setDraft] = useState(null) // what is being typed, before it is a valid number
  const commit = (raw) => {
    const n = Number(raw)
    if (raw !== '' && Number.isFinite(n)) set(Math.min(i.max, Math.max(i.min, n)))
    setDraft(null)
  }
  return (
    <div className="flex flex-1 flex-col justify-center border-b border-line px-5 pb-2 pt-5 last:border-0 md:px-8">
      <div className="flex items-center justify-between gap-4">
        <label htmlFor={`calc-${i.key}`} className="text-copy text-heading">{i.label}</label>
        <span className="flex h-11 shrink-0 items-center rounded-[10px] border border-heading/20 px-3 text-copy font-semibold text-heading focus-within:border-heading">
          {i.prefix && <span aria-hidden>{i.prefix}</span>}
          <input
            id={`calc-${i.key}`} type="number" inputMode="numeric" min={i.min} max={i.max} step="any" value={draft ?? value}
            onChange={(e) => { setDraft(e.target.value); const n = Number(e.target.value); if (e.target.value && n >= i.min && n <= i.max) set(n) }}
            onBlur={(e) => commit(e.target.value)}
            className="agx-num h-full min-w-[2.75rem] bg-transparent text-right tabular-nums outline-none" style={{ width: `${String(draft ?? value).length + 0.6}ch` }}
          />
          {i.unit && <span aria-hidden className="ml-1.5 font-normal text-body-soft">{i.unit}</span>}
        </span>
      </div>
      <input
        type="range" aria-label={i.label} min={i.min} max={i.max} step={i.step || 1} value={value} onChange={(e) => { setDraft(null); set(Number(e.target.value)) }}
        className="agx-range mt-1" style={{ '--p': `${((value - i.min) / (i.max - i.min)) * 100}%` }}
      />
    </div>
  )
}

/** Two amounts that make up the total, to scale. */
function Split({ parts }) {
  const total = parts.reduce((t, p) => t + p.value, 0) || 1
  return (
    <div className="mt-8">
      <div className="flex h-3 gap-0.5 overflow-hidden rounded-[4px]" aria-hidden>
        {parts.map((p, i) => <span key={p.label} className={i === parts.length - 1 ? 'bg-accent' : 'bg-white/35'} style={{ width: `${(p.value / total) * 100}%` }} />)}
      </div>
      <dl className="mt-4 grid gap-2">
        {parts.map((p, i) => (
          <div key={p.label} className="flex items-baseline justify-between gap-4 text-copy">
            <dt className="flex items-baseline gap-2.5 text-white/75"><span aria-hidden className={`h-2 w-2 shrink-0 rounded-[2px] ${i === parts.length - 1 ? 'bg-accent' : 'bg-white/35'}`} />{p.label}</dt>
            <dd className="shrink-0 font-semibold tabular-nums text-white">{p.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

/** Stock falling day by day: order at the reorder point, delivery lands as the safety stock begins. */
function StockChart({ daily, lead, safety }) {
  const point = daily * (lead + safety)
  const top = point * 1.45 || 1
  const days = top / daily // days until zero
  const x = (d) => (d / days) * 300
  const y = (u) => 118 - (u / top) * 104
  const order = (top - point) / daily
  const land = order + lead
  return (
    <figure className="mt-8">
      <svg viewBox="0 0 300 140" className="w-full" aria-hidden="true">
        <line x1="0" x2="300" y1="118" y2="118" stroke="rgba(255,255,255,.28)" />
        <rect x="0" y={y(daily * safety)} width="300" height={118 - y(daily * safety)} fill="rgba(255,255,255,.08)" />
        <line x1="0" x2="300" y1={y(point)} y2={y(point)} stroke="rgba(255,255,255,.4)" strokeDasharray="3 4" />
        <polyline points={`0,${y(top)} ${x(order)},${y(point)}`} fill="none" stroke="#fff" strokeWidth="2.5" />
        <polyline points={`${x(order)},${y(point)} ${x(land)},${y(daily * safety)} ${x(land)},${y(top)}`} fill="none" stroke="#F26522" strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx={x(order)} cy={y(point)} r="5" fill="#F26522" />
        <g fontSize="11" fontFamily="Hanken Grotesk, sans-serif" fill="rgba(255,255,255,.8)">
          <text x={x(order)} y="134" textAnchor="middle">Order</text>
          <text x={x(land)} y="134" textAnchor={x(land) > 270 ? 'end' : 'middle'}>Delivery</text>
        </g>
      </svg>
    </figure>
  )
}

/**
 * Calculator on the visitor's own numbers. No assumed improvement, only arithmetic.
 * signature = { inputs: [{ key, label, min, max, step, default, unit, prefix }],
 *   outputs: [{ key, label, unit, prefix, compute(vals) }], main: output key shown large (default: last),
 *   sum: (vals) => the working in words, split: true draws the other outputs as one bar, or a function (vals) => [{ label, value }], chart: 'stock' }
 */
export default function SignatureCalculator({ signature: s, tone = 'white' }) {
  const [vals, setVals] = useState({})
  const v = useMemo(() => Object.fromEntries(s.inputs.map((i) => [i.key, vals[i.key] ?? i.default])), [vals, s.inputs])
  const out = s.outputs.map((o) => { const value = o.compute(v); return { ...o, value, text: `${o.prefix || ''}${inr(value)}${o.unit ? ` ${o.unit}` : ''}` } })
  const main = out.find((o) => o.key === s.main) || out[out.length - 1]
  const others = out.filter((o) => o !== main)
  return (
    <Section tone={tone}>
      <SectionHeading heading={s.heading} sub={s.chart ? s.body : undefined} max="max-w-4xl" />
      <div className="mt-8 grid overflow-hidden rounded-card border border-line md:mt-12 lg:grid-cols-12">
        <div className="flex flex-col bg-white lg:col-span-7">
          {s.inputs.map((i) => <Field key={i.key} i={i} value={v[i.key]} set={(n) => setVals((x) => ({ ...x, [i.key]: n }))} />)}
        </div>
        <div data-tone="dark" className="flex flex-col bg-night p-6 text-white md:p-10 lg:col-span-5">
          <p className="text-copy text-white/75">{main.label}</p>
          <output aria-live="polite" className="mt-2 block break-words font-display text-display tabular-nums">{main.prefix}{inr(main.value)}{main.unit && <span className="ml-2 text-h3 text-white/75">{main.unit}</span>}</output>
          {s.sum && <p className="mt-3 text-caption tabular-nums text-white/65">{s.sum(v)}</p>}
          <div className="mt-auto">
            {s.chart === 'stock' && <StockChart {...v} />}
            {s.split ? <Split parts={typeof s.split === 'function' ? s.split(v).map((p) => ({ ...p, text: inr(p.value) })) : others} /> : (
              <dl className="mt-8 border-t border-white/15">
                {others.map((o) => <div key={o.key} className="flex items-baseline justify-between gap-4 border-b border-white/15 py-3 text-copy last:border-0 last:pb-0"><dt className="text-white/75">{o.label}</dt><dd className="shrink-0 font-semibold tabular-nums">{o.text}</dd></div>)}
              </dl>
            )}
          </div>
        </div>
      </div>
      {s.note && <p className="mt-4 text-caption text-body-soft">{s.note}</p>}
    </Section>
  )
}
