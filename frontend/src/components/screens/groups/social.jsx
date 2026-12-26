import { BarChart3, Calendar, FileText, Heart, HeartPulse, Inbox, LayoutGrid, LineChart, ListChecks, ListFilter, Mail, Megaphone, MessageSquare, Package, Phone, Play, Settings, ShoppingCart, SquareKanban, Star, Table2, Users, Wallet, Workflow } from 'lucide-react'
import { Appear, Avatar, Bubble, Btn, Chip, Dots, Field, Typed, u } from '../engine'

const socialFlow = {
  brand: { name: 'SocialFlow', letter: 'S' },
  accent: '#C2367E',
  nav: [
    ['Inbox', [[MessageSquare, 'Unified inbox'], [Mail, 'Comment to DM']]],
    ['Automate', [[Settings, 'Automation rules'], [ListChecks, 'Sequences'], [Workflow, 'Flows'], [Heart, 'Account health']]],
    ['Business', [[Users, 'Contacts'], [Inbox, 'Leads'], [Calendar, 'Bookings'], [Megaphone, 'Campaigns'], [Package, 'Products'], [ShoppingCart, 'Orders'], [Star, 'Influencers'], [BarChart3, 'Ads']]],
  ],
}

/* 0 idle, 1 keyword typed, 2 comment posted, 3 public reply, 4 typing, 5 DM, 6 follow tapped, 7 full offer, 8 saved as lead */
function CommentToDm({ step }) {
  return (
    <div className="ls-cols ls-grow">
      <div className="ls-card ls-col">
        <div className="ls-row"><b>@glowlab.demo</b><Chip kind="accent">Rule: PRICE</Chip></div>
        <div className="ls-grow ls-wide" style={{ display: 'grid', placeItems: 'center', borderRadius: u(9), background: 'linear-gradient(150deg,#F58529,#DD2A7B 55%,#8134AF)', color: '#fff', textAlign: 'center', fontWeight: 700, fontSize: u(22), lineHeight: 1.3 }}>
          <span><HeartPulse style={{ width: u(30), height: u(30), margin: '0 auto', opacity: 0.85 }} />Glow Serum<br />comment PRICE</span>
        </div>
        <p className="ls-small ls-roomy">Our bestselling Glow Serum is back. Comment PRICE and we will DM you the offer.</p>
        <Appear step={step} at={2}>
          <p className="ls-small"><b>aisha.k</b> PRICE</p>
          <Appear step={step} at={3}><p className="ls-small ls-muted" style={{ paddingLeft: u(14) }}><b>glowlab.demo</b> Sent you a DM with the price.</p></Appear>
        </Appear>
        <div className="ls-row">
          <Field className="ls-grow" focus={step === 1}><Typed step={step} at={1} text="PRICE" speed={120} /></Field>
          <Btn press={step === 2}>Post comment</Btn>
        </div>
      </div>
      <div className="ls-card ls-col">
        <p className="ls-h" style={{ marginBottom: 0 }}>What the viewer receives</p>
        <div className="ls-col ls-grow" style={{ background: '#F4F3F8', borderRadius: u(9), padding: u(10), justifyContent: 'flex-end', minHeight: u(150) }}>
          {step < 4 && <p className="ls-small ls-muted" style={{ margin: 'auto', textAlign: 'center' }}>Waiting for a comment with the word PRICE</p>}
          {step === 4 && <Dots />}
          {step >= 5 && <Bubble>Hi Aisha! Follow us and tap below to get the Glow Serum price.</Bubble>}
          {step >= 6 && <Bubble side="out">I follow you now</Bubble>}
          {step >= 7 && <Bubble>Glow Serum is ₹799 with free shipping. Want the order link?</Bubble>}
        </div>
        <Appear step={step} at={8}>
          <div className="ls-row ls-between"><span className="ls-small">Saved to Leads</span><Chip kind="ok">aisha.k · Hot</Chip></div>
        </Appear>
      </div>
    </div>
  )
}

/* 0 idle, 1 question typed, 2 send tapped, 3 question in chat, 4 AI typing, 5 AI reply, 6 source document shown */
const chats = [
  ['Aarav Sharma', 'What is the price…', 'Instagram'],
  ['Ananya Iyer', 'Do you deliver to…', 'Instagram'],
  ['Kabir Mehta', 'Can I return the…', 'Facebook'],
  ['Meera Kapoor', 'Any bulk discount?', 'Telegram'],
  ['Riya Chauhan', 'Loved the reel!', 'Instagram'],
  ['Dev Khanna', 'Is COD available?', 'Instagram'],
]

function UnifiedInbox({ step }) {
  const typing = step === 1 || step === 2
  return (
    <>
      <p className="ls-small ls-muted ls-roomy">Instagram, Facebook and Telegram DMs in one place. AI replies cite the knowledge-base document they used.</p>
      <div className="ls-grow" style={{ display: 'flex', overflow: 'hidden', border: '1px solid #E9E7E2', borderRadius: u(10), background: '#fff' }}>
        <div className="ls-wide" style={{ width: u(206), flex: 'none', display: 'flex', flexDirection: 'column', borderRight: '1px solid #E9E7E2' }}>
          {chats.map(([name, last, channel], i) => (
            <div key={name} className="ls-row" style={{ flex: 1, minHeight: 0, gap: u(7), padding: `0 ${u(8)}`, borderBottom: '1px solid #EFEDE8', background: i === 0 ? '#FCF0E8' : 'transparent' }}>
              <Avatar name={name[0]} color="#0B1E33" size={28} />
              <div className="ls-grow">
                <p style={{ fontWeight: 600, fontSize: u(11.5), whiteSpace: 'nowrap' }}>{name}</p>
                <p className="ls-muted" style={{ fontSize: u(10.5), whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{last}</p>
              </div>
              <span className="ls-muted" style={{ fontSize: u(10.5) }}>{channel}</span>
            </div>
          ))}
        </div>
        <div className="ls-grow" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="ls-row" style={{ padding: `${u(9)} ${u(12)}`, color: '#fff', background: 'linear-gradient(90deg,#8134AF,#DD2A7B 35%,#FA2A2A 55%,#F9A03F)' }}>
            <Avatar name="A" color="rgb(255 255 255 / .28)" size={30} />
            <div><p style={{ fontWeight: 700 }}>Aarav Sharma</p><p className="ls-small">Instagram</p></div>
          </div>
          <div className="ls-col ls-grow" style={{ justifyContent: 'flex-end', padding: u(12), background: '#FAFAFA', minHeight: 0, overflow: 'hidden' }}>
            {step < 3 && <p className="ls-small ls-muted" style={{ margin: 'auto' }}>Today</p>}
            {step >= 3 && <Bubble side="out" time="11:02">What is the price of the combo?</Bubble>}
            {step === 4 && <Dots />}
            {step >= 5 && (
              <Bubble time="11:02">
                The Glow Combo is ₹1,499 with free shipping above ₹999. Want the link?
                <Appear step={step} at={6}>
                  <p className={step === 6 ? 'ls-pop' : undefined} style={{ marginTop: u(5), padding: `${u(3)} ${u(8)}`, borderRadius: u(99), background: '#FBE4F0', border: '1px solid #F1BBD6', color: '#8F1F58', fontWeight: 600, fontSize: u(10.5) }}>Source: Pricing and plans.pdf</p>
                </Appear>
              </Bubble>
            )}
          </div>
        </div>
      </div>
      <div className="ls-row">
        <Field className="ls-grow" focus={typing}>
          {typing ? <Typed step={step} at={1} text="What is the price of the combo?" speed={32} /> : <span className="ls-muted">Type a customer question…</span>}
        </Field>
        <Btn press={step === 2}>Send</Btn>
      </div>
      <div className="ls-row" style={{ flexWrap: 'wrap', gap: u(6) }}>
        {['How much is the Glow Combo?', 'Do you ship to Pune?', 'What is your return policy?'].map((q, i) => <Btn key={q} kind="ghost" className={i ? 'ls-roomy' : undefined}>{q}</Btn>)}
      </div>
    </>
  )
}

const socialPush = {
  brand: { name: 'SocialPush', letter: 'S' },
  accent: '#0C8FCB',
  nav: [
    ['Publish', [[LayoutGrid, 'Overview'], [Users, 'Accounts'], [FileText, 'Composer'], [Table2, 'Posts'], [Calendar, 'Calendar']]],
    ['Grow', [[LineChart, 'Analytics'], [MessageSquare, 'Comments'], [Star, 'AI assistant']]],
    ['Workspace', [[Settings, 'Team']]],
  ],
}

/* January 2027. key = cell index from Mon 28 Dec. value = [platforms, title, step it appears] */
const posts = {
  0: [['YT'], 'New Year sale', 0],
  7: [['X', 'IG', 'TH'], 'Unboxing', 1],
  8: [['PI'], 'Care tips', 1],
  9: [['X', 'IG'], 'Poll', 2],
  10: [['YT', 'FB'], 'Case study', 2],
  11: [['IG', 'TH', 'PI', 'YT'], 'BTS', 3],
  12: [['FB'], 'Gift guide', 3],
  22: [['TH', 'PI'], 'Giveaway', 4],
  28: [['PI', 'YT', 'FB'], 'Team', 5],
}
const dragged = [['X', 'IG'], 'Product']
const days = [28, 29, 30, 31, ...Array.from({ length: 31 }, (_, i) => i + 1), 1, 2, 3, 4, 5, 6, 7]

function PostChip({ post: [platforms, title], color = '#14796E', className, style }) {
  return (
    <div className={className} style={{ borderRadius: u(5), padding: `${u(2)} ${u(4)}`, background: color, color: '#fff', fontSize: u(10.5), fontWeight: 600, lineHeight: 1.25, whiteSpace: 'nowrap', ...style }}>
      <p className="ls-wide" style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{platforms.length > 3 ? `${platforms.slice(0, 2).join('·')} +${platforms.length - 2}` : platforms.join('·')}</p>
      <p className="ls-wide" style={{ overflow: 'hidden', textOverflow: 'ellipsis', fontWeight: 500 }}>{title}</p>
      <p className="ls-narrow">{platforms[0]}{platforms.length > 1 && ` +${platforms.length - 1}`}</p>
    </div>
  )
}

/* 0-5 posts fill the month, 6 a post is picked up on the 21st, 7 it is held over the 22nd, 8 dropped there */
function PublishCalendar({ step }) {
  const round = { display: 'grid', placeItems: 'center', width: u(26), height: u(26), borderRadius: u(99), border: '1px solid #DDDAD3', background: '#fff' }
  const at = step >= 8 ? 25 : 24
  return (
    <>
      <div className="ls-row ls-between">
        <span style={round}>‹</span>
        <div className="ls-row">
          <strong style={{ fontSize: u(16) }}>January 2027</strong>
          {step === 8 && <Chip kind="ok" className="ls-pop">Moved to 22 Jan</Chip>}
        </div>
        <span style={round}>›</span>
      </div>
      <div className="ls-grow" style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gridTemplateRows: `${u(24)} repeat(6, minmax(0, 1fr))`, gap: 1, background: '#E4E2DC', border: '1px solid #E4E2DC', borderRadius: u(9), overflow: 'hidden' }}>
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => <b key={d} className="ls-muted" style={{ display: 'grid', placeItems: 'center', background: '#F1EFEA', fontSize: u(10.5), textTransform: 'uppercase' }}>{d}</b>)}
        {days.map((day, i) => {
          const outside = i < 4 || i > 34
          const target = i === 25 && (step === 6 || step === 7)
          return (
            <div key={i} style={{ position: 'relative', minWidth: 0, padding: u(3), background: target ? '#DDF1FB' : outside ? '#F7F5F1' : '#fff', boxShadow: target ? 'inset 0 0 0 2px var(--ls-accent)' : 'none' }}>
              <p style={{ fontSize: u(10.5), lineHeight: 1.3, color: outside ? '#A4A9B3' : '#626977' }}>{day}</p>
              {posts[i] && step >= posts[i][2] && <PostChip post={posts[i]} color={i === 0 ? '#0F6B34' : undefined} className="ls-pop" />}
              {i === at && step >= 5 && (
                <PostChip
                  key={step >= 8 ? 'dropped' : 'held'}
                  post={dragged}
                  className={step >= 8 || step === 5 ? 'ls-pop' : undefined}
                  style={step === 6 || step === 7 ? { position: 'relative', zIndex: 2, transition: 'transform .7s ease', transform: step === 7 ? `translate(calc(100% + ${u(7)}), ${u(-5)}) rotate(-4deg)` : `translate(0, ${u(-4)}) rotate(-4deg)`, boxShadow: '0 6px 14px rgb(14 18 32 / .3)' } : undefined}
                />
              )}
            </div>
          )
        })}
      </div>
    </>
  )
}

const ytAutomation = {
  brand: { name: 'YT-Automation', letter: 'Y' },
  accent: '#D61F4C',
  nav: [
    ['Create', [[Star, 'Generate'], [ListFilter, 'Pipeline'], [SquareKanban, 'Scenes'], [Users, 'Characters']]],
    ['Publish', [[SquareKanban, 'Approvals'], [Calendar, 'Calendar'], [FileText, 'Library']]],
    ['Grow', [[LineChart, 'Analytics']]],
    ['Setup', [[Settings, 'Brand kit'], [FileText, 'Prompt library']]],
    ['Operate', [[Wallet, 'API & spend'], [FileText, 'Logs'], [Heart, 'System health']]],
  ],
}

const stages = [
  ['Research', 0.02],
  ['Script', 0.05],
  ['Voice', 0.18],
  ['Keyframes', 0.42],
  ['Motion clips', 2.4],
  ['Assembly & captions', 0.1],
  ['Thumbnail & SEO', 0.06],
  ['Human QA', 0],
]

/* 0 waiting, 1 Start tapped, 2-8 one stage running per step, 9 waiting for a person */
function Pipeline({ step }) {
  const running = step - 2
  const cost = stages.slice(0, Math.max(0, step - 2)).reduce((sum, [, c]) => sum + c, 0)
  return (
    <div className="ls-card ls-col ls-grow" style={{ gap: u(5) }}>
      <div className="ls-row ls-between">
        <span>Cost <b style={{ fontVariantNumeric: 'tabular-nums' }}>${cost.toFixed(2)} / $4</b></span>
        <div className="ls-row"><Btn press={step === 1}>Start</Btn><Btn kind="ghost">Reset</Btn></div>
      </div>
      {stages.map(([name, c], i) => {
        const review = i === 7
        const done = !review && running > i
        const active = !review && running === i
        const waitingPerson = review && step >= 9
        return (
          <div key={name} className="ls-row" style={{ flex: 1, minHeight: 0, gap: u(10), padding: `0 ${u(10)}`, borderRadius: u(7), border: `1px solid ${waitingPerson ? '#E9B949' : active ? 'var(--ls-accent)' : '#E4E1D8'}`, background: waitingPerson ? '#FDF6E3' : active ? '#FDEFF2' : '#F6F4EE', transition: 'background .3s, border-color .3s' }}>
            <i style={{ flex: 'none', width: u(11), height: u(11), borderRadius: u(99), background: done ? '#17864A' : active ? 'var(--ls-accent)' : waitingPerson ? '#D99A0B' : '#C3CBD6' }} />
            <div className="ls-grow">
              <p style={{ fontWeight: 600, fontSize: u(12) }}>{name}{c > 0 && ` · $${c.toFixed(2)}`}</p>
              {!review && (
                <div style={{ marginTop: u(4), height: u(3), maxWidth: u(240), borderRadius: u(9), background: '#E2DFD6', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: done ? '100%' : active ? '65%' : '0%', background: done ? '#17864A' : 'var(--ls-accent)', transition: 'width .8s ease' }} />
                </div>
              )}
            </div>
            {done && <Chip kind="ok">Done</Chip>}
            {active && <Chip kind="accent">Running</Chip>}
            {waitingPerson && <Chip kind="warn" className="ls-pop">Waiting for your approval</Chip>}
            {!done && !active && !waitingPerson && <span className="ls-muted ls-small">Waiting</span>}
          </div>
        )
      })}
    </div>
  )
}

/* The three keyframes are real renders from the pipeline: cropped out of the original full-size capture. */
function Keyframe({ x, step, at, scene }) {
  const shown = step >= at
  const moving = step >= at + 3
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', borderRadius: u(10), background: '#1B2233' }}>
      {shown && (
        <div className="ls-appear" style={{ position: 'absolute', inset: 0 }}>
          <svg viewBox={`${x} 182 264 392`} preserveAspectRatio="xMidYMid slice" style={{ display: 'block', width: '100%', height: '100%', transformOrigin: '50% 45%', transform: moving ? 'scale(1.09)' : 'scale(1)', transition: 'transform 3.5s ease-out' }}>
            <image href="/images/work/yt-automation-scenes-lg.webp" width="1168" height="574" />
          </svg>
        </div>
      )}
      <div style={{ position: 'absolute', left: u(6), right: u(6), bottom: u(6), padding: `${u(5)} ${u(7)}`, borderRadius: u(7), background: 'rgb(14 18 32 / .82)', color: '#fff', fontSize: u(10.5), fontWeight: 600 }}>
        <div className="ls-row" style={{ gap: u(5) }}>
          {moving && <Play fill="currentColor" style={{ width: u(9), height: u(9), flex: 'none' }} />}
          <span>{moving ? 'Motion clip' : shown ? 'Keyframe' : 'Generating…'}<span className="ls-wide"> · scene {scene}</span></span>
        </div>
        <div style={{ marginTop: u(4), height: u(3), borderRadius: u(9), background: 'rgb(255 255 255 / .25)', overflow: 'hidden' }}>
          <div style={{ height: '100%', width: moving ? '100%' : '0%', background: '#FF5C80', transition: 'width 1.8s linear' }} />
        </div>
      </div>
    </div>
  )
}

/* 0 generating, 1-3 keyframes arrive, 4-6 each becomes a motion clip */
function Scenes({ step }) {
  const frames = [305, 591, 874].map((x, i) => <Keyframe key={x} x={x} step={step} at={i + 1} scene={i + 1} />)
  return (
    <>
      <p className="ls-muted">Six keyframes for “Govardhan” — each keyframe is generated first, then animated into a motion clip. Real renders from the pipeline.</p>
      <div className="ls-grow ls-wide" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gridTemplateRows: 'minmax(0, 1fr)', gap: u(10) }}>{frames}</div>
      <div className="ls-narrow ls-grow">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: 'repeat(2, minmax(0, 1fr))', gap: u(8), height: '100%' }}>
          <div style={{ gridRow: 'span 2', minHeight: 0 }}>{frames[1]}</div>
          {frames[0]}
          {frames[2]}
        </div>
      </div>
    </>
  )
}

const voiceCrm = {
  brand: { name: 'VoiceCRM', letter: 'V' },
  accent: '#4F46E5',
  nav: [
    ['Overview', [[LayoutGrid, 'Dashboard']]],
    ['Calls', [[Phone, 'Live calls'], [Table2, 'Calls'], [Star, 'Call insights']]],
    ['Sales', [[Users, 'Leads'], [SquareKanban, 'Follow-up tasks']]],
    ['Insights', [[LineChart, 'Reports'], [FileText, 'Exports']]],
    ['Admin', [[Settings, 'Team']]],
  ],
}

const perDay = [30, 35, 34, 36, 33, 37, 40, 40, 41, 43, 44, 49, 49, 51]
const px = (i) => (i / (perDay.length - 1)) * 100

function CallsChart({ step }) {
  const line = perDay.map((v, i) => `${px(i)},${100 - v}`).join(' ')
  return (
    <div className="ls-card ls-grow" style={{ display: 'flex', flexDirection: 'column' }}>
      <p className="ls-h">Calls per day (last 14 days)</p>
      <div className="ls-grow" style={{ position: 'relative', margin: `0 ${u(6)} ${u(17)} ${u(26)}` }}>
        {[100, 75, 50, 25, 0].map((v) => (
          <div key={v} style={{ position: 'absolute', left: 0, right: 0, top: `${100 - v}%`, borderTop: '1px solid #ECEAF2' }}>
            <span className="ls-muted" style={{ position: 'absolute', right: '100%', marginRight: u(6), transform: 'translateY(-50%)', fontSize: u(10.5) }}>{v}</span>
          </div>
        ))}
        <div style={{ position: 'absolute', inset: `${u(-5)}`, clipPath: step >= 2 ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)', transition: 'clip-path 1.6s ease' }}>
          <div style={{ position: 'absolute', inset: u(5) }}>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}>
              <polygon points={`0,100 ${line} 100,100`} fill="rgb(79 70 229 / .12)" />
              <polyline points={line} fill="none" stroke="#4F46E5" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
            </svg>
            {perDay.map((v, i) => <i key={i} style={{ position: 'absolute', left: `${px(i)}%`, top: `${100 - v}%`, width: u(7), height: u(7), margin: `${u(-3.5)} 0 0 ${u(-3.5)}`, borderRadius: u(99), background: '#4F46E5', border: '1px solid #fff' }} />)}
          </div>
        </div>
        {[27, 29, 31, 2, 4, 6, 8].map((d, i) => <span key={d} className="ls-muted" style={{ position: 'absolute', top: '100%', left: `${px(i * 2)}%`, marginTop: u(4), transform: 'translateX(-50%)', fontSize: u(10.5), whiteSpace: 'nowrap' }}>{d}<span className="ls-wide"> {i < 3 ? 'Dec' : 'Jan'}</span></span>)}
      </div>
    </div>
  )
}

/* 0 empty, 1 stat cards, 2 chart draws, 3 outcomes, 4 funnel, 5 one more call comes in */
function VoiceDashboard({ step }) {
  const stats = [
    ['Calls today', step >= 5 ? 38 : 37, '▲ 12%'],
    ['Avg handle time', '3m 12s', '▼ 4%', '#B42318'],
    ['Hot leads', 6, '▲ 8%'],
    ['Conversion', '17.6%', '▲ 2%'],
  ]
  const outcomes = [['Converted', 1, '#4F46E5'], ['Pending', 24, '#0B1E33'], ['Unconverted', 9, '#1F9E8F']]
  return (
    <>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: u(8) }}>
        {stats.map(([label, value, delta, color], i) => (
          <div key={label} className={step === 5 && i === 0 ? 'ls-card ls-stat ls-glow' : 'ls-card ls-stat'} style={{ flex: `1 1 ${u(125)}`, padding: `${u(8)} ${u(11)}` }}>
            <span style={{ textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{label}</span>
            <Appear step={step} at={1}>
              <div className="ls-row ls-between" style={{ alignItems: 'baseline', gap: u(4), whiteSpace: 'nowrap' }}>
                <strong>{value}</strong>
                <em style={{ color }}>{delta}</em>
              </div>
            </Appear>
          </div>
        ))}
      </div>
      <CallsChart step={step} />
      <div className="ls-roomy" style={{ display: 'flex', gap: u(10), height: u(132), flex: 'none' }}>
        <div className="ls-card ls-grow ls-wide">
          <p className="ls-h">Call outcomes</p>
          <Appear step={step} at={3}>
            <div className="ls-row" style={{ gap: u(20), justifyContent: 'center' }}>
              <div className="ls-pop" style={{ display: 'grid', placeItems: 'center', width: u(84), height: u(84), borderRadius: u(99), background: 'conic-gradient(#4F46E5 0 10.6deg, #0B1E33 0 264.7deg, #1F9E8F 0)' }}>
                <b style={{ display: 'grid', placeItems: 'center', width: u(52), height: u(52), borderRadius: u(99), background: '#fff', fontSize: u(18) }}>34</b>
              </div>
              <div>
                {outcomes.map(([label, n, color]) => <p key={label} className="ls-row ls-small" style={{ gap: u(6), marginBottom: u(3) }}><i style={{ width: u(9), height: u(9), borderRadius: u(2), background: color }} />{label} · {n}</p>)}
              </div>
            </div>
          </Appear>
        </div>
        <div className="ls-card ls-grow">
          <p className="ls-h">Enquiry funnel</p>
          {[['Calls', 412], ['Qualified', 238], ['Site visit', 121], ['Booked', 47]].map(([label, n], i) => (
            <div key={label} className="ls-row" style={{ marginBottom: u(3), fontSize: u(10.5), lineHeight: u(17) }}>
              <span className="ls-muted" style={{ width: u(54), flex: 'none', textAlign: 'right' }}>{label}</span>
              <div className="ls-grow" style={{ display: 'flex', justifyContent: 'center' }}>
                <b style={{ display: 'block', textAlign: 'center', width: step >= 4 ? `${Math.max(16, (n / 412) * 100)}%` : '0%', height: u(17), borderRadius: u(3), overflow: 'hidden', color: '#fff', background: ['#0B1E33', '#4F46E5', '#6D66EA', '#7F79EC'][i], transition: 'width .8s ease' }}>{n}</b>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

/* one row per step: [step it appears, speaker, words] */
const calls = [
  {
    name: 'Nisha Bhatia', phone: '+91 98xxx x1958', topic: 'Site visit booking', end: 76,
    lines: [
      [0, 'Aria', 'Hello, this is Aria from Skyline Residences. How can I help you today?'],
      [1, 'Customer', 'Hi, I want to see the sample flat this weekend.'],
      [3, 'Aria', 'Wonderful, I can offer Saturday 11 AM or 4 PM.'],
      [5, 'Customer', 'Saturday 4 PM please. Can I bring my parents?'],
    ],
    mood: (step) => (step >= 5 ? [['ok', 'Positive'], ['hot', 'Hot']] : [['warn', 'Neutral'], ['warn', 'Warm']]),
  },
  {
    name: 'Aarav Reddy', phone: '+91 98xxx x4808', topic: 'Price & payment plan', end: 117,
    lines: [
      [0, 'Aria', 'Hello, this is Aria from Skyline Residences. How can I help you today?'],
      [2, 'Customer', 'Your price is higher than the project next door.'],
      [4, 'Aria', 'I understand. Our carpet area is larger; may I share a per-sq-ft comparison?'],
      [6, 'Customer', 'Hmm, what discount can you give?'],
    ],
    mood: () => [['warn', 'Neutral'], ['warn', 'Warm']],
  },
]

function CallCard({ step, className, call: { name, phone, topic, end, lines, mood } }) {
  const t = end - (6 - step) * 4
  const [[sentimentKind, sentiment], [scoreKind, score]] = mood(step)
  const speaking = lines.filter(([at]) => at <= step).at(-1)[1] === 'Aria'
  return (
    <div className={className ? `ls-card ${className}` : 'ls-card'} style={{ display: 'flex', flexDirection: 'column', flex: '1 1 0', minHeight: 0, padding: 0, overflow: 'hidden' }}>
      <div className="ls-row" style={{ padding: `${u(8)} ${u(10)}`, borderBottom: '1px solid #EBEAE6' }}>
        <i style={{ flex: 'none', width: u(9), height: u(9), borderRadius: u(99), background: '#DC3626', opacity: step % 2 ? 0.35 : 1, transition: 'opacity .5s' }} />
        <div className="ls-grow">
          <p style={{ fontWeight: 700 }}>{name}</p>
          <p className="ls-muted" style={{ fontSize: u(10.5) }}>{phone} · {topic}</p>
        </div>
        <b className="ls-small" style={{ fontVariantNumeric: 'tabular-nums' }}>{Math.floor(t / 60)}:{String(t % 60).padStart(2, '0')}</b>
      </div>
      <div style={{ flex: '1 1 0', minHeight: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: u(8), padding: u(10) }}>
        {lines.map(([at, who, words]) => at <= step && (
          <div key={words} className={`ls-bubble is-${who === 'Aria' ? 'in' : 'out'}`} style={who === 'Aria' ? { background: '#E9E8FB', borderColor: '#E9E8FB' } : { background: '#fff', borderColor: '#DDDAD3' }}>
            <b className="ls-muted" style={{ display: 'block', fontSize: u(10.5), textTransform: 'uppercase' }}>{who}</b>
            {words}
          </div>
        ))}
      </div>
      <div className="ls-row ls-small" style={{ flexWrap: 'wrap', gap: u(6), padding: `${u(7)} ${u(10)}`, borderTop: '1px solid #EBEAE6' }}>
        <span className="ls-muted"><span className="ls-wide">Live s</span><span className="ls-narrow">S</span>entiment</span><Chip key={sentiment} kind={sentimentKind} className="ls-pop">{sentiment}</Chip>
        <span className="ls-muted">Lead score</span><Chip key={score} kind={scoreKind} className="ls-pop">{score}</Chip>
        <span className="ls-muted" style={{ marginLeft: 'auto' }}>{speaking ? 'Aria is speaking' : 'Listening'}</span>
      </div>
    </div>
  )
}

/* 0-6 the two transcripts grow line by line; sentiment and score follow what was said */
function LiveCalls({ step }) {
  return (
    <div className="ls-cols ls-grow">
      {calls.map((call, i) => <CallCard key={call.name} step={step} call={call} className={i ? 'ls-roomy' : undefined} />)}
    </div>
  )
}

export default {
  'socialflow-inbox': { ...socialFlow, title: 'Unified inbox', active: 'Unified inbox', steps: 7, ms: 1100, Body: UnifiedInbox },
  'socialpush-calendar': { ...socialPush, title: 'Calendar', active: 'Calendar', steps: 9, ms: 850, Body: PublishCalendar },
  'yt-automation-pipeline': { ...ytAutomation, title: 'Pipeline', active: 'Pipeline', steps: 10, ms: 900, Body: Pipeline },
  'yt-automation-scenes': { ...ytAutomation, title: 'Scenes', active: 'Scenes', steps: 7, ms: 1100, hold: 3600, Body: Scenes },
  'voicecrm-dashboard': { ...voiceCrm, title: 'Dashboard', active: 'Dashboard', steps: 6, ms: 900, hold: 3600, Body: VoiceDashboard },
  'voicecrm-live-calls': { ...voiceCrm, title: 'Live calls', active: 'Live calls', steps: 7, ms: 1500, Body: LiveCalls },
  'socialflow-comment-dm': { ...socialFlow, title: 'Comment to DM', active: 'Comment to DM', steps: 9, ms: 1100, Body: CommentToDm },
}
