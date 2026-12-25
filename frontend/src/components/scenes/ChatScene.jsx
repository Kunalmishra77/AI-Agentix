import { useContext } from 'react'
import { CheckCheck } from 'lucide-react'
import { Scene, SceneContext, Head, Icon, Avatar } from './core'

const MESSAGES = [
  { from: 'customer', text: 'Hi, Noida mein 2 BHK chahiye', time: '10:42' },
  { from: 'agent', text: 'Namaste Rohit ji! Budget kitna hai, aur kab tak shift hona hai?', time: '10:42' },
  { from: 'customer', text: '80 lakh tak, March mein', time: '10:43' },
  { from: 'agent', text: 'Sector 76 mein 3 options hain. Saturday 11 baje site visit rakh dein?', time: '10:43' },
  { from: 'customer', text: 'Haan, theek hai', time: '10:44' },
]

/** A WhatsApp chat as the business sees it: the customer on the left, the AI agent's replies in green on the right. */
export default function ChatScene({
  tone, className, active, customer = 'Rohit Sharma', status, day = 'Today', sample = 'sample chat',
  messages = MESSAGES, typing, handover,
  label = `WhatsApp chat between a customer and the AI agent, sample data`,
}) {
  const { nested } = useContext(SceneContext)
  return (
    <Scene {...{ tone, className, active, label }}>
      <Head avatar={customer} title={customer} sub={status || (handover ? `With ${handover.to}` : 'AI agent is replying')} end={<Icon icon="whatsapp" />} />
      <div className="sc-wall">
        <span className="sc-day">{nested || !sample ? day : `${day}, ${sample}`}</span>
        {messages.map((m, i) => {
          const out = m.from === 'agent'
          return (
            <div key={i} className="sc-msg sc-a" style={{ '--i': i }} data-out={out ? '' : undefined} data-turn={i && messages[i - 1].from !== m.from ? '' : undefined}>
              {m.text}
              {m.time && <><span className="sc-gap" /><span className="sc-time">{m.time}{out && <CheckCheck />}</span></>}
            </div>
          )
        })}
        {typing && <div className="sc-msg sc-dots sc-a" style={{ '--i': messages.length }} data-out={typing === 'agent' ? '' : undefined}><i /><i /><i /></div>}
      </div>
      {handover && (
        <div className="sc-hand">
          <Avatar name={handover.to} />
          <span><span className="sc-b">{handover.to} has taken over</span><br /><span className="sc-s sc-m">{handover.note || 'The full chat is with your team'}</span></span>
        </div>
      )}
    </Scene>
  )
}
