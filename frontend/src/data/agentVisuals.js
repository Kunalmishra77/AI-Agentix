// The picture side of the agent pages (/technology/:slug) and of the agent list on /technology.
// Words that search and FAQ schema depend on are in agents.js and technology.js.
//   layout: 'top' (TopHero, picture across the page) or 'split' (PageHero); hero, scene: see components/seo-pages/Scene.jsx
//   pick: when the hero is a flow, which of its cards stands for this agent on /technology
//   people: flow steps (technology.js, by index) that reach a person, with the label shown
//   decides: what stays with your team, from the FAQ and quick answer of the same page
// Everything in scenes is sample data. Names are made up.

const chip = (kind, text) => ({ chip: kind, text })
const who = (text, sub) => ({ text, sub, avatar: true })

export const AGENT_VISUALS = {
  'sales-agent': {
    layout: 'top', pick: 0,
    hero: { k: 'flow', phoneCount: 2, label: 'The sales agent answers a WhatsApp enquiry, saves a warm lead with the answers and books a showroom visit', items: [
      { k: 'chat', customer: 'Harsh Gupta', status: 'New enquiry from an ad', messages: [
        { from: 'customer', text: 'Modular kitchen ka price?', time: '8:05' },
        { from: 'agent', text: 'Namaste Harsh ji! Kitchen ka size kya hai, aur kab tak chahiye?', time: '8:05' },
        { from: 'customer', text: '10 by 8 feet, February mein', time: '8:07' },
        { from: 'agent', text: 'Showroom visit Saturday 4 baje rakh dein?', time: '8:07' },
      ] },
      { k: 'lead', active: true, name: 'Harsh Gupta', heat: 'warm', need: 'Modular kitchen', fields: [{ label: 'Size', value: '10 x 8 ft' }, { label: 'Needed by', value: 'February' }], next: 'Showroom, Sat 4 pm' },
      { k: 'calendar', title: 'Showroom visits', slots: [{ time: '3:00', by: 'Isha M.' }, { time: '3:30' }, { time: '4:00', by: 'Harsh G.', booked: true }, { time: '4:30' }, { time: '5:00', by: 'Dev S.' }, { time: '5:30' }] },
    ] },
    people: { 4: 'Your team takes over' },
    scene: { k: 'record', title: 'Follow-ups', sub: 'Approved templates only', highlight: 1,
      columns: [{ key: 'l', label: 'Lead', width: '1.6fr' }, { key: 'n', label: 'Reminder', width: '1fr', wide: true }, { key: 's', label: 'Status', width: '9em', align: 'right' }],
      rows: [
        { l: who('Harsh Gupta', 'Modular kitchen'), n: 'Day before visit', s: chip('info', 'Scheduled') },
        { l: who('Kavya Menon', 'Wardrobe'), n: '1 of 2', s: chip('hot', 'Replied') },
        { l: who('Imran Khan', 'Office fit-out'), n: '2 of 2', s: chip('muted', 'Finished') },
        { l: who('Anika Das', 'TV unit'), n: 'None', s: chip('muted', 'Opted out') },
      ], label: 'Follow-up list: reminders stop when a customer replies or opts out, sample data' },
    decides: { line: 'Discounts, special terms and closing stay with your salesperson.', text: 'The agent can share prices you approve in advance. Beyond that it passes the customer on, and a salesperson can take over the chat at any time.' },
  },

  'support-agent': {
    layout: 'split', pick: 0,
    hero: { k: 'chat', max: 580, customer: 'Simran Kaur', messages: [
      { from: 'customer', text: 'Mixer ki warranty kitni hai?', time: '3:20' },
      { from: 'agent', text: 'Motor par 2 saal aur jar par 6 mahine. Invoice number share karenge?', time: '3:20' },
      { from: 'customer', text: 'KM-1184. Jar toot gaya hai, refund chahiye.', time: '3:22' },
      { from: 'agent', text: 'Sorry Simran ji. Refund hamari team dekhti hai, abhi connect karti hoon.', time: '3:22' },
    ], handover: { to: 'Aman Verma', note: 'Refund request, invoice KM-1184, full chat attached' }, label: 'The support agent answers a warranty question from approved content, then hands a refund request to a person. Sample data' },
    people: { 4: 'Your team takes over' },
    scene: { k: 'record', title: 'Questions without an answer', sub: 'This week', highlight: 0,
      columns: [{ key: 'q', label: 'Customer asked', width: '2fr' }, { key: 'n', label: 'Times', width: '4em' }, { key: 's', label: 'Status', width: '9em', align: 'right' }],
      rows: [
        { q: 'Do you deliver to Rohtak?', n: '9', s: chip('hot', 'Add an answer') },
        { q: 'Can I change the jar colour?', n: '4', s: chip('hot', 'Add an answer') },
        { q: 'Is there a service centre in Noida?', n: '3', s: chip('ok', 'Added') },
        { q: 'How do I clean the filter?', n: '2', s: chip('ok', 'Added') },
      ], label: 'List of customer questions that had no approved answer, with how often each was asked, sample data' },
    decides: { line: 'Complaints, refunds and unclear questions go to a person.', text: 'This is a rule, not a guess. Your support person sees what was asked, what was answered and why the case was passed on.' },
  },

  'analytics-agent': {
    layout: 'split', pick: 0,
    hero: { k: 'dashboard', max: 620, title: 'Daily summary', sub: 'Saturday, 9 January, 9:00 pm', icon: 'chart',
      figures: [{ value: '₹86k', label: 'Sales today' }, { value: '31', label: 'Orders' }, { value: '₹4.2k', label: 'Ad spend' }, { value: '2', label: 'Alerts' }],
      chart: { title: 'Orders, last 7 days', data: [['Sun', 44], ['Mon', 38], ['Tue', 41], ['Wed', 39], ['Thu', 42], ['Fri', 40], ['Sat', 31]] },
      note: 'Orders are below your limit of 35', label: 'Daily summary with sales, orders, ad spend and a bar chart in which today is below the limit, sample data' },
    people: {},
    scene: { k: 'record', title: 'Your limits', sub: 'Checked every evening', highlight: 0,
      columns: [{ key: 'm', label: 'Number', width: '1.5fr' }, { key: 'l', label: 'Your limit', width: '1.2fr' }, { key: 't', label: 'Today', width: '1fr', wide: true }, { key: 's', label: 'Status', width: '6.5em', align: 'right' }],
      rows: [
        { m: 'Orders in a day', l: 'Below 35', t: '31', s: chip('hot', 'Alert') },
        { m: 'Ad spend', l: 'Above ₹4,000', t: '₹4,210', s: chip('hot', 'Alert') },
        { m: 'New enquiries', l: 'Below 20', t: '27', s: chip('ok', 'Normal') },
        { m: 'Stock, cotton kurta', l: 'Below 50', t: '118', s: chip('ok', 'Normal') },
      ], label: 'Table of limits set by the owner, compared with today’s numbers, sample data' },
    decides: { line: 'It shows you what changed. You find out why.', text: 'The reason often lies outside the data, such as a holiday or a staff problem. Your team looks into it and decides what to do.' },
  },

  'content-agent': {
    layout: 'top', pick: 1,
    hero: { k: 'flow', phoneCount: 2, widths: [1, 1.25, 1], label: 'A brief becomes a draft post, and the draft waits for a person to approve it', items: [
      { k: 'record', title: 'Brief', sub: 'Winter skin care', icon: 'document', highlight: -1,
        columns: [{ key: 'a', label: 'Field', width: '5.4em' }, { key: 'b', label: 'What you wrote', width: '1fr' }],
        rows: [{ a: 'Reader', b: 'First-time patients' }, { a: 'Goal', b: 'Book a consultation' }, { a: 'Use', b: 'Clinic timings, doctor’s tips' }, { a: 'Avoid', b: 'Any promise of results' }] },
      { k: 'instagram', active: true, handle: 'your.clinic', post: '3 winter habits for dry skin', caption: 'Lukewarm water, cream within 3 minutes, more water. Comment SKIN for timings.', commenter: 'simran.k', comment: 'SKIN',
        messages: [{ from: 'agent', text: 'Hi Simran! We are open 10 to 7. Which day suits you?' }, { from: 'customer', text: 'Monday' }] },
      { k: 'record', title: 'Approvals', sub: 'Waiting for Dr Rao', highlight: 0,
        columns: [{ key: 'a', label: 'Draft', width: '1.3fr' }, { key: 's', label: 'Status', width: '7.6em', align: 'right' }],
        rows: [{ a: 'Winter habits, post', s: chip('hot', 'To approve') }, { a: 'Sunscreen, article', s: chip('warn', 'Edit asked') }, { a: 'Clinic timings, story', s: chip('ok', 'Approved') }] },
    ] },
    people: { 0: 'Done by your team', 3: 'Done by your team' },
    scene: { k: 'document', title: 'Draft with notes', sub: 'Article, 640 words', issuer: 'How to choose a sunscreen', issuerField: null, kind: 'Draft 2', status: 'Ready to check', note: 'Your editor checks every marked line',
      lines: [{ label: 'SPF 30 or above', value: 'Source: Dr Rao', field: 'Fact to check' }, { label: 'Price of kit', value: '₹899', field: 'Price to check' }, { label: 'Tone', value: 'Brand notes' }, { label: 'Hindi version', value: 'Fluent editor', field: 'Needs' }],
      label: 'A draft article with a fact, a price and a Hindi version marked for the editor, sample data' },
    decides: { line: 'Nothing is published until the person you name approves it.', text: 'AI can state a wrong fact, an old price or a claim you cannot prove. So a person checks facts, prices and claims in every draft.' },
  },

  'voice-agent': {
    layout: 'top', pick: 0,
    hero: { k: 'flow', phoneCount: 2, widths: [1.15, 1], label: 'The voice agent takes a call in Hindi, checks the calendar and saves the call as a lead with a summary', items: [
      { k: 'call', sub: 'Incoming, clinic front desk', time: '0:46', lines: [
        { who: 'ai', text: 'Namaste, main clinic ki AI assistant hoon. Kaise madad karun?' },
        { who: 'Neha', text: 'Dr Mehta se milna hai, Monday ko.' },
        { who: 'ai', text: 'Monday 5:30 baje free hai. Book kar doon?' },
        { who: 'Neha', text: 'Haan, theek hai.' },
      ], result: 'Appointment booked, Mon 5:30 pm' },
      { k: 'lead', active: true, title: 'Call saved in the CRM', name: 'Neha Verma', heat: 'warm', need: 'Visit with Dr Mehta', source: 'call', fields: [{ label: 'Language', value: 'Hindi' }], next: 'Mon 5:30 pm', note: 'Transcript and summary attached' },
    ] },
    people: {},
    scene: { k: 'record', title: 'When to transfer', sub: 'Rules you set', highlight: 0, icon: 'call',
      columns: [{ key: 'r', label: 'The caller', width: '1.6fr' }, { key: 'a', label: 'The agent', width: '10.4em', align: 'right' }],
      rows: [
        { r: 'Asks for a person', a: chip('hot', 'Transfers the call') },
        { r: 'Has a complaint', a: chip('hot', 'Transfers the call') },
        { r: 'Calls when nobody can answer', a: chip('info', 'Takes a message') },
        { r: 'Asks timings or address', a: chip('ok', 'Answers') },
      ], label: 'Transfer rules: a request for a person or a complaint is transferred, sample data' },
    decides: { line: 'You set the reasons for a transfer, and your team takes those calls.', text: 'For example, a complaint or a request for a person. If nobody picks up, the agent takes a message for a call-back.' },
  },

  'hr-agent': {
    layout: 'split', pick: 0,
    hero: { k: 'record', max: 640, title: 'Store manager, Dwarka', sub: 'Matched with HR’s criteria', highlight: 0,
      columns: [{ key: 'c', label: 'Candidate', width: '1.6fr' }, { key: 'm', label: 'Criteria met', width: '1fr' }, { key: 'g', label: 'Not met', width: '1.1fr', wide: true }, { key: 's', label: 'HR', width: '7em', align: 'right' }],
      rows: [
        { c: who('Isha Malhotra', '6 years, retail'), m: '4 of 4', g: 'None', s: chip('hot', 'Interview') },
        { c: who('Kabir Ali', '4 years, retail'), m: '3 of 4', g: 'Notice period', s: chip('hot', 'Interview') },
        { c: who('Dev Saxena', '7 years, food'), m: '3 of 4', g: 'Billing software', s: chip('warn', 'To review') },
        { c: who('Anika Das', '1 year, sales'), m: '1 of 4', g: 'Experience', s: chip('warn', 'To review') },
      ], note: 'Every match shows its reasons', label: 'Candidates compared with written job criteria, with the reason shown and the decision left to HR, sample data' },
    people: { 0: 'Done by your team', 3: 'Done by your team' },
    scene: { k: 'calendar', title: 'Interviews', sub: 'Monday, 11 January', chip: 'Slots shared', days: [['Mon', 11], ['Tue', 12], ['Wed', 13], ['Thu', 14], ['Fri', 15], ['Sat', 16]], day: 0,
      slots: [{ time: '11:00', by: 'Isha M.', booked: true }, { time: '11:30' }, { time: '12:00', by: 'Kabir A.' }, { time: '2:00' }, { time: '2:30' }, { time: '3:00' }], note: 'Both sides get a reminder', label: 'Interview calendar where selected candidates choose from open slots, sample data' },
    decides: { line: 'HR decides who is interviewed, selected or rejected.', text: 'Resumes can be misread and criteria can be too narrow, so a person should review rejections. The agent sorts applications and shows its reasons.' },
  },

  'finance-agent': {
    layout: 'top', pick: 0,
    hero: { k: 'flow', phoneCount: 1, widths: [1.45, 1], label: 'A photo of a purchase bill is read into fields, compared with the purchase order and prepared for the accountant', items: [
      { k: 'document' },
      { k: 'record', active: true, title: 'Checks before approval', sub: 'SE/2041', highlight: 1,
        columns: [{ key: 'c', label: 'Check', width: '1.5fr' }, { key: 's', label: 'Result', width: '8.6em', align: 'right' }],
        rows: [{ c: 'Items, tax and total agree', s: chip('ok', 'Yes') }, { c: 'Rate against the order', s: chip('hot', '₹20 a kg more') }, { c: 'Quantity against the order', s: chip('ok', 'Same') }, { c: 'Entered before', s: chip('ok', 'No') }] },
    ] },
    people: { 3: 'Done by your team' },
    scene: { k: 'invoice', customer: 'Mehta Dental Clinic', label: 'A GST invoice with the due date and a payment reminder sent on WhatsApp, sample data' },
    decides: { line: 'Your accountant confirms each entry, approves payments and files GST returns.', text: 'The agent prepares and checks. It should only prepare a payment list: a person with authority approves it and releases the money through the bank.' },
  },

  'document-agent': {
    layout: 'split', pick: 0,
    hero: { k: 'document', max: 640, title: 'Vendor contract', sub: 'PDF, 14 pages', issuer: 'Service agreement', issuerField: null, kind: 'Page 1 of 14', status: 'Ready to review', note: 'Each point links to its page',
      lines: [
        { label: 'Term', value: '24 months', field: 'Term', read: '24 months, p. 2' },
        { label: 'Payment', value: '45 days', field: 'Payment', read: '45 days, p. 5' },
        { label: 'Scope of work', value: 'Annexure A' },
        { label: 'Renewal', value: 'Automatic', field: 'Renewal', read: 'Automatic, p. 9' },
        { label: 'Notice', value: '90 days', field: 'Notice', read: '90 days, p. 9' },
      ], label: 'A vendor contract with term, payment, renewal and notice period pulled out, each with its page number, sample data' },
    people: { 4: 'Done by your team' },
    scene: { k: 'record', title: 'Your checklist', sub: 'Vendor contracts', highlight: 0,
      columns: [{ key: 'c', label: 'Point', width: '1.6fr' }, { key: 'p', label: 'Page', width: '4em', wide: true }, { key: 's', label: 'Result', width: '9em', align: 'right' }],
      rows: [
        { c: 'Notice of 30 days or less', p: '9', s: chip('hot', '90 days found') },
        { c: 'Liability limit', p: '-', s: chip('hot', 'Clause missing') },
        { c: 'Payment within 45 days', p: '5', s: chip('ok', 'As agreed') },
        { c: 'Delhi jurisdiction', p: '12', s: chip('ok', 'As agreed') },
      ], label: 'Review checklist: one term differs, one clause is missing, two are as agreed, sample data' },
    decides: { line: 'It does not give legal advice. A qualified person makes the decision.', text: 'Use it as a first pass, not as the only check. For high-value or unusual contracts, a person should read the complete document.' },
  },
}
