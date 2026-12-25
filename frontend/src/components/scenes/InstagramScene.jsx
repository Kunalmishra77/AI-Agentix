import { Scene, Head, Foot, Avatar } from './core'

const DM = [
  { from: 'agent', text: 'Hi Neha! Cotton kurta set is ₹1,499. Which size do you need?' },
  { from: 'customer', text: 'M, COD milega?' },
  { from: 'agent', text: 'Yes, COD is available. Please share your pincode.' },
]

/** Sample post picture: a kurta on a hanger. */
const Kurta = () => (
  <svg className="sc-pic" viewBox="0 0 80 80">
    <rect width="80" height="80" fill="#E9DFD0" />
    <path d="M40 14v-3a2.5 2.5 0 1 1 2.5-2.5M26 21l14-7 14 7" fill="none" stroke="#7A6A55" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M31 18.5 20 24l-7 25 7 2.5 5-15-2.5 37h35L55 36.500l5 15 7-2.500-7-25-11-5.500c-2 4-5 6-9 6s-7-2-9-6Z" fill="#B4532F" />
    <path d="M40 24.500V42M31 18.500c2 4 5 6 9 6s7-2 9-6M22.800 69h34.400" fill="none" stroke="#F3D9A8" strokeWidth="1.500" />
    <path d="M40 29h.01M40 33.500h.01M40 38h.01" stroke="#5E2714" strokeWidth="2.200" strokeLinecap="round" />
  </svg>
)

/** A comment under a post on one side, the DM it starts on the other. */
export default function InstagramScene({
  tone, className, active, handle = 'your.brand', post, caption = 'New cotton kurta sets are here. Comment PRICE for details.',
  commenter = 'neha.styles', comment = 'PRICE', reply = 'Sent you the details in DM', messages = DM, note, sample,
  label = 'An Instagram comment answered with a direct message, sample data',
}) {
  return (
    <Scene {...{ tone, className, active, label }}>
      <Head icon="instagram" title="Comment to DM" sub={`@${handle}`} />
      <div className="sc-two">
        <div>
          <div className="sc-post">{post ? <span className="sc-thumb">{post}</span> : <Kurta />}<span>{caption}</span></div>
          <div className="sc-com"><Avatar name={commenter} /><span><span className="sc-s sc-b">{commenter}</span><br />{comment}</span></div>
          <div className="sc-com" data-reply=""><span><span className="sc-s sc-b">{handle}</span><br /><span className="sc-m">{reply}</span></span></div>
        </div>
        <div className="sc-wall sc-dm">
          <span className="sc-day">Direct message</span>
          {messages.map((m, i) => <div key={i} className="sc-msg sc-a" style={{ '--i': i + 1 }} data-out={m.from === 'agent' ? '' : undefined}>{m.text}</div>)}
        </div>
      </div>
      <Foot note={note} sample={sample} />
    </Scene>
  )
}
