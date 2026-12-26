import { BedDouble, Building2, CalendarDays, ClipboardList, FileText, Home, LayoutDashboard, Mail, Package, ReceiptIndianRupee, Settings, ShoppingCart, Sparkles, Star, Store, Table2, Users } from 'lucide-react'
import { Appear, Bubble, Btn, Chip, Dots, Field, Typed, u } from '../engine'

const rs = (n) => `₹${n.toLocaleString('en-IN')}`
const mono = { fontSize: u(10.5), letterSpacing: '.06em', textTransform: 'uppercase', color: '#626977' }

/* ---------------------------------------------------------------- Manufacturer CRM */
const crm = {
  brand: { name: 'Manufacturer CRM', letter: 'M' },
  accent: '#8F6B3D',
  nav: [
    ['Overview', [[LayoutDashboard, 'Dashboard']]],
    ['Sales', [[ClipboardList, 'Leads'], [Users, 'Customers'], [FileText, 'Quotations'], [ShoppingCart, 'Orders']]],
    ['Dealers', [[Store, 'Dealers'], [Home, 'Dealer portal']]],
    ['Catalogue', [[Package, 'Products'], [Table2, 'Inventory']]],
    ['After-sales', [[Settings, 'Service']]],
    ['Admin', [[Users, 'Employees']]],
  ],
}

const ACTUAL = [38, 42, 40, 46, 51, 49, 55, 58, 61, 60, 66, 71]
const TARGET = [40, 42, 44, 46, 48, 50, 54, 56, 58, 62, 64, 68]
const px = (i) => 1.5 + (i / 11) * 97
const py = (v) => 100 - v
const path = (a) => a.map((v, i) => `${i ? 'L' : 'M'}${px(i)} ${py(v)}`).join(' ')

function Series({ data, color }) {
  return (
    <>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}>
        <path d={path(data)} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      {data.map((v, i) => <i key={i} style={{ position: 'absolute', left: `${px(i)}%`, top: `${py(v)}%`, width: u(6), height: u(6), margin: u(-3), borderRadius: 99, background: color }} />)}
    </>
  )
}

/* 0 frame, 1 stats, 2 chart draws, 3 status + pipeline, 4 Dec inspected, 5 new lead arrives */
function Dashboard({ step }) {
  const lead = step >= 5
  const stats = [['Open leads', lead ? 15 : 14, lead && '+1 enquiry'], ['Orders', 18], ['Revenue (Dec)', '₹71.0 L', '▲ 8%'], ['Open tickets', 10]]
  const orders = [['Confirmed', 5, '#8F6B3D'], ['In Production', 5, '#0C1E33'], ['Dispatched', 5, '#1F9E8F'], ['Delivered', 3, '#9AA8B5']]
  const pipe = [['New', lead ? 18 : 17], ['Contacted', 13], ['Quotation sent', 9], ['Negotiation', 6]]
  let acc = 0
  const conic = orders.map(([, n, c]) => `${c} ${(acc / 18) * 100}% ${((acc += n) / 18) * 100}%`).join(',')
  return (
    <>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: u(8) }}>
        {stats.map(([l, v, note]) => (
          <div key={l} className={`ls-card ls-stat${lead && l === 'Open leads' ? ' ls-glow' : ''}${l === 'Open tickets' ? ' ls-roomy' : ''}`} style={{ flex: `1 1 ${u(80)}`, padding: `${u(8)} ${u(8)}` }}>
            <span style={{ whiteSpace: 'nowrap' }}>{l}</span>
            <Appear step={step} at={1}><strong style={{ fontSize: u(19), whiteSpace: 'nowrap' }}>{v}</strong></Appear>
            <em style={{ minHeight: u(15) }}>{note || '\u00a0'}</em>
          </div>
        ))}
      </div>
      <div className="ls-card ls-col ls-grow">
        <div className="ls-row ls-between">
          <p className="ls-h" style={{ marginBottom: 0 }}>Sales vs target (₹)</p>
          <span className="ls-row ls-small ls-muted"><b style={{ color: '#8F6B3D' }}>● Actual</b><b style={{ color: '#0C1E33' }}>● Target</b></span>
        </div>
        <div className="ls-grow" style={{ position: 'relative', margin: `${u(4)} ${u(4)} ${u(15)} ${u(28)}` }}>
          {[['1Cr', 0], ['75L', 25], ['50L', 50], ['25L', 75], ['0', 100]].map(([l, t]) => (
            <div key={l} style={{ position: 'absolute', left: 0, right: 0, top: `${t}%`, borderTop: '1px solid #EBEAE6' }}>
              <span className="ls-muted" style={{ position: 'absolute', right: `calc(100% + ${u(6)})`, top: u(-7), fontSize: u(10.5) }}>{l}</span>
            </div>
          ))}
          <div style={{ position: 'absolute', inset: 0, clipPath: step >= 2 ? 'inset(-10% -3% -10% -3%)' : 'inset(-10% 100% -10% -3%)', transition: 'clip-path 1s ease' }}>
            <Series data={ACTUAL} color="#8F6B3D" />
            <Series data={TARGET} color="#0C1E33" />
          </div>
          {['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'].map((m, i) => (
            <span key={m} className="ls-muted" style={{ position: 'absolute', left: `${px(i * 2)}%`, top: '100%', transform: 'translateX(-50%)', fontSize: u(10.5) }}>{m}</span>
          ))}
          <Appear step={step} at={4} style={{ position: 'absolute', right: u(4), top: u(-2) }}>
            <div className="ls-card ls-small" style={{ padding: `${u(4)} ${u(8)}`, whiteSpace: 'nowrap', boxShadow: '0 6px 18px -8px rgb(0 0 0 / .3)' }}><b>Dec</b> · Actual ₹71.0 L · Target ₹68.0 L</div>
          </Appear>
        </div>
      </div>
      <div className="ls-row" style={{ alignItems: 'stretch', gap: u(10) }}>
        <div className="ls-card ls-wide ls-grow">
          <p className="ls-h">Orders by status</p>
          <Appear step={step} at={3}>
            <div className="ls-row" style={{ gap: u(14) }}>
              <div style={{ width: u(84), height: u(84), flex: 'none', borderRadius: 99, background: `conic-gradient(${conic})`, display: 'grid', placeItems: 'center' }}>
                <span style={{ width: u(52), height: u(52), borderRadius: 99, background: '#fff', display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: u(17) }}>18</span>
              </div>
              <div className="ls-small">{orders.map(([l, n, c]) => <p key={l} style={{ whiteSpace: 'nowrap' }}><b style={{ color: c }}>■</b> {l} · {n}</p>)}</div>
            </div>
          </Appear>
        </div>
        <div className="ls-card ls-grow ls-roomy">
          <p className="ls-h">Lead pipeline</p>
          <div className="ls-col" style={{ gap: u(4) }}>
            {pipe.map(([l, n], i) => (
              <div key={l} className="ls-row">
                <span className="ls-small ls-muted" style={{ width: u(82), flex: 'none', textAlign: 'right' }}>{l}</span>
                <div className="ls-grow" style={{ display: 'flex', justifyContent: 'center' }}>
                  <span style={{ width: step >= 3 ? `${(n / 18) * 100}%` : '12%', transition: 'width .7s', background: ['#0C1E33', '#8F6B3D', '#96754C', '#A2845D'][i], color: '#fff', borderRadius: u(3), textAlign: 'center', fontSize: u(10.5), fontWeight: 700, lineHeight: u(17) }}>{n}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

/* 0 empty, 1 customer, 2 qty typed, 3 add line, 4 totals, 5 send tapped, 6 sent, 7 convert tapped, 8 order created */
function Quotation({ step }) {
  const added = step >= 3
  const sub = added ? 4 * 3450 : 0
  const gst = Math.round(sub * 0.18)
  const status = step >= 8 ? ['ok', 'Order created'] : step >= 6 ? ['info', 'Sent'] : ['muted', 'Draft']
  const cell = { display: 'grid', gridTemplateColumns: `1fr ${u(26)} ${u(46)} ${u(52)}`, gap: u(4), textAlign: 'right' }
  return (
    <div className="ls-cols ls-grow">
      <div className="ls-card ls-col ls-roomy" style={{ alignSelf: 'flex-start', width: '100%' }}>
        <p className="ls-h ls-wide" style={{ marginBottom: 0 }}>Quotation builder</p>
        <Field className="ls-wide" label="Customer" focus={step === 1}>{step >= 1 ? 'Demo Dealer · Jaipur' : <span className="ls-muted">Select customer…</span>}</Field>
        <Field label="Product">PUR 1001 · Pure Basin Mixer</Field>
        <div className="ls-row">
          <Field className="ls-grow" label="Finish">Chrome</Field>
          <div style={{ width: u(64) }}><Field label="Qty" focus={step === 2}>{step >= 2 ? <Typed step={step} at={2} text="4" speed={250} /> : '1'}</Field></div>
        </div>
        <Btn press={step === 3}>Add line</Btn>
        {!added && <p className="ls-small ls-muted ls-wide">No lines yet. Add products here or from the Products catalogue.</p>}
      </div>
      <div className="ls-col" style={{ flex: '1.25' }}>
        <div className="ls-card ls-col" style={{ gap: u(5), boxShadow: '0 8px 22px -14px rgb(14 18 32 / .4)' }}>
          <div className="ls-row ls-between" style={{ alignItems: 'flex-start', paddingBottom: u(7), borderBottom: `${u(2)} solid #8F6B3D` }}>
            <div>
              <b style={{ color: '#8F6B3D', letterSpacing: '.1em', fontSize: u(15) }}>YOUR BRAND</b>
              <p className="ls-small ls-muted ls-wide">Premium bath fittings · Delhi</p>
            </div>
            <div className="ls-small" style={{ textAlign: 'right' }}>
              <b>QUOTATION</b><p>QT-2026-130</p><p className="ls-wide">2027-01-09</p>
              <Chip key={status[1]} kind={status[0]} className="ls-pop">{status[1]}</Chip>
            </div>
          </div>
          <p><b>Bill to:</b> {step >= 1 ? 'Demo Dealer, Jaipur' : '— select a customer —'}</p>
          <div className="ls-small ls-wide" style={{ ...cell, ...mono, borderBottom: '1px solid #E9E7E2' }}><span style={{ textAlign: 'left' }}>Item</span><span>Qty</span><span>Rate</span><span>Amount</span></div>
          <div style={{ minHeight: u(30) }}>
            {added ? (
              <div className="ls-small ls-appear" style={cell}><span style={{ textAlign: 'left' }}>Pure Basin Mixer · Chrome</span><span>4</span><span>{rs(3450)}</span><b>{rs(sub)}</b></div>
            ) : <p className="ls-small ls-muted">No items yet</p>}
          </div>
          <div style={{ marginLeft: '32%' }}>
            <p className="ls-row ls-between"><span>Subtotal</span><span>{rs(sub)}</span></p>
            <p className="ls-row ls-between"><span>GST (18%)</span><span>{rs(gst)}</span></p>
            <p className="ls-row ls-between" style={{ borderTop: `${u(1.5)} solid #0C1E33`, marginTop: u(4), paddingTop: u(4), fontWeight: 700, fontSize: u(14) }}><span>Total</span><span key={sub} className="ls-pop">{rs(sub + gst)}</span></p>
          </div>
          <p className="ls-small ls-muted ls-wide">Prices in INR. Valid for 15 days. Delivery 2-3 weeks from order confirmation. Payment: 50% advance, balance before dispatch.</p>
        </div>
        <div className="ls-row" style={{ flexWrap: 'wrap', gap: u(6) }}>
          <span style={{ '--ls-accent': '#0C1E33' }}><Btn press={step === 5}>Send via WhatsApp</Btn></span>
          <span className="ls-wide" style={{ '--ls-accent': '#0C1E33' }}><Btn>Send via Email</Btn></span>
          <Btn press={step === 7}>Convert to order</Btn>
        </div>
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- NRI Advisory */
const nri = {
  brand: { name: 'NRI Advisory', letter: 'N' },
  accent: '#A87708',
  nav: [['Experience', [[FileText, 'Risk assessment']]], ['Clients', [[Users, 'Client portal']]]],
}

const QUESTIONS = [
  ['Coordination', 'How old is the parent or elder relative you support in India?', 'The age band sets how urgent the planning is.', ['Under 55', '55 to 65', '65 or above'], 2],
  ['Legal', 'Is there a registered Power of Attorney for them?', 'It decides who can act when you are abroad.', ['Yes', 'In progress', 'No'], 2],
  ['Health', 'Do they have cashless health insurance?', 'Cover changes what happens in an emergency.', ['Yes', 'Not sure', 'No'], 1],
]
const PLAN = ['Register a Power of Attorney (within 30 days)', 'Draft and register a Will (within 60 days)', 'Buy a cashless family floater (within 45 days)', 'Annual family document review (every year)']

/* 0 Q1, 1 pick, 2 Q2, 3 pick, 4 Q3, 5 pick, 6 verdict, 7 playbook + PDF */
function Assessment({ step }) {
  const done = step >= 6
  const q = Math.min(2, Math.floor(step / 2))
  const [tag, text, help, options, pick] = QUESTIONS[q]
  return (
    <>
      <div className="ls-card ls-col" style={{ gap: u(9), padding: u(16) }}>
        <div style={{ height: u(6), borderRadius: 99, background: '#F2EBDB', overflow: 'hidden' }}>
          <div style={{ height: '100%', width: done ? '100%' : `${((q + (step % 2)) / 8) * 100}%`, background: 'var(--ls-accent)', transition: 'width .5s' }} />
        </div>
        {!done ? (
          <div key={q} className="ls-col ls-appear" style={{ gap: u(9), minHeight: u(150) }}>
            <p style={{ ...mono, fontWeight: 700 }}>Question {q + 1} of 8 · {tag}</p>
            <p style={{ fontWeight: 700, fontSize: u(16) }}>{text}</p>
            <p className="ls-muted">{help}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: u(8) }}>
              {options.map((o, i) => {
                const on = step % 2 === 1 && i === pick
                return <div key={o} className={on ? 'ls-pop' : undefined} style={{ flex: `1 1 ${u(150)}`, padding: u(13), borderRadius: u(10), border: `1px solid ${on ? '#A87708' : '#E3E0D9'}`, background: on ? '#F7F0DD' : '#fff', fontWeight: on ? 700 : 400, fontSize: u(13) }}>{o}</div>
              })}
            </div>
          </div>
        ) : (
          <div className="ls-col ls-appear">
            <p style={{ ...mono, fontWeight: 700 }}>Assessment complete · your verdict</p>
            <div className="ls-row" style={{ gap: u(12) }}>
              <span className="ls-pop" style={{ width: u(40), height: u(40), flex: 'none', borderRadius: 99, background: '#E8890C', boxShadow: '0 0 0 ' + u(6) + ' #FDF1D6' }} />
              <div>
                <p style={{ fontWeight: 700, fontSize: u(18) }}>Orange: plan soon</p>
                <p className="ls-muted">Parent is 65 or above, with no registered Power of Attorney.</p>
              </div>
            </div>
          </div>
        )}
      </div>
      {done && (
        <Appear step={step} at={7} className="ls-card ls-col" style={{ gap: u(7) }}>
          <p className="ls-h" style={{ marginBottom: 0 }}>Your action playbook, in order of priority</p>
          {PLAN.map((p, i) => (
            <div key={p} className="ls-row" style={{ padding: `${u(5)} 0`, borderTop: '1px solid #EEECE7' }}>
              <b style={{ width: u(20), height: u(20), flex: 'none', borderRadius: 99, display: 'grid', placeItems: 'center', background: '#F7F0DD', color: '#7A5606', fontSize: u(11) }}>{i + 1}</b>
              <span>{p}</span>
            </div>
          ))}
          <div className="ls-row" style={{ flexWrap: 'wrap' }}><Btn>Download PDF report</Btn><Btn kind="ghost">Open client portal</Btn></div>
        </Appear>
      )}
    </>
  )
}

/* 0 open, 1 tick action, 2 upload tapped, 3 doc received, 4 typing question, 5 sent, 6 advisor typing, 7 reply */
function Portal({ step }) {
  const docs = [
    ['Passport and OCI copies', 'Received · 12 Nov'],
    ['Property title deed', 'Under review · 18 Dec'],
    ['Bank nomination forms', step >= 3 ? 'Received · today' : 'Requested', step >= 3],
    ['Draft Power of Attorney', 'Ready to sign · 02 Jan'],
    ['Health insurance policy', 'Received · 21 Nov'],
  ]
  const head = { ...mono, fontWeight: 700 }
  const question = 'Can signing happen at the consulate?'
  return (
    <>
      <p>Signed in as <b>Anika Menon</b> · Dubai · member since 2026</p>
      <div className="ls-row ls-wide" style={{ alignItems: 'stretch', gap: u(10) }}>
        <div className="ls-card ls-col" style={{ flex: 0.7 }}>
          <p style={head}>Risk profile</p>
          <p className="ls-muted">No assessment yet.</p>
          <div><Btn>Take the assessment</Btn></div>
        </div>
        <div className="ls-card ls-col" style={{ flex: 1.3, gap: u(5) }}>
          <p style={head}>Action plan</p>
          <p className="ls-muted">{step >= 1 ? 1 : 0} of 4 actions complete</p>
          {PLAN.map((p, i) => {
            const on = i === 2 && step >= 1
            return (
              <div key={p} className="ls-row ls-small">
                <span key={String(on)} className={on ? 'ls-pop' : undefined} style={{ width: u(12), height: u(12), flex: 'none', borderRadius: u(3), border: '1px solid #9AA1AE', background: on ? 'var(--ls-accent)' : '#fff', color: '#fff', fontSize: u(10), lineHeight: u(10), textAlign: 'center' }}>{on ? '✓' : ''}</span>
                <span style={{ textDecoration: on ? 'line-through' : 'none' }}>{p}</span>
              </div>
            )
          })}
        </div>
      </div>
      <div className="ls-cols ls-grow">
        <div className="ls-card ls-col" style={{ gap: u(2) }}>
          <p style={head}>Document vault</p>
          {docs.map(([n, s, fresh], i) => (
            <div key={n} className={i === 0 || i === 4 ? 'ls-row ls-between ls-small ls-wide' : 'ls-row ls-between ls-small'} style={{ padding: `${u(6)} 0`, borderBottom: '1px solid #EEECE7' }}>
              <span>{n}</span>
              {fresh ? <Chip kind="ok" className="ls-pop">{s}</Chip> : <span className="ls-muted" style={{ whiteSpace: 'nowrap' }}>{s}</span>}
            </div>
          ))}
          <div style={{ marginTop: u(6) }}><Btn kind="ghost" press={step === 2}>Upload a document</Btn></div>
        </div>
        <div className="ls-card ls-col" style={{ gap: u(5) }}>
          <p style={head}>Advisor messages</p>
          <div className="ls-col ls-grow" style={{ justifyContent: 'flex-end', overflow: 'hidden', minHeight: u(120), gap: u(5) }}>
            <div className="ls-col ls-wide"><Bubble>Welcome. I&apos;ve reviewed your assessment. The POA draft is ready for your signature this week.</Bubble></div>
            {step >= 5 && <Bubble side="out">Thanks. {question}</Bubble>}
            {step === 6 && <Dots />}
            {step >= 7 && <Bubble>Yes, we&apos;ll book a slot and share the exact steps.</Bubble>}
          </div>
          <div className="ls-row">
            <Field className="ls-grow" focus={step === 4}>{step === 4 ? <Typed step={step} at={4} text={question} speed={28} /> : <span className="ls-muted">Message your advisor</span>}</Field>
            <Btn press={step === 5}>Send</Btn>
          </div>
        </div>
      </div>
    </>
  )
}

/* ---------------------------------------------------------------- Eco resort */
const resort = {
  brand: { name: 'Eco Resort', letter: 'E' },
  accent: '#2F5D3A',
  nav: [
    ['Guest site', [[CalendarDays, 'Book a stay']]],
    ['Guest account', [[BedDouble, 'My bookings']]],
    ['Admin', [[Table2, 'Bookings'], [CalendarDays, 'Blocked dates'], [BedDouble, 'Rooms'], [Star, 'Reviews'], [Mail, 'Enquiries'], [Package, 'Gallery']]],
  ],
}

/* 0 empty, 1 check-in, 2 check-out, 3 guests, 4 search tapped, 5 rooms, 6 room picked */
function Book({ step }) {
  const stage = step >= 5 ? 1 : 0
  const box = { flex: `1 1 ${u(120)}`, maxWidth: u(160), minWidth: 0 }
  const blank = <span className="ls-muted">dd-mm-yyyy</span>
  return (
    <>
      <div className="ls-card ls-col" style={{ padding: u(14), gap: u(9) }}>
        <div style={{ display: 'flex', gap: u(4) }}>
          {['Dates', 'Rooms', 'Guest', 'Payment', 'Done'].map((s, i) => (
            <span key={s} style={{ flex: 1, ...mono, textAlign: 'center', fontWeight: 700, paddingBottom: u(7), borderBottom: `${u(3)} solid ${i <= stage ? '#2F5D3A' : '#E7E5E0'}`, color: i <= stage ? '#2F5D3A' : '#737A88', transition: 'all .3s' }}>{s}</span>
          ))}
        </div>
        <p className="ls-wide" style={{ fontWeight: 700, fontSize: u(17) }}>Check availability</p>
        <p className="ls-muted ls-wide">Blocked dates and existing bookings are excluded automatically.</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: u(8) }}>
          <div style={box}><Field label="CHECK-IN" focus={step === 1}>{step >= 1 ? <Typed step={step} at={1} text="15-01-2027" speed={70} /> : blank}</Field></div>
          <div style={box}><Field label="CHECK-OUT" focus={step === 2}>{step >= 2 ? <Typed step={step} at={2} text="18-01-2027" speed={70} /> : blank}</Field></div>
          <div style={box}><Field label="ADULTS" focus={step === 3}>{step >= 3 ? '2' : '1'}</Field></div>
          <div style={box}><Field label="CHILDREN">0</Field></div>
        </div>
        <div><Btn press={step === 4}>Search rooms</Btn></div>
      </div>
      <Appear step={step} at={5} className="ls-col">
        <p className="ls-h" style={{ marginBottom: 0 }}>Available for 3 nights · 2 adults</p>
        {[['Deluxe room', 'Sleeps 2'], ['Family room', 'Sleeps 4']].map(([n, s], i) => {
          const on = i === 0 && step >= 6
          return (
            <div key={n} className={`ls-card ls-row ls-between${on ? ' ls-glow' : ''}${i ? ' ls-roomy' : ''}`}>
              <div className="ls-row">
                <span style={{ width: u(38), height: u(38), flex: 'none', display: 'grid', placeItems: 'center', borderRadius: u(8), background: '#E3EDE4', color: '#2F5D3A' }}><BedDouble style={{ width: u(20), height: u(20) }} /></span>
                <div><b>{n}</b><p className="ls-small ls-muted">{s} · 15 to 18 Jan</p></div>
              </div>
              <Btn kind={on ? 'solid' : 'ghost'} press={on && step === 6}>{on ? 'Selected ✓' : 'Select'}</Btn>
            </div>
          )
        })}
      </Appear>
    </>
  )
}

/* ---------------------------------------------------------------- Restoration survey app */
const TEAL = '#0F766E'
const ITEMS = [
  ['Basin mixer', 'Fair', 2100, 6200, 7400],
  ['Wall mixer with diverter', 'Fair', 3900, 11400, 13500],
  ['Overhead shower 8 inch', 'Poor', 2400, 7600, 8900],
]

const pill = (on) => ({ padding: `${u(4)} ${u(12)}`, borderRadius: 99, border: `1px solid ${on ? '#0C1E33' : '#DDDAD3'}`, background: on ? '#0C1E33' : '#fff', color: on ? '#fff' : '#16181F', fontWeight: 600, fontSize: u(12), transition: 'all .25s' })

/* 0 blank room, 1..3 item 1 (condition, choice, ticked) ... each item: condition then choice; 7 all queued */
function Survey({ step }) {
  const queued = step >= 7 ? 3 : Math.floor(step / 2)
  return (
    <>
      <div className="ls-row ls-between" style={{ margin: `${u(-14)} ${u(-14)} 0`, padding: `${u(20)} ${u(18)} ${u(10)}`, background: '#FCEFD0', color: '#875800', fontWeight: 700, fontSize: u(13.5) }}>
        <span>Offline — {queued} {queued === 1 ? 'item' : 'items'} queued</span>
        <Btn>Sync</Btn>
      </div>
      <div className="ls-row">
        {['Room 101', 'Room 102'].map((r, i) => <span key={r} style={{ flex: 1, textAlign: 'center', padding: u(8), borderRadius: u(9), fontWeight: 700, border: `1px solid ${i ? '#DDDAD3' : TEAL}`, background: i ? '#fff' : TEAL, color: i ? '#16181F' : '#fff' }}>{r}</span>)}
      </div>
      {ITEMS.map(([name, cond, restore, fresh, market], i) => {
        const rated = step >= i * 2 + 1
        const chosen = step >= i * 2 + 2
        const active = step === i * 2 + 1 || step === i * 2 + 2
        return (
          <div key={name} className={`ls-card ls-col${i > 1 ? ' ls-roomy' : ''}`} style={{ gap: u(9), padding: u(11), borderColor: chosen || active ? TEAL : undefined, borderLeftWidth: u(3) }}>
            <div className="ls-row">
              <span key={String(chosen)} className={chosen ? 'ls-pop' : undefined} style={{ width: u(16), height: u(16), flex: 'none', borderRadius: u(3), border: `1px solid ${chosen ? TEAL : '#9AA1AE'}`, background: chosen ? TEAL : '#fff', color: '#fff', textAlign: 'center', fontSize: u(12), lineHeight: u(15) }}>{chosen ? '✓' : ''}</span>
              <div><b style={{ fontSize: u(14) }}>{name}</b><p className="ls-small ls-muted">Chrome · condition {rated ? cond : '—'}</p></div>
            </div>
            <div className="ls-row" style={{ gap: u(6) }}>{['Good', 'Fair', 'Poor'].map((c) => <span key={c} style={pill(rated && c === cond)}>{c}</span>)}</div>
            <div className="ls-row" style={{ gap: u(6) }}>{['Restore', 'Replace'].map((c) => <span key={c} style={pill(chosen && c === 'Restore')}>{c}</span>)}</div>
            <div style={{ fontSize: u(11.5), fontVariantNumeric: 'tabular-nums' }}>
              <p>Restore <b style={{ color: TEAL }}>{rs(restore)}</b>&ensp;New fitting {rs(fresh)}</p>
              <p>Market {rs(market)}&ensp;Saves {rs(market - restore)}</p>
            </div>
          </div>
        )
      })}
    </>
  )
}

/* ---------------------------------------------------------------- Serviced apartment PMS */
const pms = {
  brand: { name: 'Apartment PMS', letter: 'A' },
  accent: '#A87731',
  nav: [
    ['Front office', [[CalendarDays, 'Room calendar'], [ClipboardList, 'Reservations'], [Users, 'Check-in'], [ReceiptIndianRupee, 'Folios']]],
    ['Operations', [[Sparkles, 'Housekeeping'], [Package, 'Inventory'], [Users, 'Payroll']]],
    ['Owners', [[Building2, 'Owner portal']]],
  ],
}

const G = '#0F7A40'
const N = '#1C3A5E'
const S = '#6B7887'
const A = '#B07A10'
const COLS = 12.2
/* [room, type, bars: [start column, width, guest, nights, colour]] */
const ROOMS = [
  ['101', 'Studio', [[0, 1.95, 'Manav Sethi', 2, G], [3, 1.95, 'Meera Sharma', 2, N], [6, 2.9, 'Rohan Verma', 3, N]]],
  ['102', 'Studio', [[0, 3.95, 'Pooja Menon', 5, G], [7, 4.95, 'Aditya Sethi', 5, N]]],
  ['103', 'Studio', [[0, 0.95, 'Dia Roy', 1, S], [3, 2.95, 'Isha Mehta', 3, N], [7, 2.95, 'Kavya Bhatia', 3, N]]],
  ['104', 'Studio', [[0, 0.95, 'Dev Anand', 1, S], [4, 0.95, 'Dev Puri', 1, N], [8, 4.2, 'Vivaan Bhatia', 5, N]]],
  ['201', '1 BHK', [[0, 3.95, 'Vivaan Das', 4, G], [5, 5.95, 'Kavya Nair', 6, N]]],
  ['202', '1 BHK', [[0, 2.95, 'Anika Joshi', 4, G], [5, 5.95, 'Tanya Nair', 6, N]]],
  ['203', '1 BHK', [[0, 0.95, 'Aarti Jain', 1, S], [4, 5.95, 'Kabir Saxena', 6, N], [11, 1.2, 'Aditya Sen', 3, N]]],
  ['204', '1 BHK', [[0, 2.95, 'Rohan Kapoor', 5, G], [5, 4.95, 'Nisha Bhatia', 5, N], [10, 2.2, 'Ishaan Verma', 6, N]]],
  ['301', '2 BHK', [[1, 1.95, 'Kavya Bansal', 2, G], [3, 1.95, 'Ananya Nair', 2, A], [7, 3.95, 'Aarav Mehta', 4, N]]],
  ['302', '2 BHK', [[1, 1.95, 'Karan Khanna', 2, G], [3, 0.95, 'Neha Gill', 1, N], [4, 3.95, 'Vivaan Bansal', 4, N], [9, 3.2, 'Pooja Das', 5, A]]],
  ['401', 'Penthouse', [[0, 1.95, 'Kavya Sethi', 2, S], [2, 5.95, 'Manav Reddy', 6, G], [8, 2.95, 'Nisha Nair', 3, N]]],
  ['402', 'Penthouse', [[0, 1.95, 'Simran Shah', 2, S], [3, 4.95, 'Simran Rao', 5, N], [8, 0.95, 'Sia Dutt', 1, N], [10, 2.2, 'Ishaan Gupta', 3, N]]],
]
const initials = (n) => n.split(' ').map((w) => w[0]).join('')
const first = (n) => n.split(' ')[0]

function Bar({ bar: [s, w, name, nights, colour], className, style }) {
  const wide = w >= 4 ? `${name} · ${nights} nights` : w >= 2.7 ? name : w >= 1.7 ? first(name) : initials(name)
  const narrow = w >= 4.5 ? name : w >= 2.2 ? first(name) : initials(name)
  return (
    <div className={className} style={{ position: 'absolute', top: u(3), bottom: u(3), left: `${(s / COLS) * 100}%`, width: `${(Math.min(w, COLS - s) / COLS) * 100}%`, borderRadius: u(5), background: colour, color: '#fff', fontWeight: 700, fontSize: u(10.5), display: 'flex', alignItems: 'center', paddingLeft: u(5), whiteSpace: 'nowrap', overflow: 'hidden', transition: 'background .5s', borderRight: `${u(4)} solid rgb(255 255 255 / .28)`, ...style }}>
      <span className="ls-wide">{wide}</span>
      <span className="ls-narrow">{narrow}</span>
    </div>
  )
}

/* 0 empty grid, 1 bars in, 2 new booking arrives, 3 placed on 102, 4 guest checks in (Meera) */
function Bookings({ step }) {
  const rows = ROOMS.map(([no, type, bars]) => [no, type, bars.map((b) => (b[2] === 'Meera Sharma' && step >= 4 ? [...b.slice(0, 4), G] : b))])
  return (
    <>
      <div className="ls-row ls-between">
        <b style={{ fontSize: u(13) }}>12 apartments</b>
        <span style={{ minHeight: u(18) }}>
          {step >= 4 ? <Chip key="in" kind="ok" className="ls-pop">101 · Meera Sharma checked in</Chip>
            : step >= 3 ? <Chip key="put" kind="ok" className="ls-pop">Placed on 102 · 2 nights</Chip>
              : step >= 2 && <Chip key="new" kind="warn" className="ls-pop">New OTA booking · Riya Paul</Chip>}
        </span>
      </div>
      <div className="ls-card ls-grow" style={{ padding: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {rows.map(([no, type, bars], i) => (
          <div key={no} className={[2, 6, 8, 11].includes(i) ? 'ls-roomy' : undefined} style={{ flex: 1, minHeight: 0, display: 'flex', borderBottom: '1px solid #ECEEF2' }}>
            <div style={{ width: u(92), flex: 'none', display: 'flex', alignItems: 'center', gap: u(3), paddingLeft: u(8), fontWeight: 700, fontSize: u(11), borderRight: '1px solid #ECEEF2', whiteSpace: 'nowrap' }}>{no}<span className="ls-wide"> · {type}</span></div>
            <div style={{ position: 'relative', flex: 1, overflow: 'hidden', background: `repeating-linear-gradient(90deg, transparent 0 calc(100% / ${COLS} - 1px), #ECEEF2 0 calc(100% / ${COLS}))` }}>
              {step >= 1 && bars.map((b) => <Bar key={b[2]} bar={b} className="ls-appear" style={{ animationDelay: `${b[0] * 45}ms` }} />)}
              {no === '102' && step >= 3 && <Bar bar={[4.4, 1.95, 'Riya Paul', 2, N]} className="ls-pop" style={{ boxShadow: `0 0 0 ${u(2)} #A87731` }} />}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

/* 0 folio, 1 GST line, 2 amount typed, 3 record tapped, 4 balance cleared, 5 generate tapped, 6 invoice */
function Folio({ step }) {
  const paid = step >= 4
  const line = { display: 'flex', justifyContent: 'space-between', gap: u(10), padding: `${u(8)} 0`, borderBottom: '1px solid #E9E7E2', fontSize: u(13), fontVariantNumeric: 'tabular-nums' }
  const total = { ...line, fontWeight: 700, borderTop: `${u(1.5)} solid #0C1E33` }
  return (
    <>
      <div className="ls-row ls-between" style={{ flexWrap: 'wrap' }}>
        <b style={{ fontSize: u(14) }}>Guest folio · 204 · 1 BHK</b>
        <Chip key={String(paid)} kind={paid ? 'ok' : 'warn'} className="ls-pop">{paid ? 'Settled' : 'Balance due'}</Chip>
      </div>
      <div className="ls-card" style={{ padding: `${u(2)} ${u(14)} ${u(14)}` }}>
        <p style={line}><span>Room · 3 night(s) × ₹3,600</span><span>₹10,800</span></p>
        <Appear step={step} at={1}><p style={line}><span>GST on room (12%)</span><span>₹1,296</span></p></Appear>
        <p style={total}><span>Folio total</span><span>{step >= 1 ? '₹12,096' : '₹10,800'}</span></p>
        <p style={line}><span>Payment · UPI · Advance</span><span>- ₹3,240</span></p>
        {paid && <p className="ls-appear" style={line}><span>Payment · UPI</span><span>- ₹8,856</span></p>}
        <p style={{ ...total, borderBottom: 0 }}><span>Balance due</span><span key={String(paid) + String(step >= 1)} className="ls-pop">{paid ? '₹0' : step >= 1 ? '₹8,856' : '₹7,560'}</span></p>
        <div className="ls-row" style={{ flexWrap: 'wrap', gap: u(7) }}>
          <span className="ls-wide"><Btn kind="ghost">Add POS charge</Btn></span>
          <div style={{ width: u(92) }}><Field focus={step === 2}>{step === 2 || step === 3 ? <Typed step={step} at={2} text="8856" speed={130} /> : <span className="ls-muted">Amount</span>}</Field></div>
          <div style={{ width: u(78) }}><Field>UPI ▾</Field></div>
          <Btn kind="ghost" press={step === 3}>Record payment</Btn>
          <span className="ls-wide"><Btn kind="ghost">Split stay (room move)</Btn></span>
          <Btn press={step === 5}>Generate GST invoice</Btn>
        </div>
      </div>
      <Appear step={step} at={6} className="ls-card ls-row ls-between">
        <div className="ls-row">
          <span style={{ width: u(34), height: u(34), flex: 'none', display: 'grid', placeItems: 'center', borderRadius: u(8), background: '#E3F5EA', color: '#11713A' }}><FileText style={{ width: u(18), height: u(18) }} /></span>
          <div><b>GST invoice generated</b><p className="ls-small ls-muted">Room ₹10,800 + GST ₹1,296 = ₹12,096</p></div>
        </div>
        <Chip kind="ok">Paid</Chip>
      </Appear>
    </>
  )
}

export default {
  'manufacturer-crm-dashboard': { ...crm, title: 'Dashboard', active: 'Dashboard', steps: 6, ms: 1100, Body: Dashboard },
  'manufacturer-crm-quotation': { ...crm, title: 'Quotations', active: 'Quotations', steps: 9, ms: 1000, Body: Quotation },
  'nri-advisory-assessment': { ...nri, title: 'Risk assessment', active: 'Risk assessment', steps: 8, ms: 1100, Body: Assessment },
  'nri-advisory-portal': { ...nri, title: 'Client portal', active: 'Client portal', steps: 8, ms: 1200, Body: Portal },
  'resort-booking-book': { ...resort, title: 'Book a stay', active: 'Book a stay', steps: 8, ms: 1100, Body: Book },
  'restoration-platform-survey-app': { kind: 'phone', accent: TEAL, steps: 8, ms: 900, Body: Survey },
  'serviced-apartment-bookings': { ...pms, title: 'Room calendar', active: 'Room calendar', steps: 5, ms: 1500, Body: Bookings },
  'serviced-apartment-folio': { ...pms, title: 'Folio', active: 'Folios', steps: 7, ms: 1100, Body: Folio },
}
