import { Scene, Head, Foot, Icon } from './core'

const COLUMNS = [
  { title: 'New', count: 8, cards: [{ name: 'Neha Verma', need: '3 BHK, resale', source: 'instagram' }, { name: 'Arjun Rao', need: 'Shop on rent', source: 'website' }] },
  { title: 'In follow-up', count: 5, cards: [{ name: 'Imran Khan', need: '2 BHK, Noida', source: 'call' }] },
  { title: 'Visit booked', count: 3, cards: [{ name: 'Rohit Sharma', need: '2 BHK, Noida', source: 'whatsapp', moved: true }, { name: 'Kavya Menon', need: 'Villa, Greater Noida', source: 'call' }] },
]

/** Kanban board. Mark one card `moved: true`: it slides in from the column before it and leaves an empty slot there.
    Below 520px only the two columns the move happens in are shown. */
export default function PipelineScene({
  tone, className, active, title = 'Sales pipeline', icon = 'pipeline', end, columns = COLUMNS, note, sample,
  label = `Sales pipeline with leads in columns ${columns.map((c) => c.title).join(', ')}, sample data`,
}) {
  const to = Math.max(1, columns.findIndex((c) => c.cards.some((x) => x.moved)))
  const moved = columns[to]?.cards.some((x) => x.moved)
  return (
    <Scene {...{ tone, className, active, label }}>
      <Head icon={icon} title={title} end={end} />
      <div className="sc-cols" style={{ '--n': columns.length }} data-trim={columns.length > 2 ? '' : undefined}>
        {columns.map((c, i) => (
          <div className="sc-col" key={c.title} data-far={i !== to && i !== to - 1 ? '' : undefined}>
            <div className="sc-colh"><span className="sc-tr">{c.title}</span><span>{c.count ?? c.cards.length}</span></div>
            {c.cards.map((x) => (
              <div key={x.name} className={`sc-deal${x.moved ? ' sc-move' : ''}`} data-moved={x.moved ? '' : undefined}>
                <span className="sc-b">{x.name}</span>
                {x.source && <Icon icon={x.source} small />}
                <span className="sc-s sc-m">{x.need}</span>
              </div>
            ))}
            {moved && i === to - 1 && <div className="sc-ghost" />}
          </div>
        ))}
      </div>
      <Foot note={note} sample={sample} />
    </Scene>
  )
}
