// Google Ads landing page (/book-a-demo). No client counts, result figures, timelines or
// testimonials unless the owner can show the source. Project facts come from the AGENTiX
// portfolio (data/caseStudies.js). The demo scenes are labelled as sample data on the page.

// Keep CALL_SLOTS and NEEDS in sync with server/src/leads.mjs OPTIONS.callSlot / OPTIONS.need.
export const CALL_SLOTS = ['10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM',
  '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM']
export const NEEDS = ['Lead follow-up & WhatsApp', 'AI voice calling', 'Customer support', 'Finance & invoicing', 'HR & operations', 'Not sure yet']

export const LP_PATH = '/book-a-demo'
export const LP_THANKS = '/book-a-demo/thank-you'

export const meta = {
  title: 'Book a Free AI Automation Call — AGENTiX',
  description:
    'AI agents that answer every enquiry on WhatsApp, call new leads in Hindi & English and automate follow-ups, invoices and reports. Book a free 30-minute call.',
}

export const hero = {
  h1: 'Free demo of WhatsApp CRM and AI agents',
  lead: 'See every enquiry get a reply, a saved lead and a follow-up. Free, 30\u00a0minutes.',
  chat: [
    { from: 'customer', text: 'Can I see it for my clinic?', time: '9:47' },
    { from: 'agent', text: 'Of course. Pick a time and we will show you.', time: '9:47' },
  ],
}

// "Pick your business": one sample flow per kind of business (illustration, not a customer conversation).
// Empty chat / lead / call objects use the scene kit's own sample (a flat enquiry in Noida).
export const flow = {
  heading: 'Every enquiry gets an answer and a next step',
  sub: 'Pick your business and follow one message.',
  outro: 'You approve the answers and the call script. Your team can take over any chat.',
}

export const demos = [
  { id: 'realestate', label: 'Real estate', aria: 'A WhatsApp enquiry for a flat is saved as a lead, then the AI voice agent calls to confirm the site visit', chat: {}, lead: {}, call: {} },
  {
    id: 'clinic', label: 'Clinic', aria: 'A patient asks for a skin doctor on WhatsApp, the request is saved as a lead and the visit appears in the doctor’s calendar',
    chat: {
      customer: 'Sunita Sharma',
      messages: [
        { from: 'customer', text: 'Kal skin doctor milenge?', time: '6:12' },
        { from: 'agent', text: 'Namaste Sunita ji! Kal 11 se 2 baje tak hain. Fee ₹600 hai.', time: '6:12' },
        { from: 'customer', text: '12 baje mil jayega?', time: '6:13' },
        { from: 'agent', text: 'Ho gaya. Kal 12 baje, Dr Mehra. Subah reminder aa jayega.', time: '6:13' },
        { from: 'customer', text: 'Thank you', time: '6:14' },
      ],
    },
    lead: { name: 'Sunita Sharma', need: 'Skin consultation', fields: [{ label: 'Language', value: 'Hindi' }, { label: 'Fee shared', value: '₹600' }], next: 'Visit, Tue 12 pm' },
    calendar: {
      title: 'Dr Mehra', sub: 'Tuesday, 5 January', day: 1,
      slots: [{ time: '11:00', by: 'Neha V.' }, { time: '11:30' }, { time: '12:00', by: 'Sunita S.', booked: true }, { time: '12:30' }, { time: '1:00', by: 'Imran K.' }, { time: '1:30' }],
      note: 'Reminder goes out in the morning',
    },
  },
  {
    id: 'coaching', label: 'Coaching', aria: 'A student asks about fees on WhatsApp, is saved as a lead and the AI voice agent confirms the counselling call',
    chat: {
      customer: 'Sneha Reddy',
      messages: [
        { from: 'customer', text: 'CA weekend batch ki fees?', time: '8:30' },
        { from: 'agent', text: 'Hi Sneha! ₹48,000 a year, EMI available. Book a free call?', time: '8:30' },
        { from: 'customer', text: 'Yes, tomorrow evening', time: '8:31' },
        { from: 'agent', text: 'Done. Our counsellor will call you tomorrow at 6 pm.', time: '8:31' },
        { from: 'customer', text: 'Great', time: '8:32' },
      ],
    },
    lead: { name: 'Sneha Reddy', need: 'CA Foundation', fields: [{ label: 'Batch', value: 'Weekend' }, { label: 'Fee shared', value: '₹48,000' }], next: 'Counselling, 6 pm' },
    call: {
      sub: 'Calling Sneha Reddy', time: '0:31', result: 'Counselling confirmed, 6 pm',
      lines: [
        { who: 'ai', text: 'Hi Sneha, confirming your counselling call today at 6 pm.' },
        { who: 'Sneha', text: 'Yes, I am free then.' },
        { who: 'ai', text: 'Great. The batch brochure is on your WhatsApp.' },
      ],
    },
  },
  {
    id: 'd2c', label: 'Shop', aria: 'A customer asks about an order on WhatsApp, the exchange request is saved and shows in the day’s orders',
    chat: {
      customer: 'Aman Gupta',
      messages: [
        { from: 'customer', text: 'Where is my order?', time: '1:05' },
        { from: 'agent', text: 'Hi Aman, order 48213 is out for delivery. It should reach you by 6 pm.', time: '1:05' },
        { from: 'customer', text: 'Can I exchange it for size L?', time: '1:06' },
        { from: 'agent', text: 'Yes, exchange raised for size L. Pickup is at delivery.', time: '1:06' },
        { from: 'customer', text: 'Perfect', time: '1:07' },
      ],
    },
    lead: { title: 'Request saved', name: 'Aman Gupta', heat: 'warm', need: 'Exchange for size L', fields: [{ label: 'Order', value: '48213' }, { label: 'Status', value: 'Out for delivery' }], next: 'Pickup at delivery' },
    record: {
      title: 'Orders today', sub: 'Updated from WhatsApp', icon: 'list', highlight: 1,
      columns: [{ key: 'o', label: 'Order' }, { key: 's', label: 'Status', width: '8.5em', align: 'right' }],
      rows: [
        { o: { text: 'Neha Verma', sub: '48209' }, s: { chip: 'ok', text: 'Delivered' } },
        { o: { text: 'Aman Gupta', sub: '48213' }, s: { chip: 'hot', text: 'Exchange, L' } },
        { o: { text: 'Kabir Ali', sub: '48217' }, s: { chip: 'info', text: 'Packed' } },
        { o: { text: 'Kavya Menon', sub: '48220' }, s: { chip: 'warn', text: 'COD to confirm' } },
      ],
    },
  },
]

export const call = {
  heading: 'What happens in the 30 minutes',
  steps: [
    { t: 'You tell us how it works today', d: 'How your team handles enquiries, customers and office work.' },
    { t: 'You see it running', d: 'We show automations that fit your business, working on screen.' },
    { t: 'You ask about cost and time', d: 'After the call you get a clear quote and a time estimate.' },
  ],
  founders: 'The founders who lead the work',
}

// Real portfolio projects with their true status, never result figures. Screens show demo data.
export const work = {
  heading: 'Real projects you can ask us to show',
  sub: 'Client names stay private. Screens use demo data.',
  items: [
    { shot: 'agentix-conversations', name: 'AGENTiX platform', status: 'Live', text: 'Our own WhatsApp and Instagram CRM with an AI agent.', alt: 'AGENTiX shared inbox with a WhatsApp chat in which the AI agent books an appointment' },
    { shot: 'gym-crm-today', name: 'Gym CRM', status: 'Live', text: 'Hindi first, with fee reminders.', alt: 'Today screen of the gym CRM on a phone in Hindi, showing members, check-ins, fees due and calls' },
    { shot: 'manufacturer-crm-dashboard', name: 'Manufacturer CRM', status: 'In development', text: 'Quotations, orders and a dealer portal.', alt: 'Manufacturer CRM dashboard with open leads, orders, a sales chart and a lead pipeline' },
  ],
}

export const faqs = [
  { q: 'Is the demo really free?', a: 'Yes. The 30-minute call is free and there is no obligation. You leave with a clear view of what can be automated in your business.' },
  { q: 'How much does it cost, and how long does it take?', a: 'Both depend on scope, such as the number of users, chats or calls, the flows and the integrations. After the call we give you a clear quote and a time estimate. WhatsApp message charges from Meta are separate.' },
  { q: 'Can we use our existing WhatsApp number?', a: 'In most cases, yes, through the official WhatsApp Business API. We check your setup on the call.' },
  { q: 'Do we need a tech team, and will it work with our tools?', a: 'You do not need a tech team. We build and connect the software, and your team approves what goes live. We work with tools such as Google Sheets, Gmail, Google Calendar, Meta Lead Ads, IndiaMART, Zoho, HubSpot, Tally, Razorpay, Shopify and Slack, and check each integration before we quote. Chat and voice agents can be set up in Hindi and English.' },
  { q: 'Is our customer data safe, and who owns the software?', a: 'Data is encrypted in transit and at rest, access is limited to your project team, and we sign an NDA and a data processing agreement on request. Hosting in India is available. Custom code built for your project is yours after full payment.' },
  { q: 'What if I need to change my call time?', a: 'Just message us on WhatsApp and we will move it to a time that suits you.' },
]

export const finalCta = {
  heading: 'Pick a time and see it for yourself',
  body: 'Or talk to us now. We are here Monday to Saturday, 10\u00a0AM\u00a0to\u00a07\u00a0PM.',
}
