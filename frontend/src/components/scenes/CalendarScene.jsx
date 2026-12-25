import { Scene, Head, Foot, Chip } from './core'

const DAYS = [['Mon', 4], ['Tue', 5], ['Wed', 6], ['Thu', 7], ['Fri', 8], ['Sat', 9]]
const SLOTS = [
  { time: '10:00', by: 'Neha V.' }, { time: '10:30' }, { time: '11:00', by: 'Rohit S.', booked: true },
  { time: '11:30' }, { time: '12:00', by: 'Imran K.' }, { time: '12:30' },
]

/** Day view. Slots: { time, by } is taken, { time } is free, { time, by, booked: true } was booked just now (one). */
export default function CalendarScene({
  tone, className, active, title = 'Site visits', sub = 'Saturday, 9 January', icon = 'calendar', days = DAYS, day = 5, slots = SLOTS,
  chip = 'Booked by AI', free = 'Free', note = 'Reminder goes out one hour before', sample,
  label = 'Appointment calendar with one slot just booked by the AI agent, sample data',
}) {
  return (
    <Scene {...{ tone, className, active, label }}>
      <Head icon={icon} title={title} sub={sub} end={chip && <Chip kind="hot">{chip}</Chip>} />
      <div className="sc-days" style={{ '--n': days.length }}>
        {days.map(([d, n], i) => <span className="sc-dayb" key={n} data-on={i === day ? '' : undefined}><span>{d}</span><span>{n}</span></span>)}
      </div>
      <div className="sc-slots">
        {slots.map((s) => (
          <span key={s.time} className={`sc-slot${s.booked ? ' sc-a' : ''}`} style={{ '--i': 1.5 }} data-k={s.booked ? 'new' : s.by ? 'taken' : 'free'}>
            <span className={s.by && !s.booked ? undefined : 'sc-b'}>{s.time}</span>
            <span className="sc-s sc-m sc-tr">{s.by || free}</span>
          </span>
        ))}
      </div>
      <Foot note={note} sample={sample} />
    </Scene>
  )
}
