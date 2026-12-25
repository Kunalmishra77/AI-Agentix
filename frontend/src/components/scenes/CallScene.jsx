import { Scene, Head, Foot, Tick } from './core'

// Fixed, speech-like bar heights (percent): bursts and pauses, so server and client draw the same wave.
const WAVE = [12, 30, 62, 88, 54, 74, 38, 18, 9, 9, 26, 58, 96, 70, 44, 82, 60, 28, 12, 8, 8, 20, 48, 76, 52, 90, 66, 34, 50, 22, 10, 8, 16, 40, 68, 100, 72, 46, 80, 36, 18, 9, 12, 34, 56, 42, 24, 10]
const LINES = [
  { who: 'ai', text: 'Namaste Rohit ji, kal 11 baje ki site visit confirm karni thi.' },
  { who: 'Rohit', text: 'Haan, main aa raha hoon.' },
  { who: 'ai', text: 'Badhiya. Location WhatsApp par bhej di hai.' },
]

/** An AI voice call: wave, live transcript and what came out of it. `played` = share of the wave already spoken (0 to 1). */
export default function CallScene({
  tone, className, active, title = 'AI voice agent', sub = 'Calling Rohit Sharma', time = '0:38', lines = LINES, played = 0.72,
  result = 'Visit confirmed, Sat 11 am', note, sample, label = 'AI voice agent on a phone call with live transcript and result, sample data',
}) {
  return (
    <Scene {...{ tone, className, active, label }}>
      <Head icon="call" title={title} sub={sub} end={time} />
      <div className="sc-wave sc-wipe">
        {WAVE.map((h, i) => <i key={i} style={{ '--h': h }} data-rest={i / WAVE.length > played ? '' : undefined} />)}
      </div>
      <div className="sc-pad" style={{ paddingBottom: '.9em' }}>
        {lines.map((l, i) => {
          const ai = l.who === 'ai'
          return <div className="sc-line" key={i} data-ai={ai ? '' : undefined}><span>{ai ? 'AI agent' : l.who}</span><span>{l.text}</span></div>
        })}
      </div>
      {result && <div className="sc-done"><Tick /><span className="sc-b">{result}</span></div>}
      <Foot note={note} sample={sample} />
    </Scene>
  )
}
