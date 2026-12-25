import { FlowScene, ChatScene, LeadCard, CalendarScene, CallScene, InstagramScene, RecordScene } from '../scenes'

/**
 * Drawn scenes that retell a project's own steps (see howItWorks in data/caseStudies.js) with sample data.
 * Only projects whose real steps match a scene are listed.
 */
export const WORK_SCENES = {
  'gym-crm': {
    widths: [1.25, 1],
    label: 'Sample data: the gym CRM lists members whose plan is ending, and a WhatsApp reminder goes to the member',
    items: () => [
      <RecordScene key="a" title="Fees due" sub="Members" highlight={0}
        columns={[{ key: 'm', label: 'Member' }, { key: 'p', label: 'Plan', wide: true }, { key: 's', label: 'Fee', width: '8.5em', align: 'right' }]}
        rows={[
          { m: { text: 'Karan Joshi', sub: 'Ends 9 January', avatar: true }, p: '6 months', s: { chip: 'hot', text: 'Reminder sent' } },
          { m: { text: 'Isha Sethi', sub: 'Ends 12 January', avatar: true }, p: '3 months', s: { chip: 'warn', text: 'Due soon' } },
          { m: { text: 'Neel Kapoor', sub: 'Ends 30 March', avatar: true }, p: '12 months', s: { chip: 'ok', text: 'Paid' } },
        ]} />,
      <ChatScene key="b" customer="Karan Joshi" status="Automatic fee reminder" messages={[
        { from: 'agent', text: 'Namaste Karan ji, aapka gym plan 9 January ko khatam ho raha hai.', time: '10:00' },
        { from: 'customer', text: 'Theek hai, kal aakar renew karta hoon', time: '10:24' },
      ]} />,
    ],
  },
  'gym-whatsapp-crm': {
    label: 'Sample data: the bot Riya asks a gym lead about their goal, books a free trial, and the dashboard scores the lead',
    items: () => [
      <ChatScene key="a" customer="Nisha Khanna" status="Riya is replying" messages={[
        { from: 'customer', text: 'Membership ka kya price hai?', time: '6:10' },
        { from: 'agent', text: 'Hi, I am Riya. What is your goal: weight loss, strength or general fitness?', time: '6:10' },
        { from: 'customer', text: 'Weight loss', time: '6:11' },
        { from: 'agent', text: 'Would you like a free trial tomorrow at 7 am?', time: '6:11' },
        { from: 'customer', text: 'Yes', time: '6:12' },
      ]} />,
      <LeadCard key="b" active title="Trial booked" name="Nisha Khanna" need="Weight loss" fields={[{ label: 'Outcome', value: 'Trial booked' }]} next="Call after the trial" note="Follow-up task created" />,
    ],
  },
  'agentix-whatsapp-crm': {
    label: 'Sample data: the AI agent answers on WhatsApp, the lead is saved as hot, and the appointment is booked',
    items: () => [
      <ChatScene key="a" customer="Ritika Sen" messages={[
        { from: 'customer', text: 'Hi, smile consult ke liye slot chahiye', time: '4:20' },
        { from: 'agent', text: 'Sure. Saturday 11:00 am or 1:30 pm is open. Which one suits you?', time: '4:20' },
        { from: 'customer', text: '11 baje', time: '4:21' },
      ]} />,
      <LeadCard key="b" active name="Ritika Sen" need="Smile consult" fields={[{ label: 'Prefers', value: 'Saturday' }]} next="Visit, Sat 11 am" />,
      <CalendarScene key="c" title="Appointments" slots={[{ time: '10:30', by: 'Dev S.' }, { time: '11:00', by: 'Ritika S.', booked: true }, { time: '11:30' }]} />,
    ],
  },
  'socialflow-instagram-automation': {
    widths: [1.35, 1],
    label: 'Sample data: a person comments PRICE on an Instagram post, gets the details by direct message and is saved as a contact',
    items: () => [
      <InstagramScene key="a" />,
      <LeadCard key="b" active title="Contact saved" name="Neha Verma" heat="warm" need="Cotton kurta set" source="instagram" fields={[{ label: 'Comment', value: 'PRICE' }]} next="Share size and pincode" note="Saved with its source" />,
    ],
  },
  'voicecrm-ai-calls': {
    label: 'Sample data: an AI voice agent takes a call, and the CRM saves a summary, a score and a follow-up task',
    items: () => [
      <CallScene key="a" sub="Call from Nisha Bhatia" lines={[
        { who: 'Nisha', text: 'I want to see the sample flat this weekend.' },
        { who: 'ai', text: 'I can offer Saturday 11 am or 4 pm.' },
        { who: 'Nisha', text: 'Saturday 4 pm please.' },
      ]} result="Site visit booked" />,
      <LeadCard key="b" active title="Call summary" name="Nisha Bhatia" need="Sample flat visit" source="call" fields={[{ label: 'Sentiment', value: 'Positive' }]} next="Confirm visit, Sat 4 pm" note="Transcript attached" />,
    ],
  },
}

export function WorkFlow({ slug }) {
  const s = WORK_SCENES[slug]
  return <FlowScene label={s.label} items={s.items()} widths={s.widths} />
}

/** The hero of the hospital OPD prototype, which has no published screen. */
export function OpdQueue() {
  return (
    <RecordScene label="Sample data: an outpatient queue in which each patient shows the desk they have reached" title="Today’s visits" sub="OPD" highlight={1}
      columns={[{ key: 't', label: 'Token', width: '4.5em' }, { key: 'p', label: 'Patient' }, { key: 'l', label: 'Language', wide: true }, { key: 's', label: 'Now at', width: '8em', align: 'right' }]}
      rows={[
        { t: '11', p: { text: 'Simran Kaur', sub: 'Registered by form' }, l: 'English', s: { chip: 'ok', text: 'Pharmacy' } },
        { t: '12', p: { text: 'Dev Saxena', sub: 'Registered by voice' }, l: 'Hindi', s: { chip: 'hot', text: 'Consultation' } },
        { t: '13', p: { text: 'Anika Das', sub: 'Registered by form' }, l: 'English', s: { chip: 'warn', text: 'Vitals' } },
        { t: '14', p: { text: 'Kabir Ali', sub: 'Registered by voice' }, l: 'Hindi', s: { chip: 'muted', text: 'Queue' } },
      ]} />
  )
}
