// Technology page content. No model-version, latency, accuracy or certification claims.
// The stack lists only tools used in AGENTiX's own project records (portfolio, Dec 2026).

export const meta = {
  title: 'AI Agents and Technology Stack | AGENTiX',
  description: 'See the AI agents AGENTiX builds: sales, support, analytics, content, voice, HR, finance and document agents for Indian businesses.',
}

export const hero = {
  eyebrow: 'Technology',
  heading: 'The AI Agents and Technology Behind AGENTiX Projects',
  body: 'What each agent does, what it is built from, and where a person stays in control. Written for owners and technical teams who want to know how it works.',
  cta: { label: 'Talk to an Engineer', to: '/contact' },
  trust: ['Works in Hindi and English', 'Person can take over', 'Access by role', 'Data terms in writing'],
  fleetTitle: 'AI agent types',
  fleetNote: 'Eight agents, each built for one kind of work',
}

export const quickAnswer = {
  heading: 'What is an AI agent, and how does AGENTiX build one?',
  text: 'An AI agent is software that reads or hears a request, decides the next step from your rules and information, and uses a tool such as a CRM or calendar to complete it. AGENTiX builds AI agents by joining a language model, your approved content, business rules and the systems you use. Each agent has a limit, and beyond that limit it hands the work to a person.',
  more: 'For ready products, see the [WhatsApp AI agent](/software/whatsapp-ai-agent) and the [AI voice agent for business calls](/software/ai-voice-agent).',
}

export const agents = {
  eyebrow: 'Agent Types',
  heading: 'Which AI agents does AGENTiX build?',
  items: [
    { key: 'sales', icon: 'target', name: 'Sales Agent', role: 'Lead Qualification & Follow-Up',
      desc: 'The sales agent replies to new enquiries, asks your qualifying questions, updates the CRM and hands interested buyers to a salesperson.',
      flow: ['Enquiry arrives from WhatsApp, a form or an ad', 'Agent replies and asks your questions', 'Answers are matched with your rules', 'CRM is updated with a hot, warm or cold tag', 'Salesperson is told, or a follow-up is set'],
      tech: ['Language model for reading and writing messages', 'Your product facts and qualifying rules', 'WhatsApp Business API for messaging', 'CRM connection to save the lead'] },
    { key: 'support', icon: 'support', name: 'Support Agent', role: 'Answers & Escalation',
      desc: 'The support agent answers repeated customer questions from your approved content and sends complaints or unclear questions to your team.',
      flow: ['Customer asks a question on chat or email', 'Agent searches your approved content', 'Agent answers if it finds a match', 'Agent asks for details if something is missing', 'Person gets the conversation if there is no match'],
      tech: ['Search over your approved documents', 'Language model that answers from what is found', 'Rules for complaints and sensitive topics', 'Helpdesk, CRM or inbox connection'] },
    { key: 'analytics', icon: 'analytics', name: 'Analytics Agent', role: 'Monitoring & Summaries',
      desc: 'The analytics agent reads numbers from your connected tools, checks them against limits you set and sends a short summary in plain language.',
      flow: ['Data is read from connected tools', 'Numbers are checked for gaps', 'Each number is compared with its limit or past range', 'Summary is written in plain language', 'Alert goes out on WhatsApp or email'],
      tech: ['Scheduled data collection', 'Fixed calculations for the numbers', 'Language model only for the written summary', 'Dashboard and alert messages'] },
    { key: 'content', icon: 'content', name: 'Content Agent', role: 'Research & Drafts',
      desc: 'The content agent prepares outlines, drafts and captions from your brief and brand notes. A person edits and approves before anything is published.',
      flow: ['Brief is submitted with facts and audience', 'Agent prepares an outline', 'Agent writes a draft in your tone', 'Person checks facts and edits', 'Approved content is scheduled'],
      tech: ['Language model guided by your brand notes', 'Source and fact fields in the brief', 'Approval step before publishing', 'Website or social account connection'] },
    { key: 'voice', icon: 'voice', name: 'Voice Agent', role: 'How AI Calls Work',
      desc: 'The voice agent turns a caller’s speech into text, decides the reply from your information and speaks it back in Hindi or English.',
      flow: ['Phone line connects the call to the agent', 'Speech is converted to text', 'Language model chooses the reply or action', 'Reply is converted to speech', 'Call is transferred or summarised in the CRM'],
      tech: ['Phone line or number from a telephony provider', 'Speech-to-text for Hindi and English', 'Language model with your call script and limits', 'Text-to-speech voice', 'Calendar and CRM connection'] },
    { key: 'hr', icon: 'hr', name: 'HR Agent', role: 'Hiring & Onboarding',
      desc: 'The HR agent compares resumes with your job criteria, schedules interviews and collects joining documents. HR takes every hiring decision.',
      flow: ['HR writes the criteria for the job', 'Agent reads each resume', 'Agent shows matches with reasons', 'HR selects candidates to interview', 'Agent fixes slots and collects documents'],
      tech: ['Document reading for resumes', 'Comparison with criteria written by HR', 'Calendar connection for interviews', 'WhatsApp or email for candidate messages'] },
    { key: 'finance', icon: 'finance', name: 'Finance Agent', role: 'Invoices & Reminders',
      desc: 'The finance agent reads invoices, compares them with purchase orders, suggests entries and sends payment reminders. Your accountant confirms and files.',
      flow: ['Invoice arrives by email, WhatsApp or upload', 'Agent reads vendor, items, tax and total', 'Agent compares it with the purchase order', 'Accountant checks marked fields and confirms', 'Entry is exported to your accounting software'],
      tech: ['OCR to read PDFs, scans and photos', 'Fixed checks for totals and tax', 'Purchase order matching rules', 'Export or API for accounting software'] },
    { key: 'document', icon: 'document', name: 'Document Agent', role: 'Reading & Review Support',
      desc: 'The document agent reads contracts and business documents, pulls out key details and marks points for a person to review.',
      flow: ['Document is uploaded as PDF, Word or scan', 'Text and tables are read', 'Key details and clauses are pulled out', 'Points on your checklist are marked', 'Reviewer checks the source page and decides'],
      tech: ['OCR for scanned pages', 'Language model for long documents', 'Your own review checklist', 'Link from each point to the source page'] },
  ],
}

export const stack = {
  eyebrow: 'The Stack',
  heading: 'What technology does AGENTiX use?',
  layers: [
    { name: 'AI', icon: 'bot', tools: ['Large language models', 'Gemini API', 'Vector search', 'Computer vision', 'OCR'] },
    { name: 'Voice', icon: 'voice', tools: ['Speech-to-text', 'Text-to-speech', 'Call transcripts', 'Call summaries'] },
    { name: 'Messaging', icon: 'integration', tools: ['WhatsApp Cloud API', 'Meta Graph API', 'Telegram Bot API', 'Email'] },
    { name: 'Data', icon: 'database', tools: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Supabase'] },
    { name: 'Backend', icon: 'workflow', tools: ['Node.js', 'Express', 'Python', 'BullMQ job queues', 'Prisma'] },
    { name: 'Screens', icon: 'code', tools: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Android'] },
    { name: 'Hosting', icon: 'server', tools: ['Docker', 'Coolify', 'Vercel', 'Kubernetes', 'Apache / cPanel'] },
  ],
}

export const integrations = {
  eyebrow: 'Integrations',
  heading: 'What can AGENTiX software connect to?',
  body: 'AGENTiX connects software through APIs, webhooks or file import and export. The names below are examples of systems to scope, not partnerships. We check your plan and access before giving a quote.',
  more: '+ More on request',
  categories: [
    { name: 'Messaging', tools: ['WhatsApp Business API', 'Instagram', 'Facebook', 'Email'] },
    { name: 'Lead sources', tools: ['Meta lead ads', 'Google', 'Shopify', 'Website forms', 'Excel sheets'] },
    { name: 'Accounts & payments', tools: ['Tally', 'Zoho Books', 'Razorpay', 'Payment links'] },
    { name: 'Office tools', tools: ['Google Workspace', 'Microsoft 365', 'Google Calendar', 'Google Sheets'] },
    { name: 'Calls', tools: ['Telephony providers', 'Call transfer', 'Call recording where allowed'] },
    { name: 'Your own software', tools: ['REST APIs', 'Webhooks', 'CSV import and export'] },
  ],
}

export const security = {
  eyebrow: 'Data & Control',
  heading: 'How is data handled in an AGENTiX project?',
  body: 'Security needs differ between a shop and a hospital. These points are discussed and written into the scope before the build.',
  items: [
    { icon: 'key', title: 'Access by role', desc: 'Each user gets a login, and the role decides which records and actions are open to that user.' },
    { icon: 'server', title: 'Hosting location', desc: 'AGENTiX tells you where the system and its data will be hosted, and agrees it with you before the build.' },
    { icon: 'eyeoff', title: 'AI providers', desc: 'If an outside AI service processes your data, AGENTiX tells you which one, what is sent and what the provider’s terms say.' },
    { icon: 'shield', title: 'DPDP Act, 2023', desc: 'Consent, purpose and retention of personal data are planned with India’s Digital Personal Data Protection Act, 2023 in mind.' },
    { icon: 'scroll', title: 'Activity records', desc: 'Important actions, such as approvals and changes, can be recorded with the user and time when the scope includes it.' },
    { icon: 'lock', title: 'Person in control', desc: 'You decide which steps an agent may complete alone and which need approval from a person.' },
  ],
}

export const faq = {
  heading: 'AI Agent Technology: Common Questions',
  items: [
    { q: 'What is the difference between an AI agent and a chatbot?', a: 'A basic chatbot follows fixed buttons and menus. An AI agent understands free text or speech, answers from your information and can take a step, such as booking a slot or updating a CRM.' },
    { q: 'How do you stop an AI agent from giving wrong answers?', a: 'No AI agent is always right. AGENTiX reduces mistakes by limiting the agent to approved content, using fixed rules for prices and calculations, testing with real questions and passing unclear cases to a person.' },
    { q: 'Which AI model does AGENTiX use?', a: 'The model depends on the work, language, cost and data rules. AGENTiX tells you which model and provider will be used before the build, and the choice can change later if a better option suits you.' },
    { q: 'Is our business data used to train AI models?', a: 'It depends on the AI provider’s terms. AGENTiX tells you which provider will process your data and what its terms say about training, so you can decide before the project starts.' },
    { q: 'Can more than one AI agent work together?', a: 'Yes. For example, a voice agent can take a call and create a lead, and the sales agent can continue on WhatsApp. Both use the same CRM record.' },
    { q: 'Who owns the software after the project?', a: 'Under the AGENTiX terms, clients own the custom code, workflows and AI configurations built for their project after full payment. AGENTiX keeps ownership of its own reusable components and platform.' },
  ],
}

export const finalCta = {
  heading: 'Want to Go Through the Technical Details?',
  body: 'Bring your use case and the systems you use. We will explain how the agent would work, what it would connect to and where it could fail.',
  cta: { label: 'Talk to an Engineer', to: '/contact' },
}
