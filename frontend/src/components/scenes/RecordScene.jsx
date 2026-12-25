import { Scene, Head, Foot, Chip, Avatar } from './core'

const COLUMNS = [
  { key: 'token', label: 'Token', width: '3.2em' },
  { key: 'patient', label: 'Patient', width: '1.5fr' },
  { key: 'doctor', label: 'Doctor', width: '1.2fr', wide: true },
  { key: 'status', label: 'Status', width: '7.4em', align: 'right' },
]
const ROWS = [
  { token: '11', patient: { text: 'Simran Kaur', sub: '10:15 am' }, doctor: 'Dr Mehta', status: { chip: 'ok', text: 'Bill ready' } },
  { token: '12', patient: { text: 'Dev Saxena', sub: '10:30 am' }, doctor: 'Dr Mehta', status: { chip: 'hot', text: 'With doctor' } },
  { token: '13', patient: { text: 'Anika Das', sub: '10:45 am' }, doctor: 'Dr Rao', status: { chip: 'warn', text: 'Waiting' } },
  { token: '14', patient: { text: 'Kabir Ali', sub: '11:00 am' }, doctor: 'Dr Rao', status: { chip: 'info', text: 'Booked' } },
]

function Cell({ v }) {
  if (v == null || typeof v !== 'object' || v.$$typeof) return v ?? null
  if (v.chip) return <Chip kind={v.chip}>{v.text}</Chip>
  const body = <span className="sc-fill"><span className="sc-b">{v.text}</span>{v.sub && <><br /><span className="sc-s sc-m">{v.sub}</span></>}</span>
  return v.avatar ? <span className="sc-who"><Avatar name={v.text} />{body}</span> : body
}

/** Any list the business runs on: queue, rooms, renewals, stock, orders, admissions.
    columns: { key, label, width (any grid track: '1fr', '6em'), align, wide: true = hidden below 520px }
    rows: values are text, { text, sub, avatar } or { chip: 'ok'|'hot'|'warn'|'info'|'muted', text } */
export default function RecordScene({
  tone, className, active, title = "Today's queue", sub = 'OPD, Room 2', icon = 'list', end, columns = COLUMNS, rows = ROWS, highlight = 1, note, sample,
  label = `${title}: a table of ${columns.map((c) => c.label.toLowerCase()).join(', ')}, sample data`,
}) {
  const track = (cs) => cs.map((c) => { const w = c.width || '1fr'; return /fr$/.test(w) ? `minmax(0, ${w})` : w }).join(' ')
  const cols = { '--c': track(columns), '--cs': track(columns.filter((c) => !c.wide)) }
  const cell = (c, v) => <span key={c.key} className={c.align === 'right' ? 'sc-r' : undefined} data-wide={c.wide ? '' : undefined}>{v}</span>
  return (
    <Scene {...{ tone, className, active, label }}>
      <Head icon={icon} title={title} sub={sub} end={end} />
      <div style={cols}>
        <div className="sc-rec" data-h="">{columns.map((c) => cell(c, c.label))}</div>
        {rows.map((r, i) => <div key={i} className="sc-rec sc-a" style={{ '--i': i * 0.5 }} data-on={i === highlight ? '' : undefined}>{columns.map((c) => cell(c, <Cell v={r[c.key]} />))}</div>)}
      </div>
      <Foot note={note} sample={sample} />
    </Scene>
  )
}
