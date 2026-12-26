import { Bed, Bell, Box, Calendar, CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, ClipboardList, Columns3, FileText, FlaskConical, Heart, LineChart, ListChecks, Phone, ShoppingCart, Square, Star, Store, Table2, TriangleAlert, Users, Wallet, LayoutGrid, ShieldCheck } from 'lucide-react'
import { Appear, Avatar, Btn, Chip, Dots, Field, Typed, u } from '../engine'

/* ---------- shared bits ---------- */

/** Drop-down as it looks on the form. */
const Select = ({ label, focus, value, placeholder }) => (
  <Field label={label} focus={focus}>
    <span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: u(6) }}>
      {value ? <span>{value}</span> : <span style={{ color: '#8A909C' }}>{placeholder}</span>}
      <ChevronDown style={{ width: u(13), height: u(13), flex: 'none' }} />
    </span>
  </Field>
)

/** Segmented progress bar of a quiz: segment 0 fills when answered, then the next one starts. */
const Progress = ({ count, filled, started }) => (
  <div className="ls-row" style={{ gap: u(7) }}>
    {Array.from({ length: count }, (_, i) => (
      <span key={i} style={{ flex: 1, height: u(5), borderRadius: u(9), background: '#E8E8E8', overflow: 'hidden' }}>
        <span style={{ display: 'block', height: '100%', borderRadius: u(9), background: 'var(--ls-accent)', width: i < filled ? '100%' : i === filled && started ? '35%' : 0, transition: 'width .6s ease' }} />
      </span>
    ))}
  </div>
)

const Option = ({ text, hover, chosen, style }) => (
  <div
    className={chosen ? 'ls-glow' : undefined}
    style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: u(8), flex: 1, minHeight: u(34), padding: `0 ${u(14)}`, borderRadius: u(10), border: `1px solid ${hover || chosen ? 'var(--ls-accent)' : '#E6E4DF'}`, background: chosen ? 'color-mix(in srgb, var(--ls-accent) 10%, #fff)' : hover ? '#F6F5F2' : '#fff', fontSize: u(14), fontWeight: chosen ? 700 : 400, transition: 'background .25s, border-color .25s', ...style }}
  >
    <span>{text}</span>
    <span className={chosen ? 'ls-pop' : undefined} style={{ display: 'grid', placeItems: 'center', flex: 'none', width: u(20), height: u(20), borderRadius: u(99), border: `1px solid ${chosen ? 'var(--ls-accent)' : '#D3D0C9'}`, background: chosen ? 'var(--ls-accent)' : '#fff', color: '#fff' }}>
      {chosen && <Check style={{ width: u(12), height: u(12) }} />}
    </span>
  </div>
)

/** Two fields that stack in the laptop column and sit side by side on the narrow screen, to save height. */
const Pair = ({ children }) => <div style={{ display: 'flex', flexWrap: 'wrap', gap: u(8) }}>{children}</div>
const half = () => ({ flex: `1 1 ${u(125)}`, minWidth: 0 })

/* ---------- Agentix HIMS: doctor workspace ---------- */

const hims = {
  brand: { name: 'Agentix HIMS', letter: 'H' },
  accent: '#0F7C85',
  nav: [
    ['Overview', [[ListChecks, 'Patient journey']]],
    ['Clinical', [[Heart, 'Doctor workspace'], [Table2, 'Nurse vitals'], [Bell, 'Emergency triage'], [FlaskConical, 'Laboratory'], [Box, 'Pharmacy queue']]],
    ['Operations', [[Bed, 'Bed management'], [Calendar, 'OT schedule'], [Heart, 'Blood bank']]],
    ['Finance', [[Wallet, 'Billing & claims']]],
    ['Leadership', [[LayoutGrid, 'Admin command centre'], [Star, 'Health Secretary cockpit']]],
  ],
}

const summaryRows = [
  ['Patient', 'Ramesh K., 58 M · AXH-26-100420'],
  ['Diagnosis', 'NSTEMI'],
  ['Complaint', 'Chest pain 3 h, radiating to left arm', 'wide'],
  ['History', 'Hypertension x 8 y; Type 2 DM x 5 y; Smoker 20 pack-years', 'wide'],
  ['Allergy', 'Penicillin (rash)'],
  ['Vitals', 'BP 95/60 · HR 115 · RR 25 · SpO2 91% · T 39.2 C · NEWS2 12', 'wide'],
  ['Results', 'hs-Troponin I 2.84 ng/mL (high); Creatinine 1.1 mg/dL; HbA1c 7.9%', 'wide'],
]
const differentials = [['NSTEMI', 78], ['Unstable angina', 12], ['Pulmonary embolism', 6], ['Acute pericarditis', 4]]

/* 0 patient opened, 1 alert, 2 differentials, 3 tap summarise, 4 working, 5 summary */
function HimsDoctor({ step }) {
  return (
    <>
      <p className="ls-small ls-muted" style={{ padding: `${u(4)} ${u(9)}`, borderRadius: u(6), border: '1px dashed #9CCBD0', background: '#EAF4F5' }}>Fictional demo data, not medical advice</p>
      <div className="ls-row ls-roomy" style={{ gap: u(6) }}>
        <Btn>Ramesh K. · NSTEMI</Btn>
        <Btn kind="ghost" className="ls-wide">Sunita V. · Type 2 DM, uncontrolled</Btn>
        <Btn kind="ghost">Kabir S. · Bronchiolitis</Btn>
      </div>
      <div className="ls-cols ls-grow">
        <div className="ls-card ls-col" style={{ gap: u(6) }}>
          <p className="ls-h" style={{ marginBottom: 0 }}>Patient summary</p>
          {summaryRows.map(([label, value, only]) => (
            <div key={label} className={only ? 'ls-wide' : undefined} style={{ display: 'flex', gap: u(8) }}>
              <span className="ls-muted" style={{ width: u(66), flex: 'none', fontSize: u(10.5), textTransform: 'uppercase', letterSpacing: '.05em', paddingTop: u(1.5) }}>{label}</span>
              <span style={{ fontSize: u(12) }}>{value}</span>
            </div>
          ))}
        </div>
        <div className="ls-card ls-col" style={{ gap: u(5) }}>
          <p className="ls-h" style={{ marginBottom: 0 }}>AI copilot</p>
          <Appear step={step} at={1}>
            <div style={{ display: 'flex', gap: u(7), padding: u(7), borderRadius: u(8), border: '1px solid #C9423B', background: '#FBECEA' }}>
              <TriangleAlert style={{ width: u(14), height: u(14), flex: 'none', color: '#A52A23' }} />
              <div>
                <p style={{ fontWeight: 700, color: '#A52A23', fontSize: u(11.5) }}>Drug interaction: Clopidogrel + Omeprazole</p>
                <p style={{ fontSize: u(11) }}>Omeprazole inhibits CYP2C19 and can reduce clopidogrel activation. Consider pantoprazole 40 mg.</p>
              </div>
            </div>
          </Appear>
          <p className="ls-wide" style={{ fontWeight: 700, fontSize: u(11.5) }}>Suggested differentials</p>
          {differentials.map(([name, pct], i) => (
            <div key={name} className={i > 0 ? 'ls-wide' : 'ls-roomy'}>
              <div className="ls-row ls-between ls-small"><span>{name}</span><b style={{ visibility: step >= 2 ? 'visible' : 'hidden' }}>{pct}%</b></div>
              <div style={{ height: u(5), borderRadius: u(9), background: '#ECEEF0' }}><div style={{ height: '100%', borderRadius: u(9), background: 'var(--ls-accent)', width: step >= 2 ? `${pct}%` : 0, transition: 'width .8s ease' }} /></div>
            </div>
          ))}
          <div className="ls-row" style={{ flexWrap: 'wrap', gap: u(5) }}>
            <Btn kind={step >= 3 ? 'solid' : 'ghost'} press={step === 3}>Summarise history</Btn>
            <Btn kind="ghost" className="ls-wide">Suggest orders</Btn>
            <Btn kind="ghost" className="ls-wide">Discharge checklist</Btn>
          </div>
          <div style={{ padding: `${u(7)} ${u(9)}`, borderRadius: u(8), border: '1px solid #E9E7E2', minHeight: u(46), fontSize: u(11) }}>
            {step < 4 && <p className="ls-muted">Ask the copilot for a summary, suggested orders or a discharge checklist.</p>}
            {step === 4 && <Dots />}
            {step >= 5 && <p><Typed step={step} at={5} speed={14} text="58 M, chest pain for 3 h. Hypertension 8 y, type 2 DM 5 y, smoker. Allergic to penicillin." /></p>}
          </div>
        </div>
      </div>
    </>
  )
}

/* ---------- Hair clinic: doctor calendar and scan ---------- */

const hair = {
  brand: { name: 'Hair Clinic', letter: 'H' },
  accent: '#1E3A5F',
  nav: [
    ['Customer', [[Heart, '3D scalp scan'], [Calendar, 'Book consult'], [Users, 'My account'], [Store, 'Shop']]],
    ['Doctor', [[CalendarDays, 'Calendar'], [Phone, 'Consult room'], [Users, 'Patients'], [Bell, 'Follow-ups'], [LineChart, 'Revenue']]],
    ['Sales', [[Columns3, 'Sales leads'], [ListChecks, 'Refill care sequence']]],
    ['Admin', [[ShieldCheck, 'Guarantee tracker'], [ShoppingCart, 'Orders']]],
  ],
}

const bookings = {
  7: [['16:30', 'Nisha']], 10: [['16:00', 'Ananya']], 16: [['12:00', 'Nisha']], 17: [['12:00', 'Ishaan']],
  18: [['16:30', 'Vivaan'], ['10:00', 'Karan']], 20: [['10:30', 'Isha'], ['10:00', 'Anika']], 21: [['11:30', 'Riya']],
  22: [['11:00', 'Manav']], 24: [['12:00', 'Vivaan']],
}
/* new bookings that arrive while the doctor watches: day -> [step, time, name] */
const arriving = { 25: [1, '11:00', 'Meera'], 27: [2, '17:00', 'Arjun'] }
const days = [28, 29, 30, 31, ...Array.from({ length: 31 }, (_, i) => i + 1), 1, 2, 3, 4, 5, 6, 7]

/* 0 month, 1 new booking, 2 another, 3 doctor clicks it, 4 consult room offered */
function HairCalendar({ step }) {
  const chip = (time, name, extra = {}) => (
    <span key={time + name} className={extra.className} style={{ display: 'block', flex: 'none', lineHeight: 1.25, padding: `${u(.5)} ${u(3)}`, borderRadius: u(4), background: extra.bg || '#1E3A5F', color: '#fff', fontSize: u(10), fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden' }}>
      {time}<span className="ls-wide"> {name}</span>
    </span>
  )
  return (
    <>
      <p className="ls-muted ls-small ls-wide">Dr. Neel Sharma: new bookings appear here automatically. Click one to open the consult room.</p>
      <div className="ls-row ls-between">
        <Btn kind="ghost"><ChevronLeft style={{ width: u(12), height: u(12) }} /></Btn>
        <strong style={{ fontSize: u(16) }}>January 2027</strong>
        <Btn kind="ghost"><ChevronRight style={{ width: u(12), height: u(12) }} /></Btn>
      </div>
      <div className="ls-grow" style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gridTemplateRows: 'auto repeat(6, minmax(0, 1fr))', gap: 1, background: '#E4E2DD', border: '1px solid #E4E2DD', borderRadius: u(9), overflow: 'hidden' }}>
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
          <span key={d} className="ls-muted" style={{ background: '#F1F0EC', textAlign: 'center', fontSize: u(10.5), fontWeight: 700, textTransform: 'uppercase', padding: `${u(4)} 0` }}>{d}</span>
        ))}
        {days.map((d, i) => {
          const other = i < 4 || i > 34
          const fresh = !other && arriving[d]
          return (
            <div key={i} style={{ background: other ? '#F4F3EF' : '#fff', padding: u(2), display: 'flex', flexDirection: 'column', gap: u(1.5), minHeight: 0, overflow: 'hidden' }}>
              <span style={{ fontSize: u(10.5), lineHeight: 1.2, color: other ? '#B3B6BD' : '#626977' }}>{d}</span>
              {!other && bookings[d]?.map(([t, n]) => chip(t, n))}
              {fresh && step >= fresh[0] && chip(fresh[1], fresh[2], { bg: '#B4530F', className: `ls-pop${d === 27 && step >= 3 ? ' ls-glow' : ''}` })}
            </div>
          )
        })}
      </div>
      <div className="ls-card ls-row ls-between" style={{ padding: `${u(7)} ${u(11)}`, minHeight: u(46), flex: 'none' }}>
        {step < 1 && <span className="ls-muted ls-small">Dr. Neel Sharma’s calendar. New bookings appear here.</span>}
        {step >= 1 && step < 3 && <><span key={step} className="ls-appear ls-small"><b>New booking:</b> {step === 1 ? 'Meera, Mon 25 Jan, 11:00' : 'Arjun, Wed 27 Jan, 17:00'}</span><Chip kind="hot">Video consult</Chip></>}
        {step >= 3 && <><span className="ls-appear ls-small"><b>Arjun</b> · Wed 27 Jan, 17:00 · video consult</span><Btn press={step === 3}><Phone style={{ width: u(12), height: u(12) }} />Open consult room</Btn></>}
      </div>
    </>
  )
}

const areas = ['Overall slight shedding', 'Temples / receding hairline', 'Crown / vertex', 'Both hairline and crown']

/* 0 question, 1 pointer on first, 2 on second, 3 on third, 4 chosen, 5 progress moves on */
function HairScan({ step }) {
  const hover = step >= 1 && step <= 3 ? step - 1 : -1
  return (
    <div className="ls-card ls-col ls-grow" style={{ gap: u(10), padding: u(18) }}>
      <Progress count={4} filled={step >= 4 ? 1 : 0} started={step >= 5} />
      <p style={{ fontWeight: 700, fontSize: u(13) }}>Free hair assessment, question 1 of 4</p>
      <p style={{ fontWeight: 700, fontSize: u(19), lineHeight: 1.25 }}>Where do you notice the loss most?</p>
      {areas.map((a, i) => <Option key={a} text={a} hover={hover === i} chosen={step >= 4 && i === 2} />)}
    </div>
  )
}

/* ---------- Skincare: quiz ---------- */

const concerns = ['Acne and breakouts', 'Pigmentation and dark spots', 'Dark circles', 'Dryness', 'Fine lines and ageing', 'Dullness']

/* 0 question, 1-3 pointer moves down, 4 back up, 5 chosen, 6 progress moves on */
function SkinQuiz({ step }) {
  const hover = [-1, 0, 2, 3, 1, -1, -1][step]
  return (
    <div className="ls-col ls-grow" style={{ padding: u(18), background: '#FBFAF8' }}>
      <div className="ls-card ls-col ls-grow" style={{ gap: u(8), padding: u(18) }}>
        <Progress count={5} filled={step >= 5 ? 1 : 0} started={step >= 6} />
        <p className="ls-muted">Question 1 of 5</p>
        <p style={{ fontWeight: 700, fontSize: u(20), lineHeight: 1.25 }}>What is your main skin concern?</p>
        {concerns.map((c, i) => <Option key={c} text={c} hover={hover === i} chosen={step >= 5 && i === 1} />)}
      </div>
    </div>
  )
}

/* ---------- Hospital website ---------- */

const hospital = {
  brand: { name: 'Hospital Website', letter: 'H' },
  accent: '#B5121E',
  nav: [
    ['Public site', [[Users, 'Find a doctor'], [Calendar, 'Book appointment']]],
    ['Admin', [[Table2, 'Leads'], [FileText, 'Content (CMS)']]],
  ],
}

/* 0 empty, 1 name, 2 mobile, 3 date, 4 concern, 5 send, 6 lead stored */
function Appointment({ step }) {
  return (
    <div className="ls-cols ls-grow">
      <div className="ls-card ls-col" style={{ flex: 1.25, gap: u(8), padding: u(14) }}>
        <Pair>
          <div style={half()}><Field label="Your name" focus={step === 1}><Typed step={step} at={1} text="Asha Verma" speed={70} /></Field></div>
          <div style={half()}><Field label="Mobile number" focus={step === 2}><Typed step={step} at={2} text="90000 12345" speed={70} /></Field></div>
        </Pair>
        <div className="ls-row" style={{ alignItems: 'stretch' }}>
          <div className="ls-grow"><Select label="Doctor" value="Dr. Dev Arora" /></div>
          <div className="ls-grow"><Select label="Preferred date" focus={step === 3} value={step >= 3 ? '13-01-2027' : ''} placeholder="dd-mm-yyyy" /></div>
        </div>
        <Field label="What is the concern?" focus={step === 4}><Typed step={step} at={4} text="Follow-up for blood pressure" speed={35} /><span className="ls-wide" style={{ display: 'block', height: u(96) }} /></Field>
        <div><Btn press={step === 5}>Request appointment</Btn></div>
      </div>
      <div className="ls-card ls-col" style={{ background: '#fff' }}>
        <p className="ls-h ls-wide" style={{ marginBottom: 0 }}>Admin: Leads</p>
        {step < 6 && <p className="ls-muted ls-small ls-wide" style={{ margin: 'auto', textAlign: 'center' }}>The enquiry appears here when the form is sent</p>}
        {step < 6 && <p className="ls-muted ls-small ls-narrow">Waiting for the form</p>}
        <Appear step={step} at={6} collapse>
          <div className="ls-col ls-pop" style={{ padding: u(10), borderRadius: u(9), border: '1px solid #F1CFD1', background: '#FDF4F4' }}>
            <div className="ls-row ls-between"><b>Asha Verma<span className="ls-narrow"> · Admin leads</span></b><Chip kind="ok">New</Chip></div>
            <p className="ls-small">Dr. Dev Arora · 13 Jan</p>
            <p className="ls-small ls-muted ls-wide">Follow-up for blood pressure</p>
            <div className="ls-row ls-between ls-small"><span className="ls-muted">Campaign source (UTM)</span><Chip kind="accent">google-ads</Chip></div>
          </div>
        </Appear>
      </div>
    </div>
  )
}

const specialities = ['All', 'Cardiology', 'Orthopaedics', 'Gynaecology', 'Paediatrics', 'Neurology', 'General Medicine']
const doctors = [
  ['Dev Arora', 'Cardiology', 'MD, DM Cardiology · 16 yrs', 'Mon to Sat, 11 AM - 2 PM'],
  ['Rohan Reddy', 'Orthopaedics', 'MS Ortho, DNB · 23 yrs', 'Mon, Tue, Thu, 4 - 7 PM'],
  ['Simran Arora', 'Gynaecology', 'MD Obs and Gynae · 12 yrs', 'Wed, Fri, Sat, 9 AM - 12 PM'],
  ['Anika Malhotra', 'Paediatrics', 'MD Paediatrics · 12 yrs', 'Mon, Tue, Thu, 11 AM - 2 PM', true],
  ['Tanya Mehta', 'Neurology', 'MD, DM Neurology · 28 yrs', 'Mon to Sat, 11 AM - 2 PM'],
  ['Manav Chauhan', 'General Medicine', 'MD Internal Medicine · 23 yrs', 'Wed, Fri, Sat, 9 AM - 12 PM'],
]
const secondCardio = ['Ira Bansal', 'Cardiology', 'MD, DM Cardiology · 9 yrs', 'Tue, Thu, Sat, 4 - 7 PM']

/* 0 all, 1 tap Cardiology, 2 filtered, 3 tap book, 4 tap All, 5 all again */
function Doctors({ step }) {
  const filtered = step >= 2 && step <= 4
  const list = filtered ? [doctors[0], secondCardio] : doctors
  const on = filtered ? 'Cardiology' : 'All'
  return (
    <>
      <div className="ls-row" style={{ flexWrap: 'wrap', gap: u(5) }}>
        {specialities.map((s, i) => (
          <Btn key={s} kind={s === on ? 'solid' : 'ghost'} press={(step === 1 && s === 'Cardiology') || (step === 4 && s === 'All')} className={i === 3 || i === 4 || i === 6 ? 'ls-wide' : i === 5 ? 'ls-roomy' : undefined}>{s}</Btn>
        ))}
      </div>
      <p className="ls-muted ls-small">{list.length === 2 ? 2 : 12} of 12 doctors</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignContent: 'flex-start', gap: u(9) }} className="ls-grow">
        {list.map(([name, spec, degree, opd, inPerson], i) => (
          <div key={name} className={`ls-card ls-appear${i > 3 ? ' ls-wide' : ''}`} style={{ flex: `1 0 calc((100% - ${u(18)}) / 3)`, maxWidth: '100%', minWidth: u(140), display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: u(2), padding: u(9) }}>
            <Avatar name={name} color="#B5121E" size={28} />
            <b style={{ fontSize: u(13) }}>Dr. {name}</b>
            <Chip kind="accent">{spec}</Chip>
            <p className="ls-muted ls-wide" style={{ fontSize: u(10.5) }}>{degree}</p>
            <p className="ls-muted" style={{ fontSize: u(10.5) }}>OPD: {opd}</p>
            <p className="ls-muted ls-wide" style={{ fontSize: u(10.5) }}>{inPerson ? 'In-person only' : 'Video consultation available'}</p>
            <Btn press={step === 3 && i === 0}>Book appointment</Btn>
          </div>
        ))}
      </div>
    </>
  )
}

/* ---------- Premium gym ---------- */

const gym = {
  brand: { name: 'Premium Gym', letter: 'PG' },
  accent: '#D62828',
  nav: [['Public site', [[Square, 'Website tour'], [Wallet, 'Membership plans'], [ClipboardList, 'Free trial']]]],
}

const programs = [
  ['Barbell Strength', 'Barbell strength workout for all-round toning.', '60 min · All levels'],
  ['Combat Cardio', 'Martial-arts inspired cardio, punches and kicks.', '55 min · Intermediate'],
  ['Indoor Cycling', 'Indoor cycling, rhythm-led hills and sprints.', '45 min · All levels'],
  ['HIIT 30', 'High-intensity interval training in 30 minutes.', '30 min · Advanced'],
  ['Dance Cardio', 'Dance cardio that feels like a party.', '45 min · Beginner'],
  ['Stretch and Balance', 'Yoga, tai chi and pilates for flexibility.', '60 min · All levels'],
]

/* 0 headline, 1 buttons, 2 programs arrive, 3-5 pointer over programs, 6 tap free trial, 7 rest */
function GymTour({ step }) {
  const hover = { 3: 0, 4: 1, 5: 3 }[step]
  return (
    <div className="ls-col ls-grow" style={{ background: '#101012', color: '#fff', gap: 0 }}>
      <div style={{ position: 'relative', overflow: 'hidden', padding: `${u(26)} ${u(22)} ${u(22)}`, background: 'linear-gradient(115deg, #101012 25%, #4A1718 70%, #84201F)' }}>
        <div className="ls-appear">
          <p style={{ fontWeight: 800, fontSize: u(36), lineHeight: 1.08, letterSpacing: '-.02em' }}>Stronger starts here.</p>
          <p style={{ marginTop: u(9), maxWidth: u(330), fontSize: u(13), color: '#E6E2E2' }}>Group programs, certified trainers and a floor built for training. Walk in for a free trial.</p>
        </div>
        <Appear step={step} at={1}>
          <div className="ls-row" style={{ marginTop: u(14) }}>
            <span className={step === 6 ? 'ls-btn is-solid is-press' : 'ls-btn is-solid'} style={{ padding: `${u(9)} ${u(18)}` }}>Book a free trial</span>
            <span className="ls-btn" style={{ padding: `${u(9)} ${u(18)}`, borderColor: '#fff' }}>See membership plans</span>
          </div>
        </Appear>
      </div>
      <div className="ls-col ls-grow" style={{ padding: `${u(14)} ${u(22)} ${u(18)}`, gap: u(10) }}>
        <p style={{ fontWeight: 700, fontSize: u(17) }}>Group programs</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: u(9), alignContent: 'stretch' }} className="ls-grow">
          {programs.map(([name, desc, meta], i) => (
            <div key={name} className={i > 3 ? 'ls-roomy' : undefined} style={{ flex: `1 1 calc((100% - ${u(18)}) / 3)`, minWidth: u(130), opacity: step >= 2 ? 1 : 0, transform: step >= 2 ? (hover === i ? `translateY(${u(-4)})` : 'none') : `translateY(${u(10)})`, transition: `opacity .4s ease ${step === 2 ? i * 0.09 : 0}s, transform .35s ease ${step === 2 ? i * 0.09 : 0}s, border-color .3s`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: u(5), padding: u(11), borderRadius: u(10), border: `1px solid ${hover === i ? '#D62828' : '#2D2D31'}`, background: '#1C1C1F' }}>
              <div>
                <p style={{ fontWeight: 700, fontSize: u(13) }}>{name}</p>
                <p className="ls-wide" style={{ marginTop: u(4), fontSize: u(11), color: '#BDBDC2' }}>{desc}</p>
              </div>
              <p style={{ fontSize: u(10.5), fontWeight: 700, color: '#F4706D' }}>{meta}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* 0 empty, 1 name, 2 mobile, 3 goal, 4 time, 5 send, 6 stored, 7 emailed */
function GymTrial({ step }) {
  return (
    <div className="ls-cols ls-grow">
      <div className="ls-card ls-col" style={{ flex: 1.2, gap: u(14), padding: u(14) }}>
        <Pair>
          <div style={half()}><Field label="Your name" focus={step === 1}><Typed step={step} at={1} text="Kiran Das" speed={70} /></Field></div>
          <div style={half()}><Field label="Mobile number" focus={step === 2}><Typed step={step} at={2} text="90000 54321" speed={70} /></Field></div>
        </Pair>
        <Select label="Main goal" focus={step === 3} value={step >= 3 ? 'Strength' : 'Weight loss'} />
        <Select label="Preferred time" focus={step === 4} value={step >= 4 ? 'Evening (5-9 PM)' : 'Morning (6-10 AM)'} />
        <div><Btn press={step === 5}>Book free trial</Btn></div>
      </div>
      <div className="ls-card ls-col">
        <p className="ls-h ls-wide" style={{ marginBottom: 0 }}>Sales desk</p>
        {step < 6 && <p className="ls-muted ls-small ls-wide" style={{ margin: 'auto', textAlign: 'center' }}>The enquiry reaches the desk when the form is sent</p>}
        {step < 6 && <p className="ls-muted ls-small ls-narrow">Waiting for the form</p>}
        <Appear step={step} at={6} collapse>
          <div className="ls-col ls-pop" style={{ padding: u(10), borderRadius: u(9), border: '1px solid #F1CFCF', background: '#FDF4F4' }}>
            <div className="ls-row ls-between"><b>Kiran Das<span className="ls-narrow"> · Sales desk</span></b><Chip kind="ok">Saved</Chip></div>
            <p className="ls-small">Free trial · Strength · Evening (5-9 PM)</p>
          </div>
        </Appear>
        <Appear step={step} at={7} collapse>
          <div className="ls-row ls-between ls-small" style={{ padding: `${u(7)} ${u(10)}`, borderRadius: u(9), border: '1px solid #E9E7E2' }}><span>Email alert to the sales desk</span><Chip kind="info">Sent</Chip></div>
        </Appear>
      </div>
    </div>
  )
}

export default {
  'agentix-hims-doctor': { ...hims, title: 'Doctor workspace', active: 'Doctor workspace', steps: 6, ms: 1200, hold: 4200, Body: HimsDoctor },
  'hair-clinic-platform-doctor-calendar': { ...hair, title: 'Calendar', active: 'Calendar', steps: 5, ms: 1500, Body: HairCalendar },
  'hair-clinic-platform-scan': { ...hair, title: '3D scalp scan', active: '3D scalp scan', steps: 6, ms: 850, Body: HairScan },
  'hospital-website-appointment': { ...hospital, title: 'Book appointment', active: 'Book appointment', steps: 7, ms: 1200, Body: Appointment },
  'hospital-website-doctors': { ...hospital, title: 'Find a doctor', active: 'Find a doctor', steps: 6, ms: 1200, Body: Doctors },
  'skincare-platform-quiz': { kind: 'page', accent: '#C2410C', title: 'Skin quiz', steps: 7, ms: 800, Body: SkinQuiz },
  'premium-gym-website-tour': { kind: 'page', accent: '#D62828', title: 'Gym website home page', steps: 8, ms: 900, Body: GymTour },
  'premium-gym-website-trial': { ...gym, title: 'Free trial', active: 'Free trial', steps: 8, ms: 1100, Body: GymTrial },
}
