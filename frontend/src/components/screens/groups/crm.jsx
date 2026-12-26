import { BarChart3, Calendar, Check, FileText, Heart, Kanban, LayoutGrid, ListChecks, Mail, Menu, MessageSquare, Star, Users, Workflow } from 'lucide-react'
import { clsx } from 'clsx'
import { Appear, Avatar, Bubble, Btn, Chip, Dots, Field, Typed, u } from '../engine'

/* shared bits */
const line = '1px solid #E9E7E2'
const panel = { background: '#fff', border: line, borderRadius: u(10), overflow: 'hidden' }
const label = { fontSize: u(10.5), fontWeight: 700, letterSpacing: '.06em', textTransform: 'uppercase', color: '#626977' }
const NAVY = '#0F2036'

function ThreadRow({ name, text, tag, on }) {
  return (
    <div className="ls-row" style={{ padding: `${u(7)} ${u(8)}`, borderBottom: line, background: on ? 'color-mix(in srgb, var(--ls-accent) 9%, #fff)' : '#fff', gap: u(6), flex: 'none' }}>
      <Avatar name={name} color={NAVY} size={27} />
      <div className="ls-grow" style={{ lineHeight: 1.3 }}>
        <div style={{ fontWeight: 600, fontSize: u(11.5), whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{name}</div>
        <div className="ls-muted" style={{ fontSize: u(10.5), whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{text}</div>
      </div>
      {tag && <span style={{ ...label, fontSize: u(10.5), letterSpacing: 0, textTransform: 'none', fontWeight: 500 }}>{tag}</span>}
    </div>
  )
}

/** WhatsApp-style thread: header, messages that push upwards, composer. */
function Chat({ name, children, draft, press }) {
  return (
    <div className="ls-grow" style={{ ...panel, display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="ls-row" style={{ background: '#0A5F54', color: '#fff', padding: `${u(7)} ${u(10)}`, flex: 'none' }}>
        <Avatar name={name} color="rgb(255 255 255 / .22)" size={27} />
        <div style={{ lineHeight: 1.25 }}><b>{name}</b><div style={{ fontSize: u(10.5), opacity: 0.85 }}>WhatsApp</div></div>
      </div>
      <div className="ls-grow" style={{ background: '#ECE5DD', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: u(6), padding: u(8), overflow: 'hidden' }}>{children}</div>
      <div className="ls-row" style={{ padding: u(7), flex: 'none' }}>
        <div className="ls-grow ls-muted" style={{ border: line, borderRadius: u(99), padding: `${u(5)} ${u(11)}`, fontSize: u(11.5) }}>{draft || 'Type a message'}</div>
        <Btn press={press}>Send</Btn>
      </div>
    </div>
  )
}
const Out = ({ children }) => <div className="ls-bubble is-out" style={{ background: '#DCF8C6', borderColor: '#CBEBB4', flex: 'none' }}>{children}</div>
const In = ({ children }) => <div className="ls-bubble is-in" style={{ maxWidth: '88%', flex: 'none' }}>{children}</div>

/* ---------- AGENTiX platform ---------- */
const agentix = {
  brand: { name: 'AGENTiX', letter: 'A' },
  accent: '#D9601A',
  nav: [
    ['Workspace', [[LayoutGrid, 'Dashboard'], [MessageSquare, 'Conversations'], [Kanban, 'CRM'], [Users, 'Contacts'], [Users, 'Leads']]],
    ['Engage', [[Mail, 'Campaigns'], [FileText, 'Templates'], [Workflow, 'Flows'], [Users, 'Segments'], [Heart, 'Win-back'], [Star, 'Referrals']]],
    ['Operate', [[Calendar, 'Bookings'], [ListChecks, 'Tasks'], [Users, 'Team']]],
  ],
}

const THREADS = [
  ['Ritika S.', 'Saw your ad', 'WA'],
  ['Aman Verma', 'Any slot today?', 'WA'],
  ['Neha Khanna', 'price for PRP?', 'IG'],
  ['Rohan Gupta', 'Will confirm', 'WA'],
  ['Diya Malhotra', 'Open today?', 'IG'],
  ['Karan Chauhan', 'Brochure?', 'WA'],
  ['Anika Bansal', 'Reschedule?', 'WA'],
  ['Vivaan Mehta', 'Collab enquiry', 'IG'],
]

const BOOKING = [
  ['in', 'Hi, saw your whitening ad.'],
  ['out', 'Hi Ritika! Happy to help. Are you looking for yourself?'],
  ['in', 'Yes, for me. Any slot this Saturday?'],
  ['out', 'Saturday 9 Jan has 11:00 AM, 1:30 PM and 4:00 PM open. Which would you like?'],
  ['in', '11:00 AM works'],
  ['out', 'Booked. Sat 9 Jan, 11:00 AM, Smile consult at AGENTiX Demo Dental. A reminder will reach you on WhatsApp the day before.'],
]

/* The business's side of the inbox: customer messages sit left, the AI agent's replies right. */
function Thread({ shown, typing }) {
  return (
    <>
      {BOOKING.slice(0, shown).map(([side, text]) => (side === 'out' ? <Out key={text}>{text}</Out> : <In key={text}>{text}</In>))}
      {typing && <Dots />}
    </>
  )
}

function ContactPanel({ hot, booked }) {
  const Row = ({ k, v }) => <div className="ls-row ls-between" style={{ alignItems: 'flex-start', fontSize: u(11) }}><span className="ls-muted">{k}</span><span style={{ textAlign: 'right' }}>{v}</span></div>
  return (
    <div className="ls-wide ls-col" style={{ ...panel, width: u(142), flex: 'none', padding: u(10), height: '100%' }}>
      <p style={label}>Contact</p>
      <div className="ls-row"><Avatar name="Ritika S." color="var(--ls-accent)" size={32} /><div style={{ lineHeight: 1.3 }}><b>Ritika S.</b><div className="ls-muted ls-small">WhatsApp</div></div></div>
      <Row k="Phone" v="+91 98xxx x6579" />
      <Row k="Source" v="Meta Lead Ads" />
      <Row k="Owner" v="AI agent" />
      <p style={{ ...label, marginTop: u(5) }}>Lead temperature</p>
      <div>{hot ? <Chip kind="hot" className="ls-pop">Hot</Chip> : <Chip>New</Chip>}</div>
      <p style={{ ...label, marginTop: u(5) }}>Booking</p>
      {booked ? (
        <div className="ls-pop ls-glow" style={{ borderRadius: u(8), padding: u(8), fontSize: u(11.5) }}>
          <b>Booked</b><br />Sat 9 Jan, 11:00 AM<br /><span className="ls-muted">Smile consult</span>
        </div>
      ) : <div className="ls-muted ls-small" style={{ border: line, borderRadius: u(8), padding: u(8) }}>No booking yet</div>}
    </div>
  )
}

const NarrowBooking = ({ on }) => (
  <div className="ls-narrow" style={{ flex: 'none' }}>
    <div className="ls-row ls-between" style={{ ...panel, padding: u(9), visibility: on ? 'visible' : 'hidden' }}>
      <b>Booked: Sat 9 Jan, 11:00 AM</b><Chip kind="hot">Hot lead</Chip>
    </div>
  </div>
)

function Inbox({ shown, typing, hot, booked, press, draft, threads }) {
  return (
    <>
      <div className="ls-row ls-grow" style={{ alignItems: 'stretch', gap: 0 }}>
        <div className="ls-wide" style={{ ...panel, width: u(162), flex: 'none', borderRadius: `${u(10)} 0 0 ${u(10)}` }}>
          {threads.map(([name, text, tag], i) => <ThreadRow key={name} name={name} text={text} tag={tag} on={i === 0} />)}
        </div>
        <Chat name="Ritika S." draft={draft} press={press}><Thread shown={shown} typing={typing} /></Chat>
        <ContactPanel hot={hot} booked={booked} />
      </div>
      <NarrowBooking on={booked} />
    </>
  )
}

/* 0 idle, 1 press play, 2-7 the thread, 8 booking saved */
function Conversations({ step }) {
  const shown = [0, 0, 1, 2, 3, 4, 5, 6, 6][step]
  return (
    <>
      <div className="ls-row" style={{ flex: 'none' }}>
        <Btn press={step === 1}>Play Ritika&apos;s booking thread</Btn>
        <span className="ls-muted ls-small ls-wide">Play the scripted lead-to-booking conversation.</span>
      </div>
      <Inbox shown={shown} hot={step >= 5} booked={step >= 8} threads={THREADS} />
    </>
  )
}

/* starts mid-conversation: 0 history, 1 customer asks, 2 agent typing, 3 slots, 4 reply, 5 typing, 6 booked, 7 saved */
function SharedInbox({ step }) {
  const shown = [2, 3, 3, 4, 5, 5, 6, 6][step]
  const last = ['', '', 'Just now', 'Any slot Sat?', 'Slots sent', '11 AM works', 'Booked'][shown]
  const threads = [['Ritika S.', last, 'WA'], ...THREADS.slice(1)]
  return <Inbox shown={shown} typing={step === 2 || step === 5} hot={step >= 4} booked={step >= 7} threads={threads} />
}

/* 0 board, 1 message arrives, 2 card picked up, 3 lands in Hot, 4 noted */
const LEADS = {
  aarav: ['Aarav Bhatia', 'Teeth whitening', 'WhatsApp', '₹2100'],
  simran: ['Simran Das', 'Hair PRP session', 'Meta Lead Ads', '₹3500'],
  neel: ['Neel Joshi', 'Skin consult', 'Website', '₹3100'],
  kavya: ['Kavya Menon', 'Dental implants', 'Meta Lead Ads', '₹800'],
  sahil: ['Sahil Rao', 'Laser hair removal', 'WhatsApp', '₹5100'],
  tanya: ['Tanya Arora', 'Facial treatment', 'Meta Lead Ads', '₹4700'],
  dev: ['Dev Saxena', 'Body contouring', 'Website', '₹1200'],
}

function Lead({ id, glow, lift, extra }) {
  const [name, what, source, value] = LEADS[id]
  return (
    <div className={clsx('ls-card', glow && 'ls-glow', glow && !lift && 'ls-pop', extra && 'ls-roomy')} style={{ padding: u(7), transform: lift ? 'rotate(-3deg) scale(1.03)' : 'none', transition: 'transform .25s' }}>
      <b style={{ fontSize: u(12) }}>{name}</b>
      <div className="ls-muted" style={{ fontSize: u(11), marginBottom: u(5) }}>{what}</div>
      <Chip kind="accent">{source === 'Meta Lead Ads' ? <>Meta <span className="ls-wide">Lead </span>Ads</> : source}</Chip>
      <div className="ls-muted" style={{ fontSize: u(11), marginTop: u(4) }}>{value}</div>
    </div>
  )
}

function CrmBoard({ step }) {
  const moved = step >= 3
  const cols = [
    ['New', ['aarav', 'simran', 'neel']],
    ['Warm', moved ? ['sahil'] : ['kavya', 'sahil']],
    ['Hot', moved ? ['kavya', 'tanya', 'dev'] : ['tanya', 'dev']],
  ]
  return (
    <>
      <div className="ls-row ls-grow" style={{ alignItems: 'stretch', gap: u(6), overflow: 'hidden' }}>
        {cols.map(([title, ids]) => (
          <div key={title} className="ls-col ls-grow" style={{ flex: '1 1 0', background: '#F0EFEA', borderRadius: u(10), padding: u(5) }}>
            <div className="ls-row ls-between"><b>{title}</b><span style={{ background: NAVY, color: '#fff', borderRadius: u(99), padding: `0 ${u(8)}`, fontWeight: 700, fontSize: u(11) }}>{ids.length}</span></div>
            {ids.map((id, i) => <Lead key={id} id={id} extra={i > 1} glow={id === 'kavya' && step >= 2} lift={id === 'kavya' && step === 2} />)}
          </div>
        ))}
      </div>
      <Appear step={step} at={1} style={{ flex: 'none' }}>
        <div className="ls-row ls-between" style={{ ...panel, padding: u(9) }}>
          <span style={{ fontSize: u(11.5) }}><b>Kavya Menon:</b> Can I book a visit this week?</span>
          {step >= 4 ? <Chip kind="hot" className="ls-pop">Scored Hot</Chip> : <Chip>AI agent</Chip>}
        </div>
      </Appear>
    </>
  )
}

/* ---------- Gym CRM (phone, Hindi first) ---------- */
const RED = '#CC2420'
const gym = { kind: 'phone', brand: { name: 'Gym CRM', letter: 'G' }, accent: RED }
const BAND = { ok: ['#179A55', '#0F7340'], warn: ['#E29B0C', '#805200'], hot: [RED, '#A81D1A'] }

function PhoneHead({ title }) {
  return (
    <div className="ls-row ls-between" style={{ margin: `${u(-14)} ${u(-14)} 0`, padding: `${u(18)} ${u(18)} ${u(10)}`, background: '#fff', borderBottom: line, flex: 'none' }}>
      <div className="ls-row">
        <span style={{ display: 'grid', placeItems: 'center', width: u(34), height: u(34), border: line, borderRadius: u(99) }}><Menu style={{ width: u(18), height: u(18) }} /></span>
        <b style={{ fontSize: u(16) }}>{title}</b>
      </div>
      <div className="ls-row" style={{ gap: 0, border: line, borderRadius: u(99), overflow: 'hidden', fontWeight: 700, fontSize: u(12) }}>
        <span style={{ background: RED, color: '#fff', padding: `${u(5)} ${u(13)}` }}>हिं</span><span style={{ padding: `${u(5)} ${u(12)}` }}>EN</span>
      </div>
    </div>
  )
}

/** Bottom sheet over the phone screen. */
const Sheet = ({ children }) => (
  <div style={{ position: 'absolute', inset: 0, background: 'rgb(14 18 32 / .42)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', zIndex: 2 }}>
    <div className="ls-col ls-appear" style={{ background: '#fff', borderRadius: `${u(20)} ${u(20)} 0 0`, padding: `${u(18)} ${u(18)} ${u(30)}`, gap: u(11) }}>{children}</div>
  </div>
)
const Choice = ({ on, children }) => (
  <div className={clsx(on && 'ls-glow')} style={{ flex: 1, border: line, borderRadius: u(10), padding: `${u(9)} ${u(6)}`, textAlign: 'center', fontWeight: 600, fontSize: u(13), background: on ? '#FDECEB' : '#fff' }}>{children}</div>
)
const Toast = ({ title, text }) => (
  <div className="ls-row ls-pop" style={{ position: 'absolute', left: u(14), right: u(14), bottom: u(24), background: NAVY, color: '#fff', borderRadius: u(12), padding: u(12), zIndex: 2 }}>
    <span style={{ display: 'grid', placeItems: 'center', width: u(28), height: u(28), borderRadius: u(99), background: '#179A55', flex: 'none' }}><Check style={{ width: u(17), height: u(17) }} /></span>
    <div><b style={{ fontSize: u(13) }}>{title}</b><div style={{ fontSize: u(12), opacity: 0.85 }}>{text}</div></div>
  </div>
)

/* 0 today, 1 tap फीस लें, 2 sheet, 3 plan, 4 payment mode, 5 confirm, 6 receipt, 7 updated today */
function GymToday({ step }) {
  const done = step >= 7
  const stats = [
    ['31', 'कुल मेंबर', 'जिनका प्लान चालू है', 'ok'],
    ['16', 'आज आए', '', 'ok'],
    ['6', 'इस हफ्ते फीस', '₹27,200 आएगा', 'warn'],
    [done ? '4' : '5', 'फीस बाकी', 'याद दिलाएँ', 'hot'],
    ['6', 'आज के कॉल', '', 'warn'],
    ['2', 'आज जन्मदिन', '', 'dark'],
    [done ? '₹1,51,000' : '₹1,48,500', 'इस महीने जमा', '', 'ok'],
  ]
  const changed = [3, 6]
  return (
    <>
      <PhoneHead title="आज" />
      <div className="ls-card" style={{ padding: u(13) }}>
        <b style={{ fontSize: u(19) }}>नमस्ते, मालिक</b>
        <div className="ls-muted">आज, 9 Jan 2027</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: u(10) }}>
        {stats.map(([n, a, b, tone], i) => (
          <div key={a} className={clsx('ls-card', done && changed.includes(i) && 'ls-glow', (i === 4 || i === 5) && 'ls-roomy')} style={{ padding: `${u(8)} ${u(12)}`, borderLeft: `${u(5)} solid ${BAND[tone]?.[0] ?? NAVY}`, gridColumn: i === 6 ? '1 / -1' : undefined }}>
            <b key={n} className={clsx(done && changed.includes(i) && 'ls-pop')} style={{ display: 'block', fontSize: u(23), lineHeight: 1.2 }}>{n}</b>
            <div className="ls-muted" style={{ fontSize: u(12) }}>{a}{b && <><br />{b}</>}</div>
          </div>
        ))}
      </div>
      <div className="ls-card">
        <p className="ls-h">जल्दी करें</p>
        <div className="ls-row" style={{ flexWrap: 'wrap' }}>
          <Btn>नया मेंबर</Btn><Btn kind="ghost" press={step === 1}>फीस लें</Btn><Btn kind="ghost">हाज़िरी लगाएँ</Btn><Btn kind="ghost">QR मेंबर जाँचें</Btn>
        </div>
      </div>
      {step >= 2 && step <= 5 && (
        <Sheet>
          <b style={{ fontSize: u(17) }}>फीस लें</b>
          <div className="ls-row"><Avatar name="Kavya Das" color="#7A4E2B" size={36} /><div className="ls-grow"><b style={{ fontSize: u(13.5) }}>Kavya Das</b><div className="ls-muted">+91 98xxx x0826</div></div><Chip kind="hot">5 दिन से बाकी</Chip></div>
          <span className="ls-muted">1 · प्लान चुनें</span>
          <div className="ls-row"><Choice>1 महीना<br />₹1,000</Choice><Choice on={step >= 3}>3 महीने<br />₹2,500</Choice><Choice>6 महीने<br />₹4,500</Choice></div>
          <span className="ls-muted">2 · भुगतान का तरीका</span>
          <div className="ls-row"><Choice on={step >= 4}>UPI</Choice><Choice>नकद</Choice><Choice>कार्ड</Choice></div>
          <Btn press={step === 5}>3 · पक्का करें</Btn>
        </Sheet>
      )}
      {step === 6 && (
        <Sheet>
          <div className="ls-row"><Chip kind="ok">✓ फीस जमा</Chip></div>
          <b style={{ fontSize: u(17) }}>रसीद</b>
          {[['मेंबर', 'Kavya Das'], ['प्लान', '3 महीने'], ['तरीका', 'UPI'], ['रकम', '₹2,500']].map(([k, v]) => <div key={k} className="ls-row ls-between" style={{ borderBottom: line, paddingBottom: u(7), fontSize: u(13.5) }}><span className="ls-muted">{k}</span><b>{v}</b></div>)}
          <Btn kind="ghost">रसीद भेजें</Btn>
        </Sheet>
      )}
      {done && <Toast title="रसीद बन गई" text="Kavya Das · 3 महीने · ₹2,500" />}
    </>
  )
}

/* 0 list, 1 search, 2 row tapped, 3 reminder sheet, 4 send, 5 sent, 6 list with confirmation */
const MEMBERS = [
  ['Neel Kapoor', 'x2958', '12 दिन बाकी', 'ok', '1 Month', '#B8862F'],
  ['Karan Joshi', 'x1525', '5 दिन बाकी', 'warn', '6 Months', RED],
  ['Isha Sethi', 'x4437', '10 दिन बाकी', 'ok', '3 Months', '#7A4E2B'],
  ['Arjun Rao', 'x1203', '240 दिन बाकी', 'ok', '12 Months', '#B8862F'],
  ['Kavya Sethi', 'x0688', '9 दिन बाकी', 'ok', '1 Month', '#3B3F99'],
  ['Aditya Iyer', 'x2474', '47 दिन बाकी', 'ok', '3 Months', '#4A5A7A'],
  ['Kavya Das', 'x0826', '5 दिन से बाकी', 'hot', '6 Months', '#7A4E2B'],
  ['Arjun Reddy', 'x0220', '4 दिन बाकी', 'warn', '3 Months', RED],
  ['Neel Bansal', 'x3106', '36 दिन बाकी', 'ok', '1 Month', '#12706A'],
]
const COLS = { display: 'flex', alignItems: 'center', gap: u(6) }
const FEE = { flex: 'none', width: u(98), whiteSpace: 'nowrap' }
const PLAN_COL = { flex: 'none', width: u(68) }

function GymMembers({ step }) {
  const searching = step >= 1 && step <= 5
  const rows = searching ? MEMBERS.filter((m) => m[0].startsWith('Kavya')) : MEMBERS
  return (
    <>
      <PhoneHead title="मेंबर" />
      <div className="ls-row">
        <Field className="ls-grow" focus={step === 1}>{step >= 1 && step <= 5 ? <Typed step={step} at={1} text="Kavya" speed={110} /> : <span className="ls-muted">Search...</span>}</Field>
        <Field>All फीस ▾</Field>
      </div>
      <div style={{ ...panel, flex: 'none' }}>
        <div className="ls-muted" style={{ ...COLS, padding: `${u(8)} ${u(10)}`, background: '#F7F6F2', fontWeight: 600 }}><span style={{ flex: 1 }}>मेंबर</span><span style={FEE}>फीस</span><span className="ls-roomy" style={PLAN_COL}>प्लान</span></div>
        {rows.map(([name, ph, fee, tone, plan, color], i) => (
          <div key={name} className={i > 6 ? 'ls-roomy' : undefined} style={{ ...COLS, padding: `${u(9)} ${u(10)}`, borderTop: line, background: name === 'Kavya Das' && step >= 2 ? '#FDECEB' : '#fff' }}>
            <div className="ls-row" style={{ gap: u(8), flex: 1, minWidth: 0 }}>
              <Avatar name={name} color={color} size={34} />
              <div style={{ lineHeight: 1.35 }}><b style={{ fontSize: u(12.5), whiteSpace: 'nowrap' }}>{name}</b><div className="ls-muted" style={{ fontSize: u(10.5), whiteSpace: 'nowrap' }}>+91 98xxx {ph}</div></div>
            </div>
            <span style={{ ...FEE, borderLeft: `${u(5)} solid ${BAND[tone][0]}`, borderRadius: u(3), paddingLeft: u(7), color: BAND[tone][1], fontWeight: 600, fontSize: u(12), lineHeight: 1.7 }}>{fee}</span>
            <span className="ls-roomy" style={{ ...PLAN_COL, fontSize: u(12) }}>{plan}</span>
          </div>
        ))}
      </div>
      {step >= 3 && step <= 5 && (
        <Sheet>
          <div className="ls-row"><Avatar name="Kavya Das" color="#7A4E2B" size={36} /><div className="ls-grow"><b style={{ fontSize: u(13.5) }}>Kavya Das</b><div className="ls-muted">6 Months</div></div><Chip kind="hot">5 दिन से बाकी</Chip></div>
          <b style={{ fontSize: u(15) }}>WhatsApp याद दिलाएँ</b>
          <div className="ls-col" style={{ background: '#ECE5DD', borderRadius: u(10), padding: u(10) }}>
            <Out>नमस्ते Kavya, आपकी जिम फीस 5 दिन से बाकी है। कृपया जमा करें।</Out>
          </div>
          {step >= 5 ? <div style={{ textAlign: 'center' }}><Chip kind="ok" className="ls-pop">✓ रिमाइंडर भेजा गया</Chip></div> : <Btn press={step === 4}>WhatsApp भेजें</Btn>}
        </Sheet>
      )}
      {step >= 6 && <Toast title="रिमाइंडर भेजा गया" text="Kavya Das · WhatsApp" />}
    </>
  )
}

/* ---------- Gym WhatsApp CRM (prototype) ---------- */
const gymWa = {
  brand: { name: 'Gym WhatsApp CRM', letter: 'R' },
  accent: '#12843C',
  nav: [
    ['Overview', [[LayoutGrid, 'Dashboard']]],
    ['Conversations', [[MessageSquare, 'Riya inbox'], [Users, 'Leads']]],
    ['Analytics', [[Star, 'Insights'], [BarChart3, 'Reports'], [FileText, 'Exports']]],
    ['Sales desk', [[Kanban, 'Follow-up tasks']]],
  ],
}

const LEAD_SERIES = [8, 11, 9, 14, 12, 7, 10, 15, 13, 11, 17, 12, 14, 18]
const TRIAL_SERIES = [2, 3, 2, 5, 4, 2, 3, 6, 5, 4, 7, 4, 5, 8]
const pt = (v, i) => [(i / 13) * 100, 100 - (v / 20) * 100]
const poly = (s) => s.map((v, i) => pt(v, i).join(' ')).join(' L ')

function Chart({ on }) {
  const stroke = (d, color, w) => <path d={d} fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" style={{ strokeWidth: u(w) }} />
  return (
    <div className="ls-row ls-grow" style={{ alignItems: 'stretch', gap: u(6) }}>
      <div className="ls-muted" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', textAlign: 'right', fontSize: u(10.5), lineHeight: 1 }}>{[20, 15, 10, 5, 0].map((n) => <span key={n}>{n}</span>)}</div>
      <div className="ls-grow" style={{ position: 'relative', margin: `${u(5)} ${u(5)} ${u(5)} 0` }}>
        {[0, 25, 50, 75, 100].map((y) => <i key={y} style={{ position: 'absolute', left: 0, right: 0, top: `${y}%`, borderTop: line }} />)}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible', clipPath: on ? 'inset(-10% -5% -10% -5%)' : 'inset(-10% 105% -10% -5%)', transition: 'clip-path 1.1s ease-out' }}>
          <path d={`M 0 100 L ${poly(LEAD_SERIES)} L 100 100 Z`} fill="#17A34A" opacity=".13" />
          {stroke(`M ${poly(LEAD_SERIES)}`, '#17A34A', 2.2)}
          {stroke(`M ${poly(TRIAL_SERIES)}`, NAVY, 2.2)}
          {LEAD_SERIES.map((v, i) => <g key={i}>{stroke(`M ${pt(v, i).join(' ')} h 0.01`, '#17A34A', 6)}</g>)}
          {TRIAL_SERIES.map((v, i) => <g key={i}>{stroke(`M ${pt(v, i).join(' ')} h 0.01`, NAVY, 6)}</g>)}
        </svg>
      </div>
    </div>
  )
}

const OUTCOMES = [['New', 8, '#17A34A'], ['Qualified', 7, NAVY], ['TrialBooked', 6, '#1B998B'], ['Converted', 5, '#9AA6B6'], ['Lost', 6, '#F4A77B']]
const FUNNEL = [['Enquiries', 32, NAVY], ['Qualified', 18, '#178A43'], ['Trial booked', 11, '#2A9D57'], ['Converted', 5, '#52B87A']]

/* 0 empty, 1 numbers, 2 chart draws, 3 outcomes and funnel, 4 Riya books a trial, 5 count updates, 6 settled */
function GymDashboard({ step }) {
  let from = 0
  const ring = OUTCOMES.map(([, n, c]) => { const a = from; from += (n / 32) * 100; return `${c} ${a}% ${from}%` }).join(', ')
  const stats = [['Leads (30d)', '32', '▲ 12%'], ['Trials booked', step >= 5 ? '6' : '5', '▲ 18%'], ['Converted', '5', '▲ 6%'], ['Conversion', '16%', '▲ 3%']]
  return (
    <>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: u(8), flex: 'none' }}>
        {stats.map(([k, v, d], i) => (
          <div key={k} className={clsx('ls-card ls-stat', i === 1 && step >= 5 && 'ls-glow')} style={{ flex: `1 1 ${u(120)}`, padding: u(9) }}>
            <span style={{ textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{k}</span>
            <strong key={v} className={clsx(i === 1 && step >= 5 && 'ls-pop')}>{step >= 1 ? v : '0'}</strong><em>{d}</em>
          </div>
        ))}
      </div>
      <div className="ls-card ls-col ls-grow" style={{ position: 'relative' }}>
        <div className="ls-row ls-between"><b>Leads and trials, last 14 days</b><span className="ls-row ls-small" style={{ gap: u(5) }}><i style={{ width: u(9), height: u(9), background: '#17A34A' }} />Leads<i style={{ width: u(9), height: u(9), background: NAVY }} />Trials</span></div>
        <Chart on={step >= 2} />
        <div className="ls-muted" style={{ position: 'relative', height: u(14), margin: `0 ${u(5)} 0 ${u(20)}`, fontSize: u(10.5), flex: 'none' }}>
          {['-13d', '-11d', '-9d', '-7d', '-5d', '-3d', '-1d'].map((d, i) => <span key={d} style={{ position: 'absolute', left: `${(i * 2 / 13) * 100}%`, transform: 'translateX(-35%)' }}>{d}</span>)}
        </div>
        {(step === 4 || step === 5) && (
          <div className="ls-pop ls-row" style={{ position: 'absolute', top: u(5), right: u(7), background: NAVY, color: '#fff', borderRadius: u(9), padding: `${u(7)} ${u(11)}`, fontSize: u(11.5) }}>
            <Check style={{ width: u(14), height: u(14) }} />Riya booked a free trial on WhatsApp
          </div>
        )}
      </div>
      <div className="ls-row ls-wide" style={{ alignItems: 'stretch', flex: 'none', height: u(128) }}>
        <div className="ls-card" style={{ flex: '1 1 0', padding: u(9) }}>
          <b>Outcomes</b>
          <div className="ls-row" style={{ gap: u(16), marginTop: u(4) }}>
            <div style={{ width: u(88), height: u(88), borderRadius: u(99), background: step >= 3 ? `conic-gradient(${ring})` : '#EEF0F3', display: 'grid', placeItems: 'center', flex: 'none' }}>
              <div style={{ width: u(56), height: u(56), borderRadius: u(99), background: '#fff', display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: u(17) }}>32</div>
            </div>
            <div style={{ fontSize: u(10.5), lineHeight: 1.6 }}>{OUTCOMES.map(([k, n, c]) => <div key={k} className="ls-row" style={{ gap: u(5) }}><i style={{ width: u(8), height: u(8), background: c }} />{k} · {n}</div>)}</div>
          </div>
        </div>
        <div className="ls-card ls-col" style={{ flex: '1 1 0', padding: u(9), gap: u(5) }}>
          <b>Enquiry funnel</b>
          {FUNNEL.map(([k, n, c]) => (
            <div key={k} className="ls-row" style={{ fontSize: u(10.5) }}>
              <span className="ls-muted" style={{ width: u(66), flex: 'none', textAlign: 'right', whiteSpace: 'nowrap' }}>{k}</span>
              <div className="ls-grow" style={{ display: 'flex', justifyContent: 'center' }}>
                <span style={{ display: 'block', textAlign: 'center', color: '#fff', fontWeight: 700, background: c, borderRadius: u(3), lineHeight: 1.6, width: step >= 3 ? `${Math.max(18, (n / 32) * 100)}%` : '0%', overflow: 'hidden', transition: 'width .7s ease-out' }}>{n}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

const RIYA = [
  ['in', 'Hi, I want to know about membership.'],
  ['out', 'Hi, I am Riya. What is your fitness goal?'],
  ['in', 'Weight loss'],
  ['out', 'Great. What monthly budget suits you?'],
  ['in', 'Around ₹2,000'],
  ['out', 'Would you like a free trial? Tomorrow 7:00 AM or 6:00 PM.'],
  ['in', '7 AM'],
  ['out', 'Booked: free trial tomorrow, 7:00 AM.'],
]

/* 0 idle, 1 press play, 2-9 the chat, 10 lead marked */
function GymInbox({ step }) {
  const shown = Math.max(0, Math.min(step - 1, RIYA.length))
  const goal = shown >= 3
  const budget = shown >= 5
  const booked = step >= 10
  const rows = [
    ['New enquiry', booked ? 'Trial booked' : shown ? 'Chatting now' : 'Press Play', 'WA'],
    ['Nisha Khanna', 'Group plans…', 'WA'],
    ['Kabir Sharma', 'I understand…', 'WA'],
    ['Manav Sharma', 'No-cost EMI…', 'WA'],
  ]
  const Info = ({ k, v }) => <div style={{ fontSize: u(11.5) }}><div className="ls-muted ls-small">{k}</div><b>{v}</b></div>
  return (
    <>
      <div className="ls-row" style={{ flex: 'none' }}><Btn press={step === 1}>Play Riya&apos;s conversation</Btn><Btn kind="ghost">Open Leads</Btn></div>
      <div className="ls-wide" style={{ background: '#EAF7EF', border: '1px solid #C8E8D4', borderRadius: u(8), padding: `${u(7)} ${u(10)}`, fontSize: u(11.5), flex: 'none' }}>
        Riya qualifies an enquiry and books a free trial. The lead flips to TrialBooked in Leads.
      </div>
      <div className="ls-row ls-grow" style={{ alignItems: 'stretch', gap: 0 }}>
        <div className="ls-wide" style={{ ...panel, width: u(162), flex: 'none', borderRadius: `${u(10)} 0 0 ${u(10)}` }}>
          {rows.map(([name, text, tag], i) => <ThreadRow key={name} name={name} text={text} tag={tag} on={i === 0} />)}
        </div>
        <Chat name="New enquiry">
          {RIYA.slice(0, shown).map(([side, text]) => (side === 'out' ? <Out key={text}>{text}</Out> : <Bubble key={text}>{text}</Bubble>))}
        </Chat>
        <div className="ls-wide ls-col" style={{ ...panel, width: u(138), flex: 'none', padding: u(10), gap: u(9) }}>
          <p style={label}>Lead</p>
          {!goal && <p className="ls-small ls-muted">No lead yet. Riya creates one once the enquirer shares a goal.</p>}
          {goal && (
            <div className="ls-col ls-appear" style={{ gap: u(9) }}>
              <Info k="Goal" v="Weight loss" />
              <Info k="Budget" v={budget ? '₹2,000 a month' : '…'} />
              <Info k="Lead score" v={booked ? '82' : budget ? '64' : '40'} />
              <div>{booked ? <Chip kind="ok" className="ls-pop">TrialBooked</Chip> : <Chip kind="info">{budget ? 'Qualified' : 'New'}</Chip>}</div>
              {booked && <div className="ls-pop ls-glow" style={{ borderRadius: u(8), padding: u(8), fontSize: u(11.5) }}><b>Free trial</b><br />Tomorrow, 7:00 AM</div>}
            </div>
          )}
        </div>
      </div>
      <div className="ls-narrow" style={{ flex: 'none' }}>
        <div className="ls-row ls-between" style={{ ...panel, padding: u(9), visibility: goal ? 'visible' : 'hidden' }}>
          <b>Lead score {booked ? '82' : budget ? '64' : '40'}</b><Chip kind={booked ? 'ok' : 'info'}>{booked ? 'TrialBooked' : budget ? 'Qualified' : 'New'}</Chip>
        </div>
      </div>
    </>
  )
}

export default {
  'agentix-conversations': { ...agentix, title: 'Conversations', active: 'Conversations', steps: 9, ms: 1200, Body: Conversations },
  'agentix-inbox': { ...agentix, title: 'Conversations', active: 'Conversations', steps: 8, ms: 1300, Body: SharedInbox },
  'agentix-crm': { ...agentix, title: 'CRM', active: 'CRM', steps: 5, ms: 1300, Body: CrmBoard },
  'gym-crm-today': { ...gym, title: 'आज', steps: 8, ms: 1200, Body: GymToday },
  'gym-crm-members': { ...gym, title: 'मेंबर', steps: 7, ms: 1200, Body: GymMembers },
  'gym-whatsapp-crm-dashboard': { ...gymWa, title: 'Dashboard', active: 'Dashboard', steps: 7, ms: 1100, Body: GymDashboard },
  'gym-whatsapp-crm-inbox': { ...gymWa, title: 'Riya inbox', active: 'Riya inbox', steps: 11, ms: 1000, Body: GymInbox },
}
