import { Scene, Head, Foot, Chip, num } from './core'

/** Broadcast of an approved WhatsApp template. Percentages are worked out from the counts, all as a share of `sent`. */
export default function CampaignScene({
  tone, className, active, title = 'Service reminder', sub = 'WhatsApp template', status = 'Approved',
  message = 'Namaste Rohit ji, your AC service is due this month. Shall we book a visit?', button = 'Book a visit',
  sent = 500, delivered = 482, read = 391, replied = 64, note = 'Sent to opted-in customers', sample,
  label = 'WhatsApp campaign with delivered, read and replied counts, sample data',
}) {
  const steps = [['Delivered', delivered], ['Read', read], ['Replied', replied]]
  return (
    <Scene {...{ tone, className, active, label }}>
      <Head icon="whatsapp" title={title} sub={sub} end={<Chip kind="ok">{status}</Chip>} />
      <div className="sc-two">
        <div className="sc-tpl"><div className="sc-msg"><div className="sc-body">{message}</div>{button && <div className="sc-cta">{button}</div>}</div></div>
        <div className="sc-pad">
          <div className="sc-row"><span className="sc-m">Sent</span><span className="sc-b">{num(sent)}</span></div>
          {steps.map(([k, v], i) => (
            <div className="sc-step" key={k}>
              <div><span className="sc-m">{k}</span><span><span className="sc-b">{num(v)}</span> <span className="sc-s sc-m">{Math.round((v / sent) * 100)}%</span></span></div>
              <span className="sc-track"><i className="sc-gx" style={{ '--v': (v / sent) * 100, '--i': i }} /></span>
            </div>
          ))}
        </div>
      </div>
      <Foot note={note} sample={sample} />
    </Scene>
  )
}
