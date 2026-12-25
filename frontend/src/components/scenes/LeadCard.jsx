import { Scene, Head, Foot, Chip, Icon } from './core'

const HEAT = { hot: ['hot', 'Hot'], warm: ['warn', 'Warm'], cold: ['info', 'Cold'] }
const SOURCES = { whatsapp: 'WhatsApp', call: 'Phone call', instagram: 'Instagram', website: 'Website' }

/** The lead as it lands in the CRM. */
export default function LeadCard({
  tone, className, active, title = 'New lead saved', name = 'Rohit Sharma', heat = 'hot', need = '2 BHK in Noida', source = 'whatsapp',
  fields = [{ label: 'Budget', value: 'Up to ₹80 lakh' }, { label: 'Moving', value: 'March' }],
  next = 'Site visit, Sat 11 am', note = 'Saved with the full chat', sample,
  label = 'A lead saved in the CRM with name, need, source and next step, sample data',
}) {
  const [kind, word] = HEAT[heat] || HEAT.warm
  const rows = [['Name', name], ['Needs', need], ...fields.map((f) => [f.label, f.value]), ['Source', SOURCES[source] || source]]
  return (
    <Scene {...{ tone, className, active, label }}>
      <Head icon="lead" brand title={title} end={<Chip kind={kind}>{word}</Chip>} />
      <div className="sc-pad" data-rows="">
        {rows.map(([k, v], i) => (
          <div className="sc-row" key={k}>
            <span className="sc-m">{k}</span>
            <span className="sc-b sc-r sc-a" style={{ '--i': i * 0.7, display: 'inline-flex', alignItems: 'center', gap: '.5em' }}>
              {k === 'Source' && SOURCES[source] && <Icon icon={source} small />}{v}
            </span>
          </div>
        ))}
        <div className="sc-row">
          <span className="sc-m">Next step</span>
          <span className="sc-b sc-r sc-a" style={{ '--i': rows.length * 0.7 }}>{next}</span>
        </div>
      </div>
      <Foot note={note} sample={sample} />
    </Scene>
  )
}
