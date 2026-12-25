// Google Ads landing page (/book-a-demo). No client counts, result figures, timelines or
// testimonials unless the owner can show the source. Project facts come from the AGENTiX
// portfolio. The demo chats are labelled as samples on the page.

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
  eyebrow: 'AI automation for Indian businesses',
  line1: 'Every enquiry,',
  rotating: ['answered.', 'called.', 'followed up.', 'booked.'],
  body:
    'AGENTiX builds AI agents that reply on WhatsApp at any hour, call new leads in Hindi & English, and help with the follow-ups, invoices and reports your team still does by hand. Everything is set up around how your business works.',
  ticks: ['Free 30-minute call', 'A plan built for your business', 'No obligation'],
  stats: [
    { v: '11', k: 'live client projects in our portfolio' },
    { v: 'Free', k: '30-minute call' },
    { v: '24/7', k: 'AI replies, Hindi & English' },
  ],
}

export const tools = ['WhatsApp Business API', 'Google Sheets', 'Gmail', 'Google Calendar', 'Meta Lead Ads', 'IndiaMART', 'Zoho',
  'HubSpot', 'Tally', 'Razorpay', 'Shopify', 'Slack']

export const problem = {
  a: 'Your team isn’t slow.',
  b: 'The manual work is.',
  body: 'Every hour spent copying data, chasing follow-ups and answering the same five questions is an hour not spent with customers. AI agents can take over the repeated part, and your team handles the rest.',
}

// One block per capability; `mock` picks the illustration component.
export const features = [
  {
    id: 'whatsapp', mock: 'chat', tag: 'WhatsApp AI agent',
    title: 'Every enquiry answered. Even at midnight.',
    body: 'Your AI agent replies on WhatsApp, your website and Instagram from your own price lists, brochures and FAQs, and saves every person as a lead with their details.',
    bullets: ['Answers from your documents', 'Captures need, budget & timeline', 'Books appointments in the chat', 'Hands over to your team any time'],
    result: { k: 'What you control', v: 'You approve the answers, and your team can take over any chat.' },
  },
  {
    id: 'voice', mock: 'call', tag: 'AI voice calling',
    title: 'Every new lead gets a call. Automatically.',
    body: 'AI voice agents call new leads soon after they enquire, in Hindi and English. They ask your qualifying questions and book the visit or meeting.',
    bullets: ['Scripts you approve', 'Transcript & summary on every call', 'Meetings straight into your calendar', 'Inbound calls answered 24/7'],
    result: { k: 'What you control', v: 'You approve the script, and the agent can transfer the call to a person.' },
  },
  {
    id: 'pipeline', mock: 'pipeline', tag: 'Follow-ups & CRM',
    title: 'Follow-ups that happen on their own.',
    body: 'Leads from ads, portals and WhatsApp land in one pipeline. Automations assign them, send reminders and nudge silent prospects — nothing depends on memory.',
    bullets: ['Every lead source in one place', 'Round-robin assignment', 'WhatsApp & email reminders', 'Drip sequences by stage'],
    result: { k: 'What you see', v: 'Every lead shows its source, its owner and its next follow-up date.' },
  },
  {
    id: 'backoffice', mock: 'ops', tag: 'Back-office automation',
    title: 'Invoices, reminders and reports from one place.',
    body: 'We connect tools such as Tally, Zoho, Razorpay and your sheets, so that invoices go out, payment reminders are sent and a daily report is ready. We check each integration before we quote.',
    bullets: ['Invoice generation & dispatch', 'Payment reminders on WhatsApp', 'GST invoice format', 'Daily MIS on one screen'],
    result: { k: 'What you control', v: 'Your accountant reviews and files. The software prepares the records.' },
  },
]

// Interactive demo: one scripted chat per industry (illustration, not a customer conversation).
export const demos = [
  {
    id: 'realestate', label: 'Real estate', emoji: '🏠', business: 'Skyline Homes', lead: 'Rohit Verma', source: 'Google Ads · Click-to-WhatsApp',
    chat: [
      ['in', 'Hi, is the 3BHK in Sector 150 still available?'],
      ['out', 'Hi Rohit! Yes 🙂 3BHK homes start at ₹1.45 Cr, possession Dec 2027. Is this for your family or an investment?'],
      ['in', 'Family. Budget around 1.5'],
      ['out', 'That fits well. Would you like a site visit — Saturday 11 AM or Sunday 4 PM?'],
      ['in', 'Saturday 11 works'],
      ['out', 'Booked ✅ Saturday, 11:00 AM. Location pin 📍 below. Our sales manager will meet you at the gate.'],
    ],
    fields: [['Interest', '3BHK · Sector 150'], ['Purpose', 'Family home'], ['Budget', '₹1.5 Cr'], ['Next step', 'Site visit · Sat 11 AM']],
    summary: 'Family buyer, budget fits, site visit booked. Hot lead → assigned to sales.',
  },
  {
    id: 'clinic', label: 'Clinic', emoji: '🩺', business: 'CarePlus Clinic', lead: 'Sunita Sharma', source: 'Google Search · Website chat',
    chat: [
      ['in', 'Namaste, kal dermatologist available hain kya?'],
      ['out', 'Namaste Sunita ji! Dr. Mehra kal 11 AM se 2 PM available hain. Consultation fee ₹600 hai. Kaunsa time theek rahega?'],
      ['in', '12 baje ka slot mil jayega?'],
      ['out', 'Ho gaya ✅ Kal 12:00 PM, Dr. Mehra. Main aapko 2 ghante pehle reminder bhej dungi.'],
    ],
    fields: [['Need', 'Dermatology consult'], ['Language', 'Hindi'], ['Fee', '₹600'], ['Next step', 'Appointment · Tomorrow 12 PM']],
    summary: 'New patient booked; reminder scheduled 2 hours before.',
  },
  {
    id: 'coaching', label: 'Coaching', emoji: '🎓', business: 'BrightPath Academy', lead: 'Sneha Reddy', source: 'Meta Lead Ads',
    chat: [
      ['in', 'What are the fees for the CA Foundation weekend batch?'],
      ['out', 'Hi Sneha! The weekend batch is ₹48,000 for the year, with EMI options. Would you like a free counselling call?'],
      ['in', 'Yes, tomorrow evening'],
      ['out', 'Done ✅ Tomorrow at 6:00 PM. Our counsellor will call you then — I’ve also sent the batch brochure.'],
    ],
    fields: [['Course', 'CA Foundation · Weekend'], ['Fee shared', '₹48,000 · EMI'], ['Source', 'Meta Lead Ads'], ['Next step', 'Counselling · Tomorrow 6 PM']],
    summary: 'Interested student, counselling booked, brochure sent.',
  },
  {
    id: 'd2c', label: 'D2C / Retail', emoji: '🛍️', business: 'UrbanThread', lead: 'Aman Gupta', source: 'Instagram DM',
    chat: [
      ['in', 'Where is my order? It was supposed to come yesterday'],
      ['out', 'Hi Aman, sorry for the wait! Order #48213 is out for delivery today and should reach you by 6 PM. Tracking link 👇'],
      ['in', 'Ok. Can I exchange it for size L?'],
      ['out', 'Of course ✅ Exchange request raised for size L. The pickup will happen at delivery — no extra charge.'],
    ],
    fields: [['Query', 'Order status + exchange'], ['Order', '#48213'], ['Resolution', 'Auto-resolved'], ['Human needed', 'No']],
    summary: 'Order status shared and exchange request raised.',
  },
]

// "Our work" cards: real portfolio projects with their status, never result figures.
export const results = [
  { v: 'Live', k: 'Apartment management system: bookings, GST billing, housekeeping', who: 'Serviced-apartment group', tone: 'orange' },
  { v: 'Live', k: 'Gym CRM: Hindi-first, with WhatsApp renewal reminders', who: 'Neighbourhood gym', tone: 'ink' },
  { v: 'Live', k: 'Hospital website: doctor search and lead tracking', who: 'Multi-speciality hospital', tone: 'ink' },
  { v: 'In progress', k: 'Manufacturer CRM, in development: quotations, orders and a dealer portal', who: 'Bathroom-fittings manufacturer', tone: 'orange' },
]

export const industries = ['Real estate', 'Healthcare & clinics', 'Education & coaching', 'Retail & D2C', 'Manufacturing', 'Logistics', 'Hospitality', 'Professional services']

export const steps = [
  { t: 'Book a free call', d: 'Pick a time. We learn how your team handles leads and operations today.', time: '30 min' },
  { t: 'Get your automation plan', d: 'We tell you which workflow to start with, what it needs and what it will cost.', time: 'Scope and quote' },
  { t: 'We build & connect', d: 'Your AI agents are built on your data and connected to WhatsApp, your CRM and tools.', time: 'Timeline agreed with scope' },
  { t: 'Go live & improve', d: 'We train your team and review the first chats and calls with you.', time: 'Support as agreed' },
]

export const trust = [
  { t: 'DPDP Act in mind', d: 'We plan consent and access control at the design stage.' },
  { t: 'NDA & DPA on request', d: 'Your customer data stays yours. India hosting available.' },
  { t: 'Clear ownership', d: 'Custom code built for your project is yours after full payment.' },
  { t: 'Hindi and English', d: 'Chat and voice agents can be set up for both languages.' },
  { t: 'Ready or custom', d: 'Start with a ready product, or ask for a build around your process.' },
  { t: 'Support after go-live', d: 'The support scope is agreed with you in writing.' },
]

export const faqs = [
  { q: 'Is the call really free?', a: 'Yes. The 30-minute call is free and there is no obligation. You leave with a clear view of what can be automated in your business.' },
  { q: 'What happens on the call?', a: 'We ask how your team handles leads, customers and back-office work today, show you relevant automations working, and answer your questions on cost and timelines.' },
  { q: 'How much does it cost?', a: 'It depends on scope, such as the number of users, chats or calls and the features you need. After the call we give you a clear quote. WhatsApp message charges from Meta are separate.' },
  { q: 'How long until it’s live?', a: 'It depends on your questions, the number of flows and the integrations. We give you a time estimate after the call.' },
  { q: 'Do we need a tech team?', a: 'No. We build and connect the software. Your team reviews the scripts and approves what goes live.' },
  { q: 'Can we use our existing WhatsApp number?', a: 'In most cases, yes — through the official WhatsApp Business API. We check your setup on the call.' },
  { q: 'Is our customer data safe?', a: 'Data is encrypted in transit and at rest, access is limited to your project team, and we sign an NDA and a data processing agreement on request. Hosting in India is available.' },
  { q: 'What if I need to change my call time?', a: 'Just message us on WhatsApp and we will move it to a time that suits you.' },
]

export const finalCta = {
  heading: 'Let AI handle the repeated work. Your team handles the customers.',
  body: 'Book a free 30-minute call and see exactly what we would automate first in your business.',
}
