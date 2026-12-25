import { Fragment } from 'react'
import { Scene, Head, Foot, Chip, Icon, inr, num } from './core'

const STATUS = { due: ['warn', 'Due'], overdue: ['hot', 'Overdue'], paid: ['ok', 'Paid'] }
const ITEMS = [{ name: 'AC service', qty: 3, rate: 1200 }, { name: 'Gas refill', qty: 1, rate: 2500 }]
const paise = (n) => Math.round(n * 100)

/** GST invoice. Subtotal, CGST + SGST (or IGST) and total are worked out from `items`, so they always add up. */
export default function InvoiceScene({
  tone, className, active, number = 'INV-0142', customer = 'Mehta Dental Clinic', items = ITEMS, gst = 18, igst = false, status = 'due',
  due = 'Due 15 January', reminder = 'Reminder sent on WhatsApp', reminderTime = '10:00 am', note, sample,
  label = 'GST invoice with items, tax and total, sample data',
}) {
  const sub = items.reduce((t, x) => t + paise(x.qty * x.rate), 0)
  const half = Math.round((sub * gst) / 200)
  const taxes = igst ? [[`IGST ${gst}%`, Math.round((sub * gst) / 100)]] : [[`CGST ${gst / 2}%`, half], [`SGST ${gst / 2}%`, half]]
  const total = sub + taxes.reduce((t, x) => t + x[1], 0)
  const [kind, word] = STATUS[status] || STATUS.due
  return (
    <Scene {...{ tone, className, active, label }}>
      <Head icon="invoice" title={`Invoice ${number}`} sub={customer} end={<Chip kind={kind}>{word}</Chip>} />
      <div className="sc-inv sc-m"><span className="sc-s">Item</span><span className="sc-s sc-r">Qty</span><span className="sc-s sc-r">Rate</span><span className="sc-s sc-r">Amount</span></div>
      {items.map((x) => (
        <div className="sc-inv" key={x.name}><span>{x.name}</span><span className="sc-r">{x.qty}</span><span className="sc-r">{num(x.rate)}</span><span className="sc-r">{num(x.qty * x.rate)}</span></div>
      ))}
      <div className="sc-sum">
        <span className="sc-m">Subtotal</span><span>{num(sub / 100)}</span>
        {taxes.map(([k, v]) => <Fragment key={k}><span className="sc-m">{k}</span><span>{num(v / 100)}</span></Fragment>)}
      </div>
      <div className="sc-total"><span><span className="sc-b">Total</span>{due && <><br /><span className="sc-s sc-m">{due}</span></>}</span><span className="sc-big">{inr(total / 100)}</span></div>
      {reminder && (
        <div className="sc-done sc-a" style={{ '--i': 1 }}><Icon icon="whatsapp" small /><span className="sc-fill">{reminder}</span><span className="sc-s sc-m">{reminderTime}</span></div>
      )}
      <Foot note={note} sample={sample} />
    </Scene>
  )
}
