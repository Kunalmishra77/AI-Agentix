import { ChatScene, CallScene, RecordScene } from '../scenes'

/* Short forms for writing scene content. All of it is sample data. */
export const chip = (kind, text) => ({ chip: kind, text })
export const two = (text, sub, avatar) => ({ text, sub, avatar })

/** Table from arrays. cols: 'Label' or ['Label', width, 'right'|'wide'...]; rows: arrays in the same order. */
export function Table({ cols, rows, on = -1, ...rest }) {
  const columns = cols.map((c, i) => {
    const [label, width, ...f] = [].concat(c)
    return { key: `c${i}`, label, width, align: f.includes('right') ? 'right' : undefined, wide: f.includes('wide') }
  })
  return <RecordScene {...rest} columns={columns} highlight={on} rows={rows.map((r) => Object.fromEntries(r.map((v, i) => [`c${i}`, v])))} />
}

/** Chat from lines: ['c', text, time] is the customer, ['a', text, time] is the agent. */
export const Chat = ({ who, lines, ...rest }) => (
  <ChatScene customer={who} messages={lines.map(([f, text, time]) => ({ from: f === 'c' ? 'customer' : 'agent', text, time }))} {...rest} />
)

/** Call from lines: ['ai', text] or ['Name', text]. */
export const Call = ({ lines, ...rest }) => <CallScene lines={lines.map(([who, text]) => ({ who, text }))} {...rest} />
