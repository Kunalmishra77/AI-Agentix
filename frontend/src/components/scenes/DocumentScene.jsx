import { Scene, Head, Foot, Chip } from './core'

const LINES = [
  { label: 'Invoice no.', value: 'SE/2041', field: 'Invoice no.' },
  { label: 'Date', value: '5 January', field: 'Date' },
  { label: 'Copper wire, 40 kg', value: '34,000' },
  { label: 'GST 18%', value: '6,120', field: 'GST' },
  { label: 'Total', value: '40,120', field: 'Total' },
]

/** A paper document read into fields. A line with `field` is marked on the paper and appears in the list on the right. */
export default function DocumentScene({
  tone, className, active, title = 'Purchase bill', sub = 'Photo received on WhatsApp', issuer = 'Shree Electricals', issuerField = 'Supplier', kind = 'Tax invoice',
  lines = LINES, status = 'Ready to check', note = 'Your team approves before it is saved', sample,
  label = 'A bill read by AI into fields for checking, sample data',
}) {
  const fields = [...(issuerField ? [[issuerField, issuer]] : []), ...lines.filter((l) => l.field).map((l) => [l.field, l.read || l.value])]
  return (
    <Scene {...{ tone, className, active, label }}>
      <Head icon="document" title={title} sub={sub} end={status && <Chip kind="ok">{status}</Chip>} />
      <div className="sc-two">
        <div className="sc-paperwrap">
          <div className="sc-paper">
            <div className="sc-ph">{issuerField ? <mark>{issuer}</mark> : <b>{issuer}</b>}<br /><span style={{ color: '#5A606C' }}>{kind}</span></div>
            {lines.map((l) => <div className="sc-pl" key={l.label}><span>{l.label}</span>{l.field ? <mark>{l.value}</mark> : <span>{l.value}</span>}</div>)}
          </div>
        </div>
        <div className="sc-pad" data-rows="">
          {fields.map(([k, v], i) => <div className="sc-row" key={k}><span className="sc-m">{k}</span><span className="sc-b sc-r sc-a" style={{ '--i': i }}>{v}</span></div>)}
        </div>
      </div>
      <Foot note={note} sample={sample} />
    </Scene>
  )
}
