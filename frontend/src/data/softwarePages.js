// Software pages (content file C-3, copied verbatim). Keyed by slug.
// Each entry exposes, for the schema/prerender code:
//   meta {title, description}, h1, body, faqs [{q,a}], breadcrumb [{name,path}],
//   service {name, description} (Service JSON-LD), whatsappText (C-6), path.
// Plus link data for internal linking: industries / locations / blog (slugs).
// No prices and no result guarantees on these pages.

const HOME = { name: 'Home', path: '/' }

export const SOFTWARE_PAGES = {
  'custom-software-development': {
    slug: 'custom-software-development',
    name: 'Custom Software Development',
    meta: {
      title: 'Custom Software Development Company in India | AGENTiX',
      description: 'Custom business software built around your workflow, as a one-time project or subscription. Free consultation. Dwarka, Delhi; serving all India.',
    },
    h1: 'Custom Software Development for Indian Businesses',
    body: 'Every business works differently. We study your process, design the screens and workflow with you, build the software, and support it after launch. We build CRMs, management systems, portals, web applications and automation tools. You can choose a one-time project or a subscription model, based on your requirement.',
    processHeading: 'How a custom project runs',
    process: ['Requirement discussion', 'Scope and quote', 'Design', 'Build and testing', 'Go-live', 'Support'],
    faqs: [
      { q: 'What kind of software can you build?', a: 'CRM, management systems, customer and staff portals, web apps and automations.' },
      { q: 'How long does it take?', a: 'It depends on scope. We confirm a timeline after the requirement discussion.' },
      { q: 'How much does it cost?', a: 'It depends on features and scale. We share a quote after understanding your needs.' },
      { q: 'Do you support the software after launch?', a: 'Yes, the support scope is agreed with each client.' },
      { q: 'Can it connect with tools we already use?', a: 'Often yes. We check the integrations during the requirement discussion.' },
    ],
    service: { name: 'Custom Software Development', description: 'Custom business software built around your workflow, as a one-time project or subscription.' },
    whatsappText: 'Hi AGENTiX, I want to discuss custom software for my business.',
    related: { software: ['crm', 'whatsapp-ai-agent'], industries: ['manufacturing', 'logistics', 'education'], locations: ['gurugram', 'noida'] },
  },

  crm: {
    slug: 'crm',
    name: 'CRM Software',
    meta: {
      title: 'CRM & Lead Management Software in India | AGENTiX',
      description: 'Keep leads, follow-ups and customers in one CRM instead of scattered Excel sheets. Built to your sales process. Book a free demo.',
    },
    h1: 'CRM and Lead Management Software',
    body: 'Leads often sit in Excel files, phones and ad portals. Our CRM keeps them in one place with pipeline stages, Hot, Warm and Cold sorting, reminders and follow-ups, so your team knows whom to contact next. It can be adapted to your sales process.',
    faqs: [
      { q: 'Can it replace Excel or Google Sheets tracking?', a: 'Yes, leads, status and follow-ups are managed in one system.' },
      { q: 'Can follow-ups be automatic?', a: 'Yes, follow-up messages and reminders can be set up.' },
      { q: 'Is it suitable for a small team?', a: 'Yes, it is set up according to your team and process.' },
      { q: 'Can it be customised?', a: 'Yes, fields, stages and reports can be adapted.' },
      { q: 'Can I see a demo?', a: 'Yes, book a free consultation.' },
    ],
    service: { name: 'CRM and Lead Management Software', description: 'CRM to manage leads, follow-ups and customers in one place.' },
    whatsappText: 'Hi AGENTiX, I want to know more about your CRM software.',
    related: { software: ['whatsapp-ai-agent', 'gym-management'], industries: ['real-estate', 'education', 'retail-ecommerce'], locations: ['west-delhi', 'gurugram'] },
  },

  'whatsapp-ai-agent': {
    slug: 'whatsapp-ai-agent',
    name: 'WhatsApp AI Agent',
    meta: {
      title: 'WhatsApp AI Agent for Business in India | AGENTiX',
      description: 'An AI agent that replies to WhatsApp enquiries, collects details, qualifies leads and helps book appointments. Book a free demo.',
    },
    h1: 'WhatsApp AI Agent for Business Enquiries',
    body: 'The agent replies to customer messages, asks the right questions, records details in the CRM and hands serious enquiries to your team. It can reply outside office hours and be set up for Hindi and English.',
    faqs: [
      { q: 'What is a WhatsApp AI agent?', a: 'Software that answers customer messages and collects enquiry details.' },
      { q: 'Can it reply after office hours?', a: 'Yes, it can be set up to do so.' },
      { q: 'Can my team take over a chat?', a: 'Yes, your team handles serious and complex enquiries.' },
      { q: 'Does it work in Hindi?', a: 'It can be set up for Hindi and English.' },
      { q: 'What is needed to start?', a: 'A business WhatsApp number and your business information. We guide the setup.' },
    ],
    service: { name: 'WhatsApp AI Agent', description: 'AI agent that replies to WhatsApp enquiries, collects details, qualifies leads and helps book appointments.' },
    whatsappText: 'Hi AGENTiX, I want to know more about your WhatsApp AI agent.',
    related: { software: ['crm', 'ai-voice-agent'], industries: ['healthcare', 'education', 'real-estate'], locations: ['dwarka', 'west-delhi'] },
  },

  'ai-voice-agent': {
    slug: 'ai-voice-agent',
    name: 'AI Voice Agent',
    meta: {
      title: 'AI Voice Calling Agent in India | AGENTiX',
      description: 'AI voice agent to call new leads, answer customer calls and pass important cases to your team. Book a free demo.',
    },
    h1: 'AI Voice Calling Agent',
    body: 'Missed calls and late callbacks cost enquiries. Our voice agent can call new leads, answer incoming calls, note the details and send important cases to your team. It is part of the plan that includes the Voice Agent.',
    faqs: [
      { q: 'What can the voice agent do?', a: 'Call leads, answer calls, note details and hand over to your team.' },
      { q: 'Will it replace my staff?', a: 'No, it handles routine calls so staff can focus on serious ones.' },
      { q: 'Which languages are supported?', a: 'We confirm the languages for your use case during the demo.' },
      { q: 'Is it included in every plan?', a: 'No, it is part of the Voice Agent plan.' },
      { q: 'Can I hear it before buying?', a: 'Ask for it during your free consultation.' },
    ],
    service: { name: 'AI Voice Calling Agent', description: 'AI voice agent that calls new leads, answers customer calls and passes important cases to your team.' },
    whatsappText: 'Hi AGENTiX, I want to know more about your AI voice agent.',
    related: { software: ['whatsapp-ai-agent', 'crm'], industries: ['healthcare', 'real-estate', 'logistics'], locations: ['dwarka', 'noida'] },
  },

  'hospital-management': {
    slug: 'hospital-management',
    name: 'Hospital Management Software',
    meta: {
      title: 'Hospital & Clinic Management Software | AGENTiX',
      description: 'We build hospital and clinic software for OPD, patient records, appointments, pharmacy and billing. Serving all India.',
    },
    h1: 'Hospital and Clinic Management Software',
    body: 'We build systems that connect registration, appointments, OPD, patient records, pharmacy and billing, shaped around how your hospital or clinic works.',
    faqs: [
      { q: 'Which modules can be built?', a: 'Registration, appointments, OPD, records, pharmacy, billing and reports.' },
      { q: 'Is it for small clinics too?', a: 'Yes, scope is adjusted to your size.' },
      { q: 'Can patients get reminders?', a: 'Reminders can be included in the scope.' },
      { q: 'How is patient data protected?', a: 'Access controls and data terms are agreed before the build.' },
    ],
    service: { name: 'Hospital and Clinic Management Software', description: 'Software connecting registration, appointments, OPD, patient records, pharmacy and billing for hospitals and clinics.' },
    whatsappText: 'Hi AGENTiX, I want to know about hospital management software.',
    related: { software: ['custom-software-development', 'whatsapp-ai-agent'], industries: ['healthcare'], locations: ['dwarka', 'west-delhi'] },
  },

  'property-management': {
    slug: 'property-management',
    name: 'Property & Hotel Management Software',
    meta: {
      title: 'Property & Hotel Management Software | AGENTiX',
      description: 'Reservations, billing, housekeeping and owner access for serviced apartments and hospitality businesses. Book a demo.',
    },
    h1: 'Property and Hotel Management Software',
    body: 'Manage reservations, billing, housekeeping, staff tasks and owner access from one platform, adapted for serviced apartments and hospitality businesses.',
    faqs: [
      { q: 'Who is it for?', a: 'Serviced apartments, hotels and property operators.' },
      { q: 'Can multiple properties be managed?', a: 'Yes, it can be set up for multiple properties.' },
      { q: 'Can owners get their own view?', a: 'An owner portal can be included.' },
      { q: 'Can it be customised?', a: 'Yes, according to your operations.' },
    ],
    service: { name: 'Property and Hotel Management Software', description: 'Reservations, billing, housekeeping, staff tasks and owner access for serviced apartments and hospitality businesses.' },
    whatsappText: 'Hi AGENTiX, I want to know about property management software.',
    related: { software: ['crm', 'custom-software-development'], industries: ['hospitality', 'real-estate'], locations: ['gurugram', 'dwarka'] },
  },

  'gym-management': {
    slug: 'gym-management',
    name: 'Gym Management Software',
    meta: {
      title: 'Gym Management Software & CRM | AGENTiX',
      description: 'Memberships, renewals, WhatsApp reminders, check-ins and leads in one gym management system. Book a free demo.',
    },
    h1: 'Gym Management Software',
    body: 'Track members, renewals, payments and check-ins, send WhatsApp reminders and follow up new enquiries from one system.',
    faqs: [
      { q: 'Can it remind members about renewals?', a: 'Yes, through WhatsApp reminders.' },
      { q: 'Can it track new enquiries?', a: 'Yes, leads can be managed in the same system.' },
      { q: 'Is it easy to use on a phone?', a: 'It can be designed for mobile-first use.' },
      { q: 'Can it be customised for my gym?', a: 'Yes.' },
    ],
    service: { name: 'Gym Management Software', description: 'Members, renewals, payments, check-ins, WhatsApp reminders and lead follow-up in one system.' },
    whatsappText: 'Hi AGENTiX, I want to know about gym management software.',
    related: { software: ['crm', 'whatsapp-ai-agent'], industries: ['retail-ecommerce'], locations: ['west-delhi', 'dwarka'] },
  },
}

// Add the shared breadcrumb + path to each entry.
for (const p of Object.values(SOFTWARE_PAGES)) {
  p.path = `/software/${p.slug}`
  p.breadcrumb = [HOME, { name: p.name, path: p.path }]
}

export const SOFTWARE_LIST = Object.values(SOFTWARE_PAGES)
export const getSoftwarePage = (slug) => (Object.prototype.hasOwnProperty.call(SOFTWARE_PAGES, slug) ? SOFTWARE_PAGES[slug] : undefined)

// /software hub page.
export const softwareIndex = {
  path: '/software',
  meta: {
    title: 'Software for Your Business | AGENTiX',
    description: 'CRM, WhatsApp and voice AI agents, and custom software for hospitals, hotels, gyms and more. Subscription or one-time projects from Dwarka, Delhi.',
  },
  h1: 'Software and AI Agents Built Around Your Business',
  intro: 'Choose a ready subscription or a custom build. Each page below explains what the software does and how to get started.',
  breadcrumb: [HOME, { name: 'Software', path: '/software' }],
}
