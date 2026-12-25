// Homepage content. Honesty rules: no client counts, results, testimonials or percentages
// unless the owner can show the source. Project facts come from the AGENTiX portfolio
// (client names are anonymised there and stay anonymised here).

export const meta = {
  title: 'AGENTiX | WhatsApp CRM, AI Voice Agent & Software, Delhi',
  description:
    'WhatsApp-first CRM and AI agents for Indian businesses: leads, follow-ups and AI replies in one place. Built by AGENTiX, Dwarka, Delhi. Book a free demo.',
}

export const hero = {
  eyebrow: 'Software and AI company in Dwarka, New Delhi',
  // DEV-CONTENT C2 H1 (single word list = no rotation).
  headingPrefix: 'AI agents, WhatsApp CRM and software',
  rotatingWords: ['for businesses in India'],
  body:
    'AGENTiX is the brand of Santure AI Private Limited, a software and AI company in Sector 5, Dwarka, New Delhi. AGENTiX builds WhatsApp CRM, WhatsApp AI agents, AI voice agents, Instagram automation and custom software for businesses across India.',
  ctas: [
    { label: 'Book a free demo', to: '/book-a-demo', primary: true },
    { label: 'Message us on WhatsApp', whatsapp: 'Hi AGENTiX, I would like a demo of your software.', primary: false },
  ],
  // First-screen product links (DEV-TASKS P1-1: keyword anchor text).
  productLinks: [
    { label: 'WhatsApp CRM', to: '/software/crm' },
    { label: 'WhatsApp AI agent', to: '/software/whatsapp-ai-agent' },
    { label: 'AI voice agent', to: '/software/ai-voice-agent' },
    { label: 'Instagram automation', to: '/software/instagram-automation' },
    { label: 'WhatsApp marketing', to: '/software/whatsapp-marketing' },
  ],
  // Band under the hero: says what we build (was marketing labels).
  bandHeading: 'WhatsApp CRM, AI agents and software we build',
  serviceBand: [
    { title: 'WhatsApp CRM', text: 'Every lead, follow-up and reminder in one place.', to: '/software/crm' },
    { title: 'AI agents', text: 'WhatsApp and voice agents that answer enquiries in Hindi and English.', to: '/software/whatsapp-ai-agent' },
    { title: 'Custom software', text: 'Built around your process when a ready product does not fit.', to: '/software/custom-software-development' },
  ],
}

export const platforms = {
  label: 'AI platforms and business tools our software can work with',
}

export const problem = {
  eyebrow: 'What problem does AGENTiX solve?',
  heading: 'Enquiries, follow-ups and records spread over too many places.',
  sub: 'AGENTiX builds software for businesses that run on WhatsApp chats, phone calls and Excel sheets. When enquiries sit in different places, replies are late, follow-ups are missed and the owner cannot see what is pending. One system fixes the record first, then automates the repeated work.',
  cards: [
    { title: 'Late replies', text: 'Enquiries arrive while the team is busy or the office is closed, and wait until someone is free.' },
    { title: 'Missed follow-ups', text: 'The next call date lives in a notebook or in one person’s memory, so good leads go quiet.' },
    { title: 'Repeated data entry', text: 'The same name and number is typed into a sheet, a bill and a chat. Each copy is a chance for a mistake.' },
    { title: 'No clear picture', text: 'The owner has to ask each person for an update instead of opening one screen.' },
  ],
  banner: 'Start with the one process that takes the most time. We look at it with you on a free call.',
  bannerCta: { label: 'Talk to us', to: '/contact' },
}

export const capabilities = {
  eyebrow: 'What We Build',
  heading: 'Six kinds of work, one team',
  sub: 'Use one of these on its own, or connect several into one system.',
  // `metric` is a short scope note (what is included), never a result figure.
  items: [
    { title: 'AI Agents', image: '/images/workflow-automation.webp', alt: 'Illustration of an AI assistant arranging an automated workflow on screen in an office', tagline: 'Answer, qualify, hand over',
      text: 'AI agents reply to enquiries, ask your qualifying questions, save the answers in the CRM and pass serious leads to your team.',
      metric: 'Your team can take over any chat' },
    { title: 'Workflow Automation', image: '/images/crm-sync.webp', alt: 'Illustration of customer and lead data syncing between apps next to a sales executive', tagline: 'Connect the tools you already use',
      text: 'We map how work moves through your business, then connect the steps so that data is entered once and reminders go out on time.',
      metric: 'Integrations checked before we quote' },
    { title: 'AI Content Studio', image: '/images/content-studio.webp', alt: 'Illustration of an AI assistant helping a marketer create social media posts', tagline: 'Drafts for your team to approve',
      text: 'Create drafts of posts, captions, scripts and product descriptions, and schedule them after a person has checked them.',
      metric: 'Nothing goes out without approval' },
    { title: 'Voice AI Agents', image: '/images/voice-agent.webp', alt: 'Illustration of an AI voice agent handling customer calls', tagline: 'Calls in Hindi and English',
      text: 'AI voice agents answer and make calls, ask set questions, book appointments and send your team a summary.',
      metric: 'Can transfer the call to a person' },
    { title: 'Billing and Finance', image: '/images/finance-gst.webp', alt: 'Illustration of an invoice and GST workflow on screen with a finance team', tagline: 'Invoices from data you already have',
      text: 'Generate GST invoices from bookings or orders, track what is due and send payment reminders. Your accountant stays in charge of filing.',
      metric: 'GST invoices and payment reminders' },
    { title: 'Reports and Dashboards', image: '/images/analytics-bi.webp', alt: 'Illustration of a reports dashboard with sales charts reviewed by a manager', tagline: 'One screen for the owner',
      text: 'See new leads, pending follow-ups, bookings and payments on one screen, by source and by team member.',
      metric: 'Built on your own records' },
  ],
}

export const process = {
  eyebrow: 'How does a project with AGENTiX work?',
  heading: 'Four steps, with something for you to check at each one',
  body: 'An AGENTiX project moves from discussion to design, then build and go-live. You approve the scope before we build and test the software before your customers use it. The timeline depends on scope, so we confirm it after the first discussion.',
  cta: { label: 'Start Your Project', to: '/contact' },
  // `time` holds what the client receives at that step.
  steps: [
    { no: '01', title: 'Requirement discussion', time: 'You get: scope and quote', text: 'We learn how your team works today, which tools you use and what must not break. We check integrations before promising them.' },
    { no: '02', title: 'Design', time: 'You get: screens and flows', text: 'We show the screens, the lead stages and the questions the AI agent will ask. You correct them before the build starts.' },
    { no: '03', title: 'Build and testing', time: 'You get: a version to test', text: 'We build, connect your tools and test with your own sample questions and data, including the cases where a person must take over.' },
    { no: '04', title: 'Go-live and support', time: 'You get: training and support', text: 'We train your team, go live and review the first chats or records with you. The support scope is agreed in writing.' },
  ],
  trustSignals: [
    { title: 'Quote after discussion', text: 'The price depends on scope, and you see it before work starts' },
    { title: 'Custom code is yours', text: 'You own custom-built code for your project after full payment, as set out in our terms' },
    { title: 'Reachable team', text: 'Monday to Saturday, 10 AM to 7 PM, by phone, WhatsApp and email' },
  ],
}

export const solutions = {
  eyebrow: 'Solutions',
  heading: 'Software for each business function',
  // each tab links to the page that covers it (AGX-016). `check` = what we settle before building.
  items: [
    { name: 'AI Sales Agent', to: '/solutions/sales-automation', image: '/images/sales-agent.webp', tagline: 'Reply, qualify, follow up',
      text: 'An AI sales agent answers new enquiries, asks about need and budget, tags the lead and assigns it to the right person in your team.',
      bullets: ['Leads from WhatsApp, website and ads in one list', 'Hot, warm and cold tags', 'Follow-up dates and reminders', 'Handover to a salesperson'],
      check: 'Your lead sources, your sales stages and the questions that decide if a lead is serious.' },
    { name: 'AI Customer Support', to: '/solutions/ai-voice-chat', image: '/images/customer-support.webp', tagline: 'Common questions, answered',
      text: 'An AI support agent answers repeated questions from your own business information and passes the rest to your team with the full chat.',
      bullets: ['Answers from your documents', 'Hindi and English', 'Handover with full chat history', 'Chats saved with the customer record'],
      check: 'Which questions the agent may answer and which must always go to a person.' },
    { name: 'AI Content Engine', to: '/ai-studio', image: '/images/content-engine.webp', tagline: 'From idea to approved draft',
      text: 'AI prepares outlines, drafts, captions and images. Your team edits and approves, and the approved version is scheduled.',
      bullets: ['Drafts in your brand tone', 'Posts sized for each platform', 'Approval before publishing', 'Scheduling'],
      check: 'Your brand tone, who approves content and which channels you really use.' },
    { name: 'Business Intelligence', to: '/technology/analytics-agent', image: '/images/business-intelligence.webp', tagline: 'Reports from your own data',
      text: 'Bring sales, booking and payment data into one dashboard, so the owner sees the same numbers as the team.',
      bullets: ['Several sources in one view', 'Alerts for things you choose', 'Reports by source and person', 'Role-based access'],
      check: 'Where each number comes from and who is allowed to see it.' },
    { name: 'HR & Ops Automation', to: '/solutions/hrms-hiring', image: '/images/hr-ops.webp', tagline: 'Less paperwork for HR',
      text: 'Collect applications, schedule interviews, run joining checklists and handle leave requests in one place. People take the decisions.',
      bullets: ['Applications in one list', 'Interview scheduling', 'Joining checklists', 'Leave approvals'],
      check: 'Your approval steps and the employee data that must stay restricted.' },
    { name: 'E-commerce Automation', to: '/industries/retail-ecommerce', image: '/images/ecommerce.webp', tagline: 'Orders and customers connected',
      text: 'Connect your store with WhatsApp and the CRM, so that order questions, updates and repeat-purchase messages run from one place.',
      bullets: ['Shopify leads and customers in the CRM', 'Order status updates', 'Cart reminders with consent', 'Exchange and return requests'],
      check: 'Your store platform, your return rules and who has agreed to receive messages.' },
    { name: 'Voice AI Agents', to: '/solutions/ai-voice-chat', image: '/images/voice-agent.webp', tagline: 'Calls answered after hours too',
      text: 'AI voice agents answer and make phone calls in Hindi and English, book appointments, collect lead details and send a summary to your team.',
      bullets: ['Set questions you approve', 'Appointment booking', 'Call summary in the CRM', 'Transfer to a person'],
      check: 'The call script, the transfer number and the TRAI rules for the calls you want to make.' },
    { name: 'Finance & GST Automation', to: '/solutions/finance-accounts', image: '/images/finance-gst.webp', tagline: 'Invoices without retyping',
      text: 'Create GST invoices from orders or bookings, track dues and send payment reminders. Your accountant reviews and files.',
      bullets: ['Invoices from existing records', 'Payment tracking', 'Payment reminders on WhatsApp', 'Export for your accountant'],
      check: 'Your invoice format, tax details and the accounting tool you use.' },
    { name: 'WhatsApp Marketing', to: '/solutions/marketing-automation', image: '/images/whatsapp-marketing.webp', tagline: 'Approved messages, with consent',
      text: 'Send approved WhatsApp campaigns to customers who agreed to hear from you, and see replies in the same inbox as your leads.',
      bullets: ['Official WhatsApp Business API', 'Approved templates', 'Segmented lists', 'Opt-out handling'],
      check: 'How each contact agreed to receive messages, and the templates Meta has to approve.' },
  ],
}

export const industries = {
  eyebrow: 'Industries',
  heading: 'What AGENTiX builds for each industry',
  link: { label: 'All Industries', to: '/industries' },
  // `note`: a portfolio fact where we have one, otherwise a sensible first project.
  items: [
    { name: 'Real Estate', image: '/images/ind-real-estate.webp', to: '/industries/real-estate', desc: 'Lead follow-up, site visit booking and a CRM for property teams.',
      note: { k: 'A good place to start', v: 'One list for portal, ad and WhatsApp enquiries, with a follow-up date on each.' } },
    { name: 'Healthcare', image: '/images/ind-healthcare.webp', to: '/industries/healthcare', desc: 'Appointment booking, patient follow-up and hospital software.',
      note: { k: 'In our portfolio', v: 'A live website and admin for a multi-speciality hospital, with doctor search and lead tracking.' } },
    { name: 'Education', image: '/images/ind-education.webp', to: '/industries/education', desc: 'Admission enquiries, counselling calls and fee reminders.',
      note: { k: 'A good place to start', v: 'Automatic answers to questions on fees, batches and timings, with a counselling call booking.' } },
    { name: 'Retail & E-com', image: '/images/ind-retail.webp', to: '/industries/retail-ecommerce', desc: 'Online stores, order updates and customer messages.',
      note: { k: 'In our portfolio', v: 'A live skincare brand platform with a quiz, a chat assistant, consultations and a full store.' } },
    { name: 'Logistics', image: '/images/ind-logistics.webp', to: '/industries/logistics', desc: 'Delivery status messages, job tracking and billing.',
      note: { k: 'A good place to start', v: 'Shipment status on WhatsApp, so that customers do not have to call your office.' } },
    { name: 'Hospitality', image: '/images/ind-hospitality.webp', to: '/industries/hospitality', desc: 'Reservations, billing, housekeeping and direct booking.',
      note: { k: 'In our portfolio', v: 'A live apartment management system and a live eco-resort booking platform.' } },
    { name: 'Manufacturing', image: '/images/ind-manufacturing.webp', to: '/industries/manufacturing', desc: 'Dealer CRM, quotations, orders and service tickets.',
      note: { k: 'In our portfolio', v: 'A CRM with a dealer portal for a bathroom-fittings manufacturer, now in development.' } },
  ],
}

// Real projects from the AGENTiX portfolio. Slugs match the /case-studies/<slug> pages.
export const caseStudies = {
  eyebrow: 'Case Studies',
  heading: 'Real projects, with their current status',
  sub: 'Client names are kept private. We describe what each system does and do not publish result figures.',
  items: [
    { slug: 'serviced-apartment-pms', name: 'Apartment management system', client: 'A serviced-apartment group', status: 'Live',
      problem: 'Property teams juggle spreadsheets, booking-site extranets and paper folios.',
      built: 'One system for reservations, GST billing, housekeeping, payroll, booking channels and an owner portal.' },
    { slug: 'gym-crm', name: 'Gym CRM', client: 'A neighbourhood gym', status: 'Live',
      problem: 'Gym owners track fees in notebooks, so renewals are missed.',
      built: 'A Hindi-first phone CRM with three-tap renewals, WhatsApp reminders and a face-recognition check-in kiosk.' },
    { slug: 'hospital-website-cms', name: 'Hospital website and admin', client: 'A multi-speciality hospital', status: 'Live',
      problem: 'Patients struggle to find the right doctor, and the hospital cannot tell which ads bring enquiries.',
      built: 'A website with doctor search, telemedicine and insurance help, plus an admin that records the source of every lead.' },
    { slug: 'manufacturer-crm', name: 'Manufacturer CRM', client: 'A bathroom-fittings manufacturer', status: 'In development',
      problem: 'Leads, quotes and dealer orders sit in separate files, which slows follow-up.',
      built: 'A CRM for leads, dealers, catalogue, quotations, orders and service tickets, with a dealer portal.' },
  ],
}

export const whyUs = {
  eyebrow: 'What changes with one system?',
  heading: 'Working from chats and sheets, compared with one shared system',
  sub: 'This is what the software changes in daily work. How much time it saves depends on your team and process.',
  cols: ['Chats and sheets', 'One AGENTiX system'],
  rows: [
    { label: 'First reply', bad: 'Waits until someone is free', good: 'The AI agent replies to common questions at any hour' },
    { label: 'Follow-up', bad: 'Depends on memory', good: 'Every lead has a next date, an owner and a reminder' },
    { label: 'Customer history', bad: 'Stays on one person’s phone', good: 'The full chat sits next to the lead details' },
    { label: 'Reports', bad: 'Made by hand at month end', good: 'Read from the same records the team uses' },
    { label: 'Difficult cases', bad: 'Noticed late', good: 'Passed to a person with the full context' },
  ],
  bottomNote: 'Free call · No commitment · Quote depends on scope',
  cta: { label: 'See AGENTiX in Action', to: '/contact' },
}

export const finalCta = {
  eyebrow: 'Get Started',
  heading: 'Tell us which work takes the most time',
  body: 'Book a free 30-minute call with AGENTiX. We discuss how your team works today and tell you what we would build first, and also if you do not need new software yet.',
  checklist: ['Free 30-minute call', 'No commitment', 'Quote after we understand the scope'],
  ctas: [
    { label: 'Book a Free Call', to: '/contact', primary: true },
    { label: 'Explore Solutions', to: '/solutions', primary: false },
  ],
}

// C-2 home sections: Our software (links to all 7 software pages), Dwarka office + all-India, FAQs.
export const ourSoftware = {
  heading: 'Our software',
  intro: 'AI agents, CRM and custom software, as a subscription or a one-time project.',
  items: [
    { label: 'WhatsApp CRM', to: '/software/crm', desc: 'Every lead, follow-up and reminder in one place.' },
    { label: 'WhatsApp AI agent', to: '/software/whatsapp-ai-agent', desc: 'Answers enquiries and passes serious leads to your team.' },
    { label: 'AI voice agent and AI receptionist', to: '/software/ai-voice-agent', desc: 'Answers and makes calls in Hindi and English.' },
    { label: 'Instagram automation', to: '/software/instagram-automation', desc: 'Instagram DMs and comments into your CRM.' },
    { label: 'WhatsApp marketing', to: '/software/whatsapp-marketing', desc: 'Approved campaigns to customers who agreed to hear from you.' },
    { label: 'Custom software', to: '/software/custom-software-development', desc: 'Built around your process when a ready product does not fit.' },
    { label: 'Hospital Management', to: '/software/hospital-management', desc: 'Hospital and clinic software' },
    { label: 'Property Management', to: '/software/property-management', desc: 'Property and hotel software' },
    { label: 'Gym Management', to: '/software/gym-management', desc: 'Gym software' },
  ],
}

export const office = {
  heading: 'Where we work',
  body: 'Our office is in Sector 5, Dwarka, New Delhi. We serve businesses across India by phone, WhatsApp and video call.',
  links: [
    { label: 'Dwarka', to: '/locations/dwarka' },
    { label: 'West Delhi', to: '/locations/west-delhi' },
    { label: 'Read the blog', to: '/blog' },
  ],
}

// DEV-CONTENT C2 home FAQ (same text feeds FAQPage JSON-LD). Q6's export/deletion line waits for the owner.
export const faqs = [
  { q: 'What does AGENTiX do?', a: 'AGENTiX is the brand of Santure AI Private Limited, a software and AI company in Dwarka, New Delhi. We build WhatsApp CRM, WhatsApp AI agents, AI voice agents, Instagram automation and custom software for businesses across India. You can start with a ready product on a plan or ask for a custom project. We begin with a free consultation to understand what your team needs.' },
  { q: 'How much does it cost?', a: 'The price depends on your package and requirement, such as the number of users, chats or calls and the features you need. After a free consultation we give you a clear quote. WhatsApp message charges from Meta are separate and depend on the type of message.' },
  { q: 'Is AGENTiX a software company near me in Delhi?', a: 'Yes. Our office is at T-1, Pankaj Arcade, 3rd Floor, Plot No. 16, Sector 5, Dwarka, New Delhi 110075. You can visit by appointment or book a demo online. We also work with clients across India.' },
  { q: 'Can the AI agent talk in Hindi?', a: 'Yes. The WhatsApp and voice agents can be set up for Hindi and English. We show a live demo so you can check how it sounds for your business.' },
  { q: 'What is an AI receptionist?', a: 'An AI receptionist answers your business calls, asks the questions your team would ask, books appointments or collects lead details, and sends a summary to your team. It is best for repeated, simple calls. A person can take over any time.' },
  { q: 'Who owns my customer data?', a: "Your customer data stays yours. We design with India's Digital Personal Data Protection (DPDP) Act in mind." },
]

export const homeBreadcrumb = [{ name: 'Home', path: '/' }]
