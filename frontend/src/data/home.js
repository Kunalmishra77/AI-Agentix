// Homepage content. Honesty rules: no client counts, results, testimonials or percentages
// unless the owner can show the source. Project facts come from the AGENTiX portfolio
// (client names are anonymised there and stay anonymised here).
// People and numbers inside the product scenes are sample data.

export const meta = {
  title: 'AGENTiX | WhatsApp CRM, AI Voice Agent & Software, Delhi',
  description:
    'WhatsApp-first CRM and AI agents for Indian businesses: leads, follow-ups and AI replies in one place. Built by AGENTiX, Dwarka, Delhi. Book a free demo.',
}

export const hero = {
  heading: ['Every enquiry gets a reply.', 'Even at 11 PM.'],
  body: 'AGENTiX is a software company in Dwarka, New Delhi that builds WhatsApp CRM, AI voice agents and custom software.',
  whatsapp: 'Hi AGENTiX, I would like a demo of your software.',
}

export const platforms = {
  label: 'AI platforms and business tools our software can work with',
}

// Short proof under the story. The counts must equal the client projects in data/caseStudies.js
// (scripts/validate-jsonld.mjs fails the check if they drift).
export const trust = {
  heading: 'The people you will work with',
  projects: { live: 11, building: 3 },
  liveLabel: 'client projects live',
  buildingLabel: 'more in development',
  office: 'Founded in January 2025. Office in Sector 5, Dwarka, New Delhi.',
  number: 'Often your current WhatsApp number can stay. We check it before setup.',
  links: [
    { label: 'About the team', to: '/about' },
    { label: 'See the projects', to: '/case-studies' },
  ],
}

// One enquiry, followed from the first message to the confirmed visit.
export const story = {
  heading: 'What happens to a message at 11 PM',
  label: 'A WhatsApp enquiry arrives at 11:02 pm. The AI agent replies and books a visit, the lead is saved in the CRM, and the AI voice agent calls the next day to confirm.',
  steps: [
    { time: '11:02 pm', text: 'The AI agent replies on WhatsApp, in Hindi or English.' },
    { time: '11:04 pm', text: 'The lead is in your CRM, with the full chat and a next step.' },
    { time: 'Next day', text: 'The AI voice agent calls to confirm the visit.' },
  ],
}

export const products = {
  heading: 'Start with one. Connect the rest when you need it.',
  crm: { label: 'WhatsApp CRM', to: '/software/crm', desc: 'Every lead, follow-up and reminder in one place.' },
  agent: { label: 'WhatsApp AI agent', to: '/software/whatsapp-ai-agent', desc: 'Answers enquiries and passes serious leads to your team.' },
  voice: { label: 'AI voice agent and AI receptionist', to: '/software/ai-voice-agent', desc: 'Answers and makes calls in Hindi and English.' },
  more: [
    { label: 'Instagram automation', to: '/software/instagram-automation', desc: 'DMs and comments into your CRM' },
    { label: 'WhatsApp marketing', to: '/software/whatsapp-marketing', desc: 'Approved campaigns, with consent' },
    { label: 'Custom software', to: '/software/custom-software-development', desc: 'Built around your process' },
    { label: 'Hospital management', to: '/software/hospital-management', desc: 'Hospitals and clinics' },
    { label: 'Property management', to: '/software/property-management', desc: 'Property and hotels' },
    { label: 'Gym management', to: '/software/gym-management', desc: 'Members, fees and renewals' },
  ],
  departments: {
    label: 'Or look by department',
    links: [
      { label: 'Sales', to: '/solutions/sales-automation' },
      { label: 'Support', to: '/solutions/ai-voice-chat' },
      { label: 'Marketing', to: '/solutions/marketing-automation' },
      { label: 'HR and hiring', to: '/solutions/hrms-hiring' },
      { label: 'Finance and GST', to: '/solutions/finance-accounts' },
      { label: 'Reports', to: '/technology/analytics-agent' },
      { label: 'Content', to: '/ai-studio' },
      { label: 'All solutions', to: '/solutions' },
    ],
  },
}

// Real projects from the AGENTiX portfolio. Slugs match the /case-studies/<slug> pages.
export const work = {
  heading: 'Real projects, screen by screen',
  note: 'The data shown is demo data. Client names stay private.',
  items: [
    { slug: 'gym-crm', name: 'Gym CRM', status: 'Live', shot: 'gym-crm-today',
      alt: 'Hindi home screen of the gym app: active members, visits today, fees due and quick buttons',
      text: 'A Hindi-first phone app for fees, renewals and check-in.' },
    { slug: 'manufacturer-crm', name: 'Manufacturer CRM', status: 'In development', shot: 'manufacturer-crm-dashboard',
      alt: 'Manufacturer CRM dashboard with open leads, orders, a sales against target chart and service tickets',
      text: 'Leads, quotations, dealer orders and service tickets in one place.' },
    { slug: 'hospital-website-cms', name: 'Hospital website and admin', status: 'Live', shot: 'hospital-website-doctors',
      alt: 'Find a doctor page with departments, doctor cards, OPD timings and appointment buttons',
      text: 'Doctor search and appointments. The admin records where every lead came from.' },
  ],
  textOnly: { slug: 'serviced-apartment-pms', name: 'Apartment management system', status: 'Live',
    text: 'Reservations, GST billing, housekeeping, payroll and an owner portal.' },
}

const person = (text, sub) => ({ text, sub })
const chip = (kind, text) => ({ chip: kind, text })
const cols = (first, second, third = 'Status', width = '8.2em') => [
  { key: 'a', label: first, width: '1.5fr' }, { key: 'b', label: second, width: '1.3fr', wide: true }, { key: 'c', label: third, width, align: 'right' },
]
const rows = (list) => list.map(([name, sub, b, kind, text]) => ({ a: person(name, sub), b, c: chip(kind, text) }))

export const industries = {
  heading: 'See it in your business',
  items: [
    { name: 'Healthcare', to: '/industries/healthcare', desc: 'Appointment booking, patient follow-up and hospital software.', link: 'Software for healthcare',
      scene: { title: "Today's queue", sub: 'OPD, Room 2', icon: 'list', columns: cols('Patient', 'Doctor'), highlight: 1,
        rows: rows([['Simran Kaur', '10:15 am', 'Dr Mehta', 'ok', 'Bill ready'], ['Dev Saxena', '10:30 am', 'Dr Mehta', 'hot', 'With doctor'], ['Anika Das', '10:45 am', 'Dr Rao', 'warn', 'Waiting'], ['Kabir Ali', '11:00 am', 'Dr Rao', 'info', 'Booked']]) } },
    { name: 'Real estate', to: '/industries/real-estate', desc: 'Lead follow-up, site visit booking and a CRM for property teams.', link: 'Software for real estate',
      scene: { title: 'Site visits', sub: 'This weekend', icon: 'calendar', columns: cols('Buyer', 'Needs'), highlight: 0,
        rows: rows([['Rohit Sharma', 'Sat, 11:00 am', '2 BHK in Noida', 'hot', 'Confirmed'], ['Neha Verma', 'Sat, 1:00 pm', '3 BHK, resale', 'info', 'Booked'], ['Imran Khan', 'Sun, 10:30 am', '2 BHK in Dwarka', 'warn', 'Call again'], ['Kavya Menon', 'Sun, 12:00 pm', 'Villa', 'info', 'Booked']]) } },
    { name: 'Education', to: '/industries/education', desc: 'Admission enquiries, counselling calls and fee reminders.', link: 'Software for education',
      scene: { title: 'Admissions', sub: 'Counselling calls today', icon: 'call', columns: cols('Student', 'Course'), highlight: 2,
        rows: rows([['Aarav Jain', '10:00 am', 'Class 11, Science', 'ok', 'Enrolled'], ['Isha Nair', '11:30 am', 'Class 9', 'info', 'Visit booked'], ['Kunal Bose', '12:15 pm', 'NEET batch', 'hot', 'AI calling'], ['Meera Iyer', '1:00 pm', 'Class 6', 'warn', 'Fee pending']]) } },
    { name: 'Retail and e-commerce', to: '/industries/retail-ecommerce', desc: 'Online stores, order updates and customer messages.', link: 'Software for retail',
      scene: { title: 'Orders', sub: 'Online store', icon: 'document', columns: cols('Customer', 'Order'), highlight: 1,
        rows: rows([['Pooja Rana', 'Order 2184', 'Cotton kurta set', 'ok', 'Delivered'], ['Farhan Ali', 'Order 2185', 'Running shoes', 'hot', 'Update sent'], ['Divya Pillai', 'Order 2186', 'Face serum', 'info', 'Packed'], ['Sahil Arora', 'Order 2187', 'Denim jacket', 'warn', 'Exchange']]) } },
    { name: 'Logistics', to: '/industries/logistics', desc: 'Delivery status messages, job tracking and billing.', link: 'Software for logistics',
      scene: { title: 'Shipments', sub: 'Out today', icon: 'list', columns: cols('Shipment', 'Route'), highlight: 1,
        rows: rows([['LR 4471', '12 boxes', 'Delhi to Jaipur', 'ok', 'Delivered'], ['LR 4472', '30 boxes', 'Delhi to Lucknow', 'hot', 'Update sent'], ['LR 4473', '8 boxes', 'Gurugram to Pune', 'info', 'On the way'], ['LR 4474', '19 boxes', 'Noida to Indore', 'warn', 'Delayed']]) } },
    { name: 'Hospitality', to: '/industries/hospitality', desc: 'Reservations, billing, housekeeping and direct booking.', link: 'Software for hospitality',
      scene: { title: 'Arrivals', sub: 'Front desk, today', icon: 'calendar', columns: cols('Guest', 'Room'), highlight: 0,
        rows: rows([['Ananya Rao', '2 nights', '204, Deluxe', 'hot', 'Room ready'], ['Vikram Sethi', '1 night', '110, Standard', 'warn', 'Cleaning'], ['Tara Joseph', '4 nights', '301, Suite', 'info', 'Direct booking'], ['Nikhil Jain', '3 nights', '207, Deluxe', 'ok', 'Checked in']]) } },
    { name: 'Manufacturing', to: '/industries/manufacturing', desc: 'Dealer CRM, quotations, orders and service tickets.', link: 'Software for manufacturing',
      scene: { title: 'Dealer orders', sub: 'This week', icon: 'invoice', columns: cols('Dealer', 'Order'), highlight: 2,
        rows: rows([['Dealer 14', 'Jaipur', 'Basin mixers, 120', 'ok', 'Dispatched'], ['Dealer 22', 'Ludhiana', 'Wall taps, 300', 'info', 'In production'], ['Dealer 31', 'Surat', 'Showers, 80', 'hot', 'Quote sent'], ['Dealer 07', 'Kanpur', 'Bath fittings, 45', 'warn', 'Needs approval']]) } },
  ],
  all: { label: 'All industries', to: '/industries' },
}

export const project = {
  heading: 'You see the screens before we build',
  steps: [
    { title: 'Discussion', get: 'Scope and quote' },
    { title: 'Design', get: 'Screens and flows' },
    { title: 'Build', get: 'A version to test' },
    { title: 'Go-live', get: 'Training and support' },
  ],
  owns: 'Custom code is yours after full payment, as set out in our terms. Your customer data stays yours.',
  cta: { label: 'Talk to us about your project', to: '/contact' },
}

// Longer answers that used to be sections of their own. They sit with the FAQ, folded.
export const details = {
  process: {
    q: 'How does a project with AGENTiX work?',
    intro: 'You approve the scope before we build and test the software before your customers use it. The timeline depends on scope, so we confirm it after the first discussion.',
    steps: [
      ['Requirement discussion', 'We learn how your team works today, which tools you use and what must not break. We check integrations before promising them.'],
      ['Design', 'We show the screens, the lead stages and the questions the AI agent will ask. You correct them before the build starts.'],
      ['Build and testing', 'We build, connect your tools and test with your own sample questions and data, including the cases where a person must take over.'],
      ['Go-live and support', 'We train your team, go live and review the first chats or records with you. The support scope is agreed in writing.'],
    ],
  },
  change: {
    q: 'What changes with one system?',
    intro: 'When enquiries sit in different places, replies are late, follow-ups are missed and the owner cannot see what is pending. How much time one system saves depends on your team and process.',
    cols: ['Chats and sheets', 'One AGENTiX system'],
    rows: [
      ['First reply', 'Waits until someone is free', 'The AI agent replies to common questions at any hour'],
      ['Follow-up', 'Depends on memory', 'Every lead has a next date, an owner and a reminder'],
      ['Customer history', 'Stays on one person\u2019s phone', 'The full chat sits next to the lead details'],
      ['Reports', 'Made by hand at month end', 'Read from the same records the team uses'],
      ['Difficult cases', 'Noticed late', 'Passed to a person with the full context'],
    ],
  },
}

export const about = {
  heading: 'Before you ask',
  definition: 'AGENTiX is a software and AI company in Dwarka, New Delhi. We build WhatsApp CRM, AI agents and custom software for businesses across India. Coming from Janakpuri, Uttam Nagar or Palam? Our Sector 5 office is a short trip, by appointment.',
  links: [
    { label: 'Dwarka office', to: '/locations/dwarka' },
    { label: 'West Delhi', to: '/locations/west-delhi' },
    { label: 'Blog', to: '/blog' },
  ],
}

export const firstMessage = {
  heading: 'Now send us yours.',
  body: 'Tell us which work takes the most time. We will say what we would build first, and also if you do not need new software yet.',
  question: 'Hi! Which work takes the most time in your business?',
  options: ['Replying on WhatsApp', 'Missed calls', 'Follow-ups in Excel', 'GST invoices', 'Reports'],
  terms: 'Free 30-minute call. No commitment.',
}

// DEV-CONTENT C2 home FAQ (same text feeds FAQPage JSON-LD). Q6's export/deletion line waits for the owner.
export const faqs = [
  { q: 'What does AGENTiX do?', a: 'AGENTiX is the brand of Santure AI Private Limited, a software and AI company in Dwarka, New Delhi. We build WhatsApp CRM, WhatsApp AI agents, AI voice agents, Instagram automation and custom software for businesses across India. You can start with a ready product on a plan or ask for a custom project. We begin with a free consultation to understand what your team needs.' },
  { q: 'How much does it cost?', a: 'The price depends on your package and requirement, such as the number of users, chats or calls and the features you need. After a free consultation we give you a clear quote. WhatsApp message charges from Meta are separate and depend on the type of message.' },
  { q: 'Is AGENTiX a software company near me in Delhi?', a: 'Yes. Our office is at T-1, Pankaj Arcade, 3rd Floor, Plot No. 16, Sector 5, Dwarka, New Delhi 110075. You can visit by appointment or book a demo online. We also work with clients across India.' },
  { q: 'Can the AI agent talk in Hindi?', a: 'Yes. The WhatsApp and voice agents can be set up for Hindi and English. We show a live demo so you can check how it sounds for your business.' },
  { q: 'Can I keep my existing WhatsApp number?', a: 'Often, yes. Meta lets a business connect a number that already runs on the WhatsApp Business app to its business platform. Some app features change, so we check your number before setup.' },
  { q: 'What is an AI receptionist?', a: 'An AI receptionist answers your business calls, asks the questions your team would ask, books appointments or collects lead details, and sends a summary to your team. It is best for repeated, simple calls. A person can take over any time.' },
  { q: 'Who owns my customer data?', a: "Your customer data stays yours. We design with India's Digital Personal Data Protection (DPDP) Act in mind." },
]

export const homeBreadcrumb = [{ name: 'Home', path: '/' }]
