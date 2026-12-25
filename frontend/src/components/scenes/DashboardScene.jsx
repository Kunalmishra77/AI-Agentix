import { Scene, Head, Foot } from './core'

const FIGURES = [
  { value: '42', label: 'Enquiries today' }, { value: '38', label: 'Answered by AI' },
  { value: '11', label: 'Visits booked' }, { value: '4', label: 'Waiting for you' },
]
const CHART = { title: 'Enquiries, last 7 days', data: [['Sun', 24], ['Mon', 31], ['Tue', 36], ['Wed', 28], ['Thu', 40], ['Fri', 37], ['Sat', 42]] }
const STEPS = [2, 4, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2500, 5000, 10000, 50000, 100000]

/** The owner's day: up to four figures and one bar chart from zero. The last bar (today) is the orange one and carries its value. */
export default function DashboardScene({
  tone, className, active, title = 'Your day', sub = 'Saturday, 9 January', icon = 'chart', figures = FIGURES, chart = CHART, note, sample,
  label = 'Owner dashboard with the day in figures and a bar chart of enquiries, sample data',
}) {
  const top = chart ? Math.max(...chart.data.map((d) => d[1])) : 0
  const step = STEPS.find((s) => s * 2 >= top) || Math.ceil(top / 2)
  const y = (v) => (v / (step * 2)) * 100
  const last = chart ? chart.data.length - 1 : 0
  return (
    <Scene {...{ tone, className, active, label }}>
      <Head icon={icon} title={title} sub={sub} />
      <div className="sc-kpis" style={{ '--n': figures.length }}>
        {figures.map((f) => <div className="sc-kpi" key={f.label}><span className="sc-big">{f.value}</span><span className="sc-s sc-m">{f.label}</span></div>)}
      </div>
      {chart && (
        <div className="sc-chart">
          <span className="sc-b">{chart.title}</span>
          <div className="sc-plot" style={{ '--n': chart.data.length }}>
            {[2, 1, 0].map((k) => <span key={k} className="sc-grid" data-base={k ? undefined : ''} style={{ '--y': k * 50 }}><span>{num0(k * step)}</span></span>)}
            {chart.data.map(([d, v], i) => <span key={d + i} className="sc-bar sc-gy" style={{ '--y': y(v), '--i': i }} data-on={i === last ? '' : undefined}>{i === last && <b>{num0(v)}</b>}</span>)}
          </div>
          <div className="sc-x" style={{ '--n': chart.data.length }}>{chart.data.map(([d], i) => <span key={d + i} data-on={i === last ? '' : undefined}>{d}</span>)}</div>
        </div>
      )}
      <Foot note={note} sample={sample} />
    </Scene>
  )
}
const num0 = (n) => (n >= 100000 ? `${+(n / 100000).toFixed(1)}L` : n >= 1000 ? `${+(n / 1000).toFixed(1)}k` : n)
