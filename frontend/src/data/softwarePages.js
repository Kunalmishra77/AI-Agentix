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
    related: { software: ['crm', 'whatsapp-ai-agent'], industries: ['manufacturing', 'logistics', 'education'], locations: ['dwarka', 'gurugram'] },
  },

  crm: {
    slug: 'crm',
    name: 'WhatsApp CRM',
    meta: {
      title: 'WhatsApp CRM & Lead Management Software India | AGENTiX',
      description: 'A CRM that keeps WhatsApp leads, follow-ups and reminders in one place instead of Excel and phones. For Indian sales teams. Book a free demo with AGENTiX.',
    },
    h1: 'WhatsApp CRM and Lead Management Software',
    quickAnswer: 'A WhatsApp CRM keeps every lead, chat, follow-up and reminder in one system instead of Excel sheets and personal phones. Your team sees who to call next, what was said last and which leads are hot, warm or cold.',
    sections: [
      { h2: 'The mess it replaces', text: 'Leads arrive in Excel sheets, personal phone contacts, ad portals and WhatsApp chats. When they sit in different places, follow-ups get missed and nobody knows who spoke to a customer last. The CRM puts every lead in one list that the whole team can see.' },
      { h2: 'Pipeline stages and hot, warm and cold tags', text: 'Each lead moves through the stages you choose, such as New, Contacted, Visit booked and Won. Tag leads Hot, Warm or Cold so your team calls the right people first.' },
      { h2: 'Follow-up reminders', text: 'Every lead gets a next follow-up date. The CRM reminds the person who owns the lead, and follow-up messages can go out on WhatsApp using approved templates.' },
      { h2: 'WhatsApp inside the CRM', text: 'The chat with a lead sits next to their details, so anyone in the team can read what was said last before they call.' },
      { h2: 'Leads from Meta, Google and Shopify in one place', text: 'Leads from Meta ads, Google and Shopify can come straight into the CRM, so nobody has to copy them by hand from one screen to another.' },
      { h2: 'Reports your owner reads', text: 'Simple reports show new leads, follow-ups due today, and leads won or lost, by source and by team member.' },
      { h2: 'Who it suits', text: 'Sales teams that get enquiries every day on WhatsApp, calls and ads: real estate, coaching and education, clinics, showrooms and service businesses. If you get only a few enquiries a week, a spreadsheet and a phone may be enough.' },
      { h2: 'How we set it up', steps: ['We import your existing Excel or Google Sheet', 'We map your sales stages and tags', 'We train your team on their own logins', 'We review how it is going with you in week 1'] },
    ],
    compare: {
      heading: 'Excel, a general CRM, a WhatsApp-first CRM or a custom build?',
      cols: ['Option', 'Good for', 'Not good for', 'Effort to start'],
      rows: [
        ['Excel or Google Sheets', 'One person with a handful of leads', 'Teams, reminders and chat history', 'Low'],
        ['General CRM', 'Sales teams that mostly work on email and calls', 'Chats that start on WhatsApp, without add-ons', 'Medium'],
        ['WhatsApp-first CRM', 'Teams whose enquiries arrive on WhatsApp', 'Very complex, multi-department processes', 'Low to medium'],
        ['Custom build', 'A unique process or many integrations', 'A quick start or a small budget', 'High'],
      ],
    },
    price: 'The price depends on your package and requirement. You get a quote in a free consultation.',
    faqs: [
      { q: 'What is a CRM for small business?', a: 'It is software that stores your customers and leads, tracks every conversation and reminds your team to follow up.' },
      { q: 'Why a WhatsApp CRM?', a: 'Most Indian customers enquire on WhatsApp. A WhatsApp CRM keeps those chats and the follow-up in one place.' },
      { q: 'Can I import my Excel sheet?', a: 'Yes. We import your leads and map them to your stages.' },
      { q: 'Can it take leads from Meta ads and Google?', a: 'Yes. Leads from Meta, Google and Shopify can come into the CRM.' },
      { q: 'Can my whole team use it?', a: 'Yes, with their own logins. The number of users depends on your package.' },
      { q: 'Do you offer a demo?', a: 'Yes, a free demo. Book it at ai-agentix.com/book-a-demo.' },
    ],
    service: { name: 'WhatsApp CRM and Lead Management Software', description: 'A CRM that keeps WhatsApp leads, chats, follow-ups and reminders in one place for Indian sales teams.' },
    whatsappText: 'Hi AGENTiX, I want to know more about your WhatsApp CRM.',
    related: { software: ['whatsapp-ai-agent', 'whatsapp-marketing'], industries: ['real-estate', 'education', 'retail-ecommerce'], locations: ['dwarka', 'west-delhi'] },
  },

  'whatsapp-ai-agent': {
    slug: 'whatsapp-ai-agent',
    name: 'WhatsApp AI Agent',
    meta: {
      title: 'WhatsApp AI Agent for Business in India | AGENTiX',
      description: 'An AI agent that answers WhatsApp enquiries, collects details and hands serious leads to your team. Hindi and English. Book a free demo with AGENTiX.',
    },
    h1: 'WhatsApp AI Agent for Business in India',
    quickAnswer: 'A WhatsApp AI agent replies to customer messages on your business WhatsApp number, asks the questions you would ask, saves the answers in your CRM and passes serious enquiries to your team. It can be set up for Hindi and English.',
    sections: [
      { h2: 'What it does', bullets: ['Replies to common questions such as timings, fees, location and availability', 'Collects name, need and budget before your team calls', 'Books appointment slots through calendar bookings', 'Sends follow-up reminders using approved WhatsApp templates', 'Hands over to a person at any time; your team sees the full chat'] },
      { h2: 'What it does not do', text: 'It does not replace a salesperson in a complicated negotiation. It can message only customers who messaged you or agreed to receive messages, as WhatsApp requires. It is built for your business questions, not as a general chatbot.' },
      { h2: 'What you need to start', text: 'A business phone number for WhatsApp, your common questions and answers, and one person in your team to review chats in the first week.' },
      { h2: 'Who it suits', text: 'Clinics, coaching centres, real estate teams, gyms and service businesses with many repeated enquiries. If you get a handful of enquiries a week, a spreadsheet and a phone may be enough.' },
    ],
    price: 'The price depends on your package and requirement. You get a quote in a free consultation.',
    faqs: [
      { q: 'What is the difference between a WhatsApp chatbot and a WhatsApp AI agent?', a: 'A basic chatbot follows fixed buttons and menus. An AI agent understands free-text questions, answers from your business information and decides when to pass the chat to a person.' },
      { q: 'Do I need the WhatsApp Business API?', a: 'For automated replies and campaigns at scale, yes. We help you set up the official WhatsApp Business API on your number.' },
      { q: 'Can customers still talk to a person?', a: 'Yes. Your team can take over any chat, and the agent can pass the chat when it is unsure.' },
      { q: 'Does it work in Hindi and Hinglish?', a: 'It can be set up for Hindi and English. Ask for a demo with your own sample questions.' },
      { q: 'How long does setup take?', a: 'It depends on your questions, number of flows and integrations. We give a time estimate after the free consultation.' },
      { q: 'What happens to the chat data?', a: 'Chats and lead details are stored in your account and stay yours.' },
    ],
    service: { name: 'WhatsApp AI Agent', description: 'AI agent that answers WhatsApp enquiries in Hindi and English, collects details and hands serious leads to your team.' },
    whatsappText: 'Hi AGENTiX, I want to know more about your WhatsApp AI agent.',
    related: { software: ['crm', 'ai-voice-agent'], industries: ['healthcare', 'education', 'real-estate'], locations: ['dwarka', 'west-delhi'] },
  },

  'ai-voice-agent': {
    slug: 'ai-voice-agent',
    name: 'AI Voice Agent',
    meta: {
      title: 'AI Voice Agent & AI Receptionist, India | AGENTiX',
      description: 'AI voice agent and AI receptionist that answers and makes calls in Hindi and English, books appointments and passes leads to your team. Free demo.',
    },
    h1: 'AI Voice Agent and AI Receptionist for Business Calls in India',
    quickAnswer: 'An AI voice agent answers or makes phone calls in Hindi and English, asks a few set questions, books appointments or collects lead details and passes the call or a summary to your team. It is best for repeated, simple calls, not for sensitive or complicated ones.',
    sections: [
      { h2: 'What it does for incoming calls (AI receptionist)', text: 'When your team is busy or the office is closed, the agent answers, greets the caller, asks the questions you set, books an appointment or notes the details, and sends your team a summary.' },
      { h2: 'New leads: it calls them quickly', text: 'When a new enquiry comes in from your website or ads, the agent can call the lead soon after, ask a few questions and hand the details to your team.' },
      { h2: 'Appointment booking', text: 'The agent can offer open slots from your calendar, book one for the caller and confirm it, so your front desk does not have to call back.' },
      { h2: 'What happens when the caller is confused', text: 'If the caller asks something the agent cannot handle, it transfers the call to your team or takes a message for a callback. A person can take over at any time.' },
      { h2: 'Languages', text: 'It can be set up for Hindi and English. We confirm the languages for your use case during the demo.' },
      { h2: 'Calling rules in India', note: true, text: 'In India, promotional calls and transactional or service calls follow different number series and DND rules set by TRAI. Ask us during the demo how these rules apply to the calls you want to make.' },
      { h2: 'Calling charges', text: 'Calling is billed on usage. The price depends on your package and requirement. You get a quote in a free consultation.' },
    ],
    faqs: [
      { q: 'What is an AI receptionist?', a: 'Software that answers your business calls, asks set questions, books appointments and sends your team a summary.' },
      { q: 'Does it speak Hindi?', a: 'It can be set up for Hindi and English.' },
      { q: 'Can it call new leads?', a: 'Yes. It can call a new lead soon after the enquiry comes in and hand details to your team.' },
      { q: 'Can a person take over a call?', a: 'Yes. The agent can transfer to your team when needed.' },
      { q: 'Can I hear a demo?', a: 'Yes. Book a free demo at ai-agentix.com/book-a-demo.' },
    ],
    service: { name: 'AI Voice Agent and AI Receptionist', description: 'AI voice agent that answers and makes calls in Hindi and English, books appointments and passes leads to your team.' },
    whatsappText: 'Hi AGENTiX, I want to know more about your AI voice agent.',
    related: { software: ['whatsapp-ai-agent', 'crm'], industries: ['healthcare', 'real-estate', 'hospitality'], locations: ['dwarka', 'west-delhi'] },
  },

  'instagram-automation': {
    slug: 'instagram-automation',
    name: 'Instagram Automation',
    meta: {
      title: 'Instagram DM & Comment Automation for Business | AGENTiX',
      description: 'Reply to Instagram comments and DMs automatically and send every enquiry to your CRM. Set up by AGENTiX, Dwarka, Delhi. Book a free demo.',
    },
    h1: 'Instagram DM and Comment Automation for Business',
    quickAnswer: "Instagram automation for business means replying to comments and DMs with set answers, collecting the customer's details and sending the lead to your CRM or WhatsApp. It works inside Instagram's rules and uses Meta's tools.",
    sections: [
      { h2: 'Who it is for', text: 'Businesses that get enquiries from Reels, posts and ads on Instagram, and lose some of them because nobody replies in time.' },
      { h2: 'What it does', bullets: ['Replies when someone comments a keyword on your post or Reel', 'Sends the details they asked for in a DM', 'Asks for and saves their phone number', 'Pushes the lead to your CRM', 'Hands the chat to a person in your team'] },
      { h2: 'What it does not do', text: 'No fake followers and no mass cold DMs. It replies to people who commented on your posts or messaged you.' },
      { h2: 'How setup works', steps: ['We understand what people ask you on Instagram', 'We set the keywords, replies and questions with you', 'We connect your CRM or WhatsApp', 'We test it with you before it goes live'] },
    ],
    price: 'The price depends on your package and requirement. You get a quote in a free consultation.',
    faqs: [
      { q: 'What is Instagram DM automation?', a: "Automatic replies to messages and comments, plus capturing the customer's details." },
      { q: 'Is it safe for my account?', a: "We use Meta's tools and follow Instagram's rules. We do not use fake followers or mass cold DMs." },
      { q: 'Can leads go to my CRM?', a: 'Yes.' },
      { q: 'Can a person reply too?', a: 'Yes. Your team can take over any chat.' },
      { q: 'How do I start?', a: 'Book a free demo at ai-agentix.com/book-a-demo.' },
    ],
    service: { name: 'Instagram DM and Comment Automation', description: 'Replies to Instagram comments and DMs, collects customer details and sends each enquiry to your CRM or WhatsApp.' },
    whatsappText: 'Hi AGENTiX, I want to know more about Instagram automation.',
    related: { software: ['crm', 'whatsapp-ai-agent'], industries: ['retail-ecommerce', 'education', 'real-estate'], locations: ['dwarka', 'west-delhi'] },
  },

  'whatsapp-marketing': {
    slug: 'whatsapp-marketing',
    name: 'WhatsApp Marketing',
    meta: {
      title: 'WhatsApp Marketing Software (Official API), India | AGENTiX',
      description: 'Send approved WhatsApp templates to opted-in customers through the official API, with replies landing in your CRM. By AGENTiX, Dwarka, Delhi.',
    },
    h1: 'WhatsApp Marketing Through the Official API',
    quickAnswer: 'WhatsApp marketing sends Meta-approved message templates (offers, reminders, updates) to customers who agreed to hear from you, and tracks replies in your CRM. Meta charges per marketing message, so a good list matters more than a big list.',
    sections: [
      { h2: 'Opt-in first', text: 'Messages go only to customers who agreed to receive them, for example on a form, at checkout or in a chat. This is what WhatsApp requires, and it keeps your number in good standing.' },
      { h2: 'Template approval', text: 'Every marketing message is sent as a template that Meta reviews and approves first. We help you write templates that are clear and likely to be approved.' },
      { h2: 'Cost', text: 'Meta charges per message, and the rate depends on the type of message. Our package price depends on your requirement. You get a quote in a free consultation.' },
      { h2: 'Replies in the CRM', text: 'When a customer replies to a campaign, the chat lands in your CRM, so your team can follow up from the same place.' },
      { h2: 'What we do not do', text: 'We do not send bulk messages to bought or scraped lists.' },
    ],
    faqs: [
      { q: 'What is WhatsApp bulk marketing?', a: 'Sending the same approved message to many customers at once through the official WhatsApp Business API, instead of one by one from a phone.' },
      { q: 'Do I need customer permission?', a: 'Yes. WhatsApp requires that customers agree to receive your messages.' },
      { q: 'What are templates?', a: 'Pre-written messages that Meta reviews and approves before you can send them, such as an offer, a reminder or an update.' },
      { q: 'How are messages charged?', a: 'Meta charges per message, and the rate depends on the message type. Our own package price depends on your requirement.' },
      { q: 'Where do replies go?', a: 'Into your CRM, so your team can reply and follow up.' },
    ],
    service: { name: 'WhatsApp Marketing (Official API)', description: 'Approved WhatsApp template campaigns to opted-in customers through the official API, with replies tracked in your CRM.' },
    whatsappText: 'Hi AGENTiX, I want to know more about WhatsApp marketing.',
    related: { software: ['crm', 'whatsapp-ai-agent'], industries: ['retail-ecommerce', 'education', 'healthcare'], locations: ['dwarka', 'west-delhi'] },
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
