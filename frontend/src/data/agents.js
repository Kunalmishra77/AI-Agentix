// Agent detail pages (/technology/:slug).
// Single source of truth for flow + tech + role + desc is technology.js — we import
// the fleet roster from there and layer on page-only content (hero copy, spec card,
// quick answer, capabilities, integrations, FAQ). No telemetry, latency, accuracy or
// deployment-time claims: the spec card lists input, channels, output and handover.

import { agents as fleet } from './technology'

// key -> url slug (matches the Technology mega dropdown links)
const SLUG = {
  sales: 'sales-agent',
  support: 'support-agent',
  analytics: 'analytics-agent',
  content: 'content-agent',
  voice: 'voice-agent',
  hr: 'hr-agent',
  finance: 'finance-agent',
  document: 'document-agent',
}

// key -> search title/description (marketing DEV-CONTENT C1b, 22 Dec 2026)
const META = {
  sales: ['AI Sales Agent: Lead Qualification | AGENTiX', 'An AI sales agent that qualifies leads, follows up on WhatsApp and call, and hands serious buyers to your team. Book a free demo with AGENTiX.'],
  support: ['AI Support Agent for Customer Tickets | AGENTiX', 'An AI support agent that answers common questions, resolves tickets and escalates hard cases to your team. By AGENTiX, Dwarka, Delhi.'],
  analytics: ['AI Analytics Agent for Business Data | AGENTiX', 'An AI analytics agent that watches your business data, flags unusual changes and helps with forecasts. By AGENTiX, Dwarka, Delhi.'],
  content: ['AI Content Agent: Research and Writing | AGENTiX', 'An AI content agent that helps with research, drafts and publishing so your team spends time on review, not blank pages. By AGENTiX.'],
  voice: ['How an AI Voice Agent Works | AGENTiX', 'An AI voice agent that answers and makes calls in Hindi and English, books appointments and passes leads to your team. By AGENTiX, Delhi.'],
  hr: ['AI HR Agent for Hiring and Onboarding | AGENTiX', 'An AI HR agent that helps screen candidates, schedule interviews and handle onboarding steps. By AGENTiX, Dwarka, Delhi. Book a free demo.'],
  finance: ['AI Finance Agent: Invoicing and GST | AGENTiX', 'An AI finance agent that helps with invoicing, payment reminders and reconciliation for Indian businesses. By AGENTiX, Dwarka, Delhi.'],
  document: ['AI Document Agent for Contracts | AGENTiX', 'An AI document agent that reads contracts and business documents, pulls out key details and flags items for your review. By AGENTiX.'],
}

// key -> hero background image (from the latest Agentix designer set)
const IMAGE = {
  sales: '/images/sales-agent.webp',
  support: '/images/chat-support.webp',
  analytics: '/images/analytics-bi.webp',
  content: '/images/content-engine.webp',
  voice: '/images/voice-agent.webp',
  hr: '/images/hr-recruitment.webp',
  finance: '/images/finance-billing.webp',
  document: '/images/document-ocr.webp',
}

// Page-only content, keyed by agent key.
const EXTRAS = {
  sales: {
    headline: 'An AI sales agent that replies, qualifies and hands over.',
    quickAnswer: {
      heading: 'What is an AI sales agent?',
      text: 'An AI sales agent is software that replies to new enquiries, asks qualifying questions and records the answers in a CRM. It suits sales teams that receive more WhatsApp and website enquiries than they can answer quickly. AGENTiX builds the agent with your product facts, questions and handover rules. The agent does not negotiate price, and a salesperson can take over the chat at any time.',
      more: 'See where the agent sits in the full process on the [sales automation page](/solutions/sales-automation), or look at the [WhatsApp CRM](/software/crm) that stores the leads.',
    },
    chips: ['First reply', 'Qualifying questions', 'CRM update', 'Follow-up'],
    spec: [
      { label: 'Input', value: 'New enquiries' },
      { label: 'Channels', value: 'WhatsApp · Web · Email' },
      { label: 'Output', value: 'Tagged lead in the CRM' },
      { label: 'Handover', value: 'Your salesperson' },
    ],
    capabilities: [
      { title: 'Replies to new enquiries', desc: 'The agent answers the first message with product facts you have approved, including after office hours.' },
      { title: 'Asks your qualifying questions', desc: 'It asks about need, budget, place and timing in a natural chat, and skips a question the customer has already answered.' },
      { title: 'Applies your lead rules', desc: 'Your rules decide whether a lead is hot, warm or cold. A salesperson can change the tag.' },
      { title: 'Books the next step', desc: 'The agent offers a call, demo or visit slot from a connected calendar and confirms it with the customer.' },
      { title: 'Follows up within limits', desc: 'It sends a limited number of reminders through approved templates and stops when the customer replies or opts out.' },
    ],
    integrations: ['WhatsApp Business API', 'AGENTiX WhatsApp CRM', 'Website forms', 'Meta lead ads', 'Google Calendar', 'Zoho CRM', 'HubSpot', 'Email'],
    faq: [
      { q: 'Does an AI sales agent replace salespeople?', a: 'No. The AI sales agent handles first replies, basic questions and reminders. Salespeople do the calls, visits, pricing and closing.' },
      { q: 'What information does the AI sales agent need?', a: 'It needs your product or service details, prices you are willing to share, common questions, qualifying questions and the rules for passing a lead to a person.' },
      { q: 'Can the AI sales agent quote a price?', a: 'It can share prices you approve in advance. For discounts, custom quotes or special terms, it should pass the customer to a salesperson.' },
      { q: 'Can the agent message a list of cold contacts?', a: 'No. On WhatsApp the agent can message people who wrote to you or agreed to receive messages. AGENTiX does not send to bought or scraped lists.' },
      { q: 'How do we check the quality of its chats?', a: 'Every chat is saved with the lead. Read a sample each week, mark wrong answers and update the approved information. This matters most in the first month.' },
    ],
  },
  support: {
    headline: 'An AI support agent that answers from your content, not from guesses.',
    quickAnswer: {
      heading: 'What is an AI support agent?',
      text: 'An AI support agent is software that finds the answer to a customer’s question in your approved documents and replies in plain language. It suits businesses that answer the same order, policy or how-to questions every day. AGENTiX builds the agent, prepares the content it searches and sets the rules for escalation. Complaints, refunds and unclear questions go to a person with the full conversation.',
      more: 'If customers mostly write on WhatsApp, start with the [WhatsApp AI agent](/software/whatsapp-ai-agent). To plan several channels, see [voice and chat for front desk, sales and support](/solutions/ai-voice-chat).',
    },
    chips: ['Approved answers', 'Detail collection', 'Escalation', 'Content gaps'],
    spec: [
      { label: 'Input', value: 'Customer questions' },
      { label: 'Channels', value: 'WhatsApp · Chat · Email' },
      { label: 'Output', value: 'Answer or complete ticket' },
      { label: 'Handover', value: 'Your support team' },
    ],
    capabilities: [
      { title: 'Searches your approved content', desc: 'The agent looks through your FAQs, policies and product guides before it writes a reply.' },
      { title: 'Collects missing details', desc: 'It asks for the order number, photo or date, so your team does not have to write back for it.' },
      { title: 'Recognises what it should not handle', desc: 'Complaints, refunds, legal matters and angry customers go to a person by rule.' },
      { title: 'Passes the full conversation', desc: 'Your support person sees what was asked, what was answered and why the case was passed on.' },
      { title: 'Shows gaps in your content', desc: 'Questions without an answer are listed, so you can add them to the approved content.' },
    ],
    integrations: ['WhatsApp Business API', 'Website chat', 'Instagram DMs', 'Email', 'Freshdesk', 'Zendesk', 'Shopify', 'Your order system via API'],
    faq: [
      { q: 'How does the AI support agent avoid making things up?', a: 'The agent searches your approved content first and answers from what it finds. If there is no match, it passes the question to a person. It can still make mistakes, so review a sample of replies regularly.' },
      { q: 'Should we tell customers they are chatting with AI?', a: 'AGENTiX recommends telling them and giving a simple way to reach a person. It sets the right expectation and avoids frustration.' },
      { q: 'What content do we need to prepare?', a: 'Prepare your FAQs, return and delivery policy, product details and contact rules. Old or conflicting documents should be removed, because the agent will use whatever you approve.' },
      { q: 'Can the agent check order status?', a: 'Yes, if your store or order system has an API and the customer gives an order number. Without a connection, the agent can collect the number and pass it to your team.' },
      { q: 'Can the AI support agent work in Hindi?', a: 'Yes. AGENTiX sets up support agents for Hindi and English. Test it with real questions from your customers before going live.' },
    ],
  },
  analytics: {
    headline: 'An AI analytics agent that tells you what changed, in plain words.',
    quickAnswer: {
      heading: 'What is an AI analytics agent?',
      text: 'An AI analytics agent is software that reads business numbers from connected tools, compares them with limits you set and writes a short summary. It suits owners who receive many reports but want to know only what changed. AGENTiX builds the data connections, the calculations and the alerts. The agent points to a change in the numbers, and your team finds the reason and decides what to do.',
      more: 'For tracking internal tasks and approvals as well, see [operations automation](/solutions/operations).',
    },
    chips: ['Daily numbers', 'Your limits', 'Plain summaries', 'Alerts'],
    spec: [
      { label: 'Input', value: 'Data from your tools' },
      { label: 'Delivery', value: 'WhatsApp · Email' },
      { label: 'Output', value: 'Summary and alerts' },
      { label: 'Handover', value: 'Owner or manager' },
    ],
    capabilities: [
      { title: 'Brings numbers together', desc: 'Sales, enquiries, spend and stock from connected tools appear in one place, with the time of the last update.' },
      { title: 'Uses fixed calculations', desc: 'Totals and percentages come from normal formulas, not from the language model, so they can be checked.' },
      { title: 'Alerts on your limits', desc: 'You choose what matters, such as daily sales below a figure or ad spend above one.' },
      { title: 'Writes a short summary', desc: 'The summary says what changed and compared with which period, in simple English or Hindi.' },
      { title: 'Supports simple forecasts', desc: 'Where enough history exists, past patterns can give an expected range. It is an estimate, not a target.' },
    ],
    integrations: ['Google Analytics', 'Google Sheets', 'Excel files', 'AGENTiX WhatsApp CRM', 'Meta Ads', 'Google Ads', 'Shopify', 'Databases via API'],
    faq: [
      { q: 'Do we need a data team to use an AI analytics agent?', a: 'No. You need to know which numbers matter and where they are stored. AGENTiX sets up the connections and calculations, and one person in your business should confirm that the numbers match your records.' },
      { q: 'Can the AI get the numbers wrong?', a: 'AGENTiX uses fixed formulas for calculations and the language model only for the written summary. Wrong source data still gives a wrong report, so the data should be checked during setup.' },
      { q: 'How often will we get alerts?', a: 'You decide. Many owners prefer one daily summary and an instant alert only for a few serious limits, because too many alerts get ignored.' },
      { q: 'Can the analytics agent tell us why sales fell?', a: 'It can show which product, area or source fell the most. The reason often lies outside the data, such as a holiday or a staff problem, so a person must look into it.' },
      { q: 'Which data sources can be connected?', a: 'Tools with an API or a regular export can be connected, such as Google Sheets, a CRM, ad accounts or an online store. AGENTiX checks access before giving a quote.' },
    ],
  },
  content: {
    headline: 'An AI content agent that prepares the draft and leaves the decision to you.',
    quickAnswer: {
      heading: 'What is an AI content agent?',
      text: 'An AI content agent is software that turns a brief into an outline, a draft and captions for each platform. It suits small marketing teams and founders who know their subject but have little time to write. AGENTiX builds the agent with your brand notes, product facts and an approval step. A person must check facts, prices and claims, because AI drafts can contain mistakes.',
      more: 'To connect drafts with campaigns and lead tracking, see [marketing automation](/solutions/marketing-automation).',
    },
    chips: ['Briefs', 'Outlines', 'Drafts', 'Approval step'],
    spec: [
      { label: 'Input', value: 'Brief and product facts' },
      { label: 'Formats', value: 'Blog · Social · Email' },
      { label: 'Output', value: 'Draft for review' },
      { label: 'Handover', value: 'Your editor' },
    ],
    capabilities: [
      { title: 'Starts from a proper brief', desc: 'The brief asks for the reader, the goal, facts to use and claims to avoid, so the draft has something real to say.' },
      { title: 'Suggests an outline first', desc: 'You approve the structure before the full draft is written, which saves editing later.' },
      { title: 'Follows your brand notes', desc: 'Tone, spelling, product names and words to avoid are part of the instructions for every draft.' },
      { title: 'Adapts one idea', desc: 'An approved article can become short captions or an email, each reviewed before use.' },
      { title: 'Waits for approval', desc: 'Nothing is published until the named person approves it.' },
    ],
    integrations: ['WordPress', 'Website CMS via API', 'Instagram', 'Facebook', 'YouTube', 'Google Docs', 'Google Sheets', 'Email tools'],
    faq: [
      { q: 'Can an AI content agent publish without review?', a: 'It is technically possible, but AGENTiX recommends an approval step. AI can state a wrong fact, an old price or a claim you cannot prove, and your brand is responsible for it.' },
      { q: 'Will AI content rank on Google?', a: 'Nobody can promise that. Search engines look for helpful, original content. Drafts improve when you add your own experience, examples and correct facts.' },
      { q: 'How do you make drafts sound like our brand?', a: 'AGENTiX adds your tone notes, sample writing, product names and words to avoid. Your edits on the first few drafts show what else must be written into the notes.' },
      { q: 'Can the content agent write in Hindi?', a: 'Yes, it can prepare Hindi and English drafts. A fluent person should edit Hindi copy, because natural phrasing and spelling need care.' },
      { q: 'Can it create images or videos too?', a: 'AI images and video can be added to the workflow if you need them, with a review step. AGENTiX’s own YT-Automation tool covers script, narration, visuals and captions with human approval.' },
    ],
  },
  voice: {
    headline: 'How an AI voice agent works, from ring to CRM record.',
    quickAnswer: {
      heading: 'How does an AI voice agent work?',
      text: 'An AI voice agent works in a loop: it converts the caller’s speech to text, a language model chooses the reply or action, and a text-to-speech voice speaks it. The loop repeats until the need is met or the call is transferred. AGENTiX builds this chain for Hindi and English calls and connects it to a phone line, calendar and CRM. This page suits readers who want the technical picture.',
      more: 'For uses, setup and buying questions, go to the main page on the [AI voice agent and AI receptionist](/software/ai-voice-agent). To plan calls and chat across teams, see the [voice and chat workflow](/solutions/ai-voice-chat).',
    },
    chips: ['Speech-to-text', 'Language model', 'Text-to-speech', 'Call transfer'],
    spec: [
      { label: 'Input', value: 'Live phone call' },
      { label: 'Languages', value: 'Hindi · English' },
      { label: 'Output', value: 'Reply, action and summary' },
      { label: 'Handover', value: 'Call transfer or call-back' },
    ],
    capabilities: [
      { title: 'Hears the caller', desc: 'Speech-to-text turns the caller’s words into text while they speak. Noise, weak networks and unusual names are the common causes of error.' },
      { title: 'Knows when to speak', desc: 'The system detects a pause to decide that the caller has finished, and stops talking if the caller interrupts.' },
      { title: 'Chooses the next step', desc: 'The language model uses your call script, approved facts and limits to answer, ask a question or use a tool.' },
      { title: 'Uses connected tools', desc: 'It can check a calendar, save a lead or start a transfer. These actions follow fixed rules, not free text.' },
      { title: 'Leaves a record', desc: 'After the call, the transcript and a short summary are saved with the contact in the CRM.' },
    ],
    integrations: ['Telephony provider', 'Existing number by call forwarding', 'Google Calendar', 'AGENTiX WhatsApp CRM', 'WhatsApp follow-up', 'Your CRM via API'],
    faq: [
      { q: 'What are the main parts of an AI voice agent?', a: 'An AI voice agent has five parts: a phone connection, speech-to-text, a language model with your instructions, text-to-speech, and connections to tools such as a calendar or CRM.' },
      { q: 'Why does an AI voice agent sometimes pause before replying?', a: 'The agent has to detect that the caller has stopped, convert speech to text, choose a reply and create the voice. Each step takes a little time. Network quality and the length of the reply also matter.' },
      { q: 'Can an AI voice agent understand mixed Hindi and English?', a: 'It can handle common mixed speech, but accuracy depends on the accent, noise and words used. AGENTiX tests the agent with sample calls from your own business before it goes live.' },
      { q: 'How does call transfer work?', a: 'You set the reasons for transfer, such as a complaint or a request for a person. The agent transfers the call to your number. If nobody answers, it takes a message for a call-back.' },
      { q: 'Can we keep our existing business number?', a: 'Often yes, by forwarding calls from your number to the agent. This depends on your phone operator and plan, so AGENTiX checks it before setup.' },
      { q: 'Are calls recorded?', a: 'Recording is a choice you make. If calls are recorded or transcribed, callers should be told, and access and retention should be agreed in writing.' },
    ],
  },
  hr: {
    headline: 'An AI HR agent that handles the steps, while HR takes the decisions.',
    quickAnswer: {
      heading: 'What is an AI HR agent?',
      text: 'An AI HR agent is software that compares resumes with job criteria, schedules interviews and collects joining documents. It suits companies where a small HR team handles many applications on email and WhatsApp. AGENTiX builds the agent around the criteria HR writes for each role, and it shows the reason for every match. HR decides who is interviewed, selected or rejected.',
      more: 'If you also need leave, attendance and payroll inputs, see the [HRMS and hiring solution](/solutions/hrms-hiring).',
    },
    chips: ['Resume reading', 'Reasons shown', 'Interview slots', 'Joining documents'],
    spec: [
      { label: 'Input', value: 'Resumes and job criteria' },
      { label: 'Channels', value: 'WhatsApp · Email' },
      { label: 'Output', value: 'Reviewed list and schedule' },
      { label: 'Handover', value: 'HR decides' },
    ],
    capabilities: [
      { title: 'Reads resumes in different formats', desc: 'The agent pulls out experience, skills, location and notice period from PDF and Word files, and marks missing details.' },
      { title: 'Compares with written criteria', desc: 'Each match shows which criteria were met and which were not, so HR can agree or disagree.' },
      { title: 'Schedules interviews', desc: 'Selected candidates choose from open slots, and both sides get a reminder.' },
      { title: 'Answers candidate questions', desc: 'It answers questions on location, timing and documents from details HR has approved.' },
      { title: 'Follows the joining checklist', desc: 'New joiners get reminders for missing documents, and HR sees the pending list.' },
    ],
    integrations: ['Email inbox', 'WhatsApp Business API', 'Google Calendar', 'Google Workspace', 'Microsoft 365', 'Google Sheets', 'Your HRMS via API'],
    faq: [
      { q: 'Can the AI HR agent reject candidates by itself?', a: 'AGENTiX recommends that it should not. The agent can sort applications and show reasons, but a person should review rejections, because resumes can be misread and criteria can be too narrow.' },
      { q: 'How can we keep AI resume screening fair?', a: 'Use criteria related to the job, leave out age, gender, religion and photos, check a sample of rejected resumes and change criteria that remove good candidates. AI does not make a process fair by itself.' },
      { q: 'Can the agent contact candidates on WhatsApp?', a: 'Yes, when candidates have shared their number and agreed to be contacted for the job. The agent sends slots, reminders and document requests, and a person can take over.' },
      { q: 'Does the AI HR agent take interviews?', a: 'The usual setup does not. It schedules interviews and collects basic facts such as notice period and location. Your team conducts the interview.' },
      { q: 'What happens to candidate data after hiring closes?', a: 'You set how long resumes are kept and who can see them. AGENTiX agrees retention and deletion rules with you before the build.' },
    ],
  },
  finance: {
    headline: 'An AI finance agent that prepares entries for your accountant to check.',
    quickAnswer: {
      heading: 'What is an AI finance agent?',
      text: 'An AI finance agent is software that reads invoices, checks totals and tax, compares them with purchase orders and prepares entries for approval. It suits accounts teams in India that type many purchase bills into Tally or Excel. AGENTiX builds the reading, checking and export steps around your ledgers. The accountant confirms each entry, approves payments and files GST returns.',
      more: 'For reminders, expenses, bank matching and reports, see [finance automation for businesses](/solutions/finance-accounts).',
    },
    chips: ['Invoice reading', 'Order matching', 'Due reminders', 'GST data'],
    spec: [
      { label: 'Input', value: 'PDF · Scan · Photo' },
      { label: 'Checks', value: 'Totals, tax, purchase order' },
      { label: 'Output', value: 'Entry ready for approval' },
      { label: 'Handover', value: 'Your accountant' },
    ],
    capabilities: [
      { title: 'Reads invoice details', desc: 'The agent reads the vendor, GSTIN, invoice number, items, tax and total, and keeps the original file with the entry.' },
      { title: 'Checks the arithmetic', desc: 'Fixed rules check that items, tax and total agree, and that the same invoice number has not been entered before.' },
      { title: 'Compares with the purchase order', desc: 'Differences in rate or quantity are marked, so the buyer can explain them before payment.' },
      { title: 'Marks doubtful fields', desc: 'Fields that are unclear or do not add up are highlighted for a person to correct.' },
      { title: 'Prepares export and reminders', desc: 'Confirmed entries are exported to accounting software, and customers can receive due reminders.' },
    ],
    integrations: ['Tally', 'Zoho Books', 'QuickBooks', 'Email inbox', 'WhatsApp Business API', 'Razorpay', 'Excel / Google Sheets'],
    faq: [
      { q: 'Does an AI finance agent work with Tally?', a: 'Usually, through an integration or an import file. The right method depends on your Tally version, company setup and voucher types, so AGENTiX tests it with sample entries first.' },
      { q: 'How accurate is AI invoice reading?', a: 'Accuracy depends on the invoice. Clean PDFs are easier than faint scans or handwritten bills. AGENTiX tests with your own invoices and marks uncertain fields instead of posting them silently.' },
      { q: 'Can the agent file our GST return?', a: 'No. It can arrange invoice data and list missing or mismatched details. Your accountant or tax consultant reviews the data and files the return.' },
      { q: 'Can the finance agent make payments?', a: 'AGENTiX recommends that it only prepares a payment list. A person with authority should approve and release payments through the bank.' },
      { q: 'How is financial data protected?', a: 'Access is limited by role, and hosting and AI providers are agreed before the build. AGENTiX tells you which data goes to an outside AI service, if any.' },
    ],
  },
  document: {
    headline: 'An AI document agent that finds the points your reviewer should read first.',
    quickAnswer: {
      heading: 'What is an AI document agent?',
      text: 'An AI document agent is software that reads contracts, forms and reports, pulls out key details and marks the points on your checklist. It suits teams that review many similar documents, such as vendor contracts, agreements or applications. AGENTiX builds the agent around your document types and checklist, with a link to the source page. It does not give legal advice, and a qualified person makes the final decision.',
      more: 'To send documents through approval steps after reading, see [operations automation](/solutions/operations).',
    },
    chips: ['Key details', 'Your checklist', 'Source page link', 'Summary'],
    spec: [
      { label: 'Input', value: 'PDF · Word · Scan' },
      { label: 'Checks', value: 'Your own checklist' },
      { label: 'Output', value: 'Details, summary, marked points' },
      { label: 'Handover', value: 'Your reviewer' },
    ],
    capabilities: [
      { title: 'Reads different file types', desc: 'The agent reads PDF, Word and scanned pages. Poor scans and handwriting may need manual entry.' },
      { title: 'Pulls out key details', desc: 'Parties, dates, amounts, renewal terms and notice periods are placed in fixed fields.' },
      { title: 'Checks against your list', desc: 'It marks missing clauses or terms that differ from the checklist your team provides.' },
      { title: 'Links to the source', desc: 'Each point shows the page it came from, so the reviewer can read the original wording.' },
      { title: 'Prepares a short summary', desc: 'The summary helps a manager understand the document before reading it in full.' },
    ],
    integrations: ['Google Drive', 'Microsoft 365', 'Email inbox', 'Google Sheets', 'E-sign tools via API', 'Your document system via API'],
    faq: [
      { q: 'Can an AI document agent replace a lawyer?', a: 'No. The agent finds and arranges information so that review starts faster. A lawyer should decide what a clause means and whether you should accept it.' },
      { q: 'Which documents can the agent read?', a: 'It can read typed PDFs, Word files and clear scans. Tables, stamps and handwriting are harder. AGENTiX tests your own samples before confirming what can be read reliably.' },
      { q: 'Can the agent miss an important clause?', a: 'Yes, it can. Use it as a first pass, not as the only check. For high-value or unusual contracts, a person should read the complete document.' },
      { q: 'Can we use our own review checklist?', a: 'Yes, and you should. The agent works best when your team defines the clauses, limits and warning signs that matter for each document type.' },
      { q: 'Where are confidential documents processed?', a: 'That is agreed before the build. AGENTiX tells you where files are stored, which AI service reads them and how long they are kept.' },
    ],
  },
}

// Build the registry: merge fleet roster (name/role/desc/flow/tech/icon) with page extras.
const REGISTRY = fleet.items.reduce((acc, base) => {
  const extra = EXTRAS[base.key]
  if (!extra) return acc
  const slug = SLUG[base.key]
  acc[slug] = {
    slug,
    key: base.key,
    icon: base.icon,
    image: IMAGE[base.key],
    name: base.name,
    role: base.role,
    desc: base.desc,
    flow: base.flow,
    tech: base.tech,
    meta: {
      title: META[base.key]?.[0] || `${base.name}: ${base.role} | AGENTiX`,
      description: META[base.key]?.[1] || `${base.name}: ${base.desc}`,
    },
    ...extra,
  }
  return acc
}, {})

// Ordered list for the "rest of the fleet" navigation.
export const agentIndex = fleet.items
  .filter((b) => SLUG[b.key])
  .map((b) => ({ slug: SLUG[b.key], key: b.key, icon: b.icon, name: b.name, role: b.role }))

export function getAgentPage(slug) {
  return REGISTRY[slug] || null
}
