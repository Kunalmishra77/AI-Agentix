// Blog (content file C-12, copied verbatim). Keyed by slug.
// Exposes per post: meta {title,description}, h1, breadcrumbName?, cardText?, author, datePublished, dateModified,
// breadcrumb [{name,path}], faqs [{q,a}] (the "Questions" section), blocks (rendered body).
// Longer posts live in ./blogPosts/*.js (one default export per file, same shape).
// Block types: p, h2, ul, ol, quote, table {head, rows}. Block text supports **bold** and [label](/path) inline links; external URLs open in a new tab.
// faqs[].a must be plain text: it is also used as FAQPage JSON-LD.

import aiVoiceAgentCostRulesIndia from './blogPosts/ai-voice-agent-cost-rules-india.js'
import whatsappBusinessApiPricingIndia from './blogPosts/whatsapp-business-api-pricing-india.js'
import bestWhatsappCrmIndia from './blogPosts/best-whatsapp-crm-india.js'
import howToChooseAiAutomationCompanyDelhi from './blogPosts/how-to-choose-ai-automation-company-delhi.js'
import gymCrmWhatsappFollowUp from './blogPosts/gym-crm-whatsapp-follow-up.js'
import schoolCoachingAdmissionEnquiryFollowUp from './blogPosts/school-coaching-admission-enquiry-follow-up.js'
import whatsappCrmVsWhatsappBusinessApi from './blogPosts/whatsapp-crm-vs-whatsapp-business-api.js'
import clinicAppointmentReminderWhatsapp from './blogPosts/clinic-appointment-reminder-whatsapp.js'

const HOME = { name: 'Home', path: '/' }
const BLOG = { name: 'Blog', path: '/blog' }

export const BLOG_POSTS = {
  'clinic-appointment-reminder-whatsapp': clinicAppointmentReminderWhatsapp,
  'whatsapp-crm-vs-whatsapp-business-api': whatsappCrmVsWhatsappBusinessApi,
  'school-coaching-admission-enquiry-follow-up': schoolCoachingAdmissionEnquiryFollowUp,
  'gym-crm-whatsapp-follow-up': gymCrmWhatsappFollowUp,
  'best-whatsapp-crm-india': bestWhatsappCrmIndia,
  'whatsapp-business-api-pricing-india': whatsappBusinessApiPricingIndia,
  'ai-voice-agent-cost-rules-india': aiVoiceAgentCostRulesIndia,
  'how-to-choose-ai-automation-company-delhi': howToChooseAiAutomationCompanyDelhi,
  'whatsapp-crm-chatbot-or-ai-agent': {
    slug: 'whatsapp-crm-chatbot-or-ai-agent',
    meta: {
      title: 'WhatsApp CRM, Chatbot or AI Agent: What to Buy First?',
      description: 'Choosing between a WhatsApp CRM, chatbot and AI agent? See what each one does, who needs it and the order to set them up for your small business.',
    },
    h1: 'WhatsApp CRM, Chatbot or AI Agent: What Should a Small Business Buy First?',
    breadcrumbName: 'WhatsApp CRM, Chatbot or AI Agent',
    cardText: 'What each tool does, who needs it and the order to set them up.',
    author: 'AGENTiX Team',
    datePublished: '2026-12-24',
    dateModified: '2026-12-24',
    related: { software: ['crm', 'whatsapp-ai-agent', 'ai-voice-agent', 'whatsapp-marketing'] },
    blocks: [
      { type: 'p', text: '**Quick answer:** Most small businesses should start with a WhatsApp CRM, so that no enquiry or follow-up gets lost. Add a chatbot or an AI agent when the same questions keep coming, or when customers wait too long for a reply. If you get only a few enquiries a week, a spreadsheet is enough for now.' },
      { type: 'p', text: 'A new year is a good time to fix how your business handles enquiries. The three tools sound alike, and it is easy to pay for the wrong one. This guide explains the difference in plain words.' },
      { type: 'h2', text: 'What is the difference between a WhatsApp CRM, a chatbot and an AI agent?' },
      { type: 'p', text: 'A CRM remembers, a chatbot answers from a menu, and an AI agent understands a typed question and replies from your business information.' },
      { type: 'table', head: ['Tool', 'What it does', 'Buy it when', 'It will not'], rows: [
        ['WhatsApp CRM', 'Keeps leads, chats, follow-ups and reminders in one place', 'Leads are scattered or follow-ups are missed', 'Reply to customers by itself'],
        ['Chatbot', 'Replies through fixed buttons and menus', 'Customers ask a few simple, fixed questions', 'Understand a question outside its menu'],
        ['AI agent', 'Answers typed questions, collects details, hands over to a person', 'Many different questions arrive, also after office hours', 'Handle a difficult negotiation for you'],
      ] },
      { type: 'h2', text: 'Which one do I need? A 10-minute check' },
      { type: 'p', text: 'Take your last 20 enquiries and count:' },
      { type: 'ul', items: [
        '**How many have no next follow-up date?** If it is more than a few, you need a CRM.',
        '**How many asked the same three or four things?** Timings, fees, location and availability are good work for a chatbot or an AI agent.',
        '**How many got the first reply after an hour or more?** This is where automatic replies help.',
        '**How many needed a real discussion?** Keep a person in charge of these.',
      ] },
      { type: 'h2', text: 'Why should most businesses start with the CRM?' },
      { type: 'p', text: 'Automatic replies bring more conversations into your business. If there is no one place to record them, they get lost just like before. A [WhatsApp CRM](/software/crm) gives every lead an owner, a status and a next follow-up date. Once that habit is in place, automation has somewhere to send its information. If you are comparing products, see our [comparison of WhatsApp CRM tools in India](/blog/best-whatsapp-crm-india).' },
      { type: 'h2', text: 'When is a chatbot enough, and when do you need an AI agent?' },
      { type: 'p', text: 'A chatbot is enough when customers only need to pick from a short list, such as branch timings or a price list request. A [WhatsApp AI agent](/software/whatsapp-ai-agent) suits you when people type their own questions, mix Hindi and English, or need help choosing. It can be set up for Hindi and English, and your team can take over any chat.' },
      { type: 'p', text: 'If your customers mostly call instead of typing, look at an [AI voice agent](/software/ai-voice-agent), and read [what it costs and which calling rules to check](/blog/ai-voice-agent-cost-rules-india).' },
      { type: 'h2', text: 'In what order should you set them up?' },
      { type: 'ol', items: [
        '**Week one:** put all current leads in one list and agree who follows up.',
        '**Next:** write down your 20 most common questions with the correct answers.',
        '**Then:** switch on automatic replies for those questions, and read the chats every day at first.',
        '**Later:** send offers and reminders only to customers who agreed to receive them, through [WhatsApp marketing](/software/whatsapp-marketing) with approved templates. Meta charges for these messages, so check [WhatsApp Business API pricing in India](/blog/whatsapp-business-api-pricing-india) first.',
      ] },
      { type: 'p', text: 'The weeks are only a guide. The real time depends on your team and your process.' },
    ],
    faqsHeading: 'Frequently asked questions',
    faqs: [
      { q: 'Which should a small business buy first, a WhatsApp CRM or an AI agent?', a: 'Start with the CRM if you are losing track of leads or follow-ups. Start with an AI agent only if your main problem is that enquiries wait too long for a first reply and your common answers are already written down.' },
      { q: 'Is a WhatsApp chatbot the same as an AI agent?', a: 'No. A basic chatbot follows fixed buttons and menus. An AI agent understands free-text questions, answers from your business information and passes the chat to a person when needed.' },
      { q: 'Do I need the WhatsApp Business API?', a: 'For automated replies and campaigns at scale, yes. If one person handles a few chats a day, the free WhatsApp Business app may be enough for now.' },
      { q: 'Can an AI agent replace my sales team?', a: 'No. It can answer common questions, collect details and book slots. A person should still handle negotiation, complaints and the final decision.' },
      { q: 'How much does a WhatsApp CRM or AI agent cost?', a: 'The price depends on your package and requirement. AGENTiX gives a quote after a free consultation. WhatsApp message charges from Meta are separate and depend on the type of message.' },
    ],
    closing: {
      heading: 'Not sure which one fits?',
      text: 'AGENTiX is a software and AI company in [Sector 5, Dwarka, New Delhi](/locations/dwarka), working with businesses across India. [Book a free demo](/book-a-demo) or [contact us](/contact) and tell us how enquiries reach you today.',
      readNext: [
        'Read next: [How to stop losing leads in your business](/blog/stop-losing-leads-crm-ai-software).',
        'Read next: [WhatsApp CRM vs WhatsApp Business API](/blog/whatsapp-crm-vs-whatsapp-business-api).',
      ],
    },
  },
  'stop-losing-leads-crm-ai-software': {
    slug: 'stop-losing-leads-crm-ai-software',
    meta: {
      title: 'How to Stop Losing Business Leads: CRM, AI and Software',
      description: 'A practical guide for Indian businesses: where leads get lost, what to fix first, and when to use a CRM, an AI agent or custom software.',
    },
    h1: 'How to Stop Losing Leads in Your Business',
    author: 'AGENTiX Team',
    datePublished: '2026-12-03',
    dateModified: '2026-12-03',
    related: { software: ['crm', 'whatsapp-ai-agent', 'custom-software-development'] },
    blocks: [
      { type: 'p', text: 'Most businesses work hard to get an enquiry. An ad is run, a signboard is put up, a customer is asked for a referral. Then the enquiry arrives, and the real problem begins: someone has to reply, note it down, remember it and follow up.' },
      { type: 'h2', text: 'Where leads usually get lost' },
      { type: 'ul', items: [
        '**Late replies.** The message arrives while the team is busy or the office is closed.',
        '**Scattered records.** Some leads are in a phone, some in Excel, some in an ad portal.',
        '**No next step.** A customer says "call me later" and nobody sets a reminder.',
        '**No clear owner.** Two people think the other one has replied.',
      ] },
      { type: 'h2', text: 'Check your own process in 10 minutes' },
      { type: 'p', text: 'Take the last 20 enquiries and ask:' },
      { type: 'ol', items: [
        'How long did the first reply take?',
        'How many are written in one common place?',
        'How many got a second follow-up?',
        'How many have no status at all?',
      ] },
      { type: 'p', text: 'Your answers show what to fix first.' },
      { type: 'h2', text: 'What to fix first' },
      { type: 'p', text: '**1. Agree on a reply time.** Decide how quickly every new enquiry should get an answer, and who is responsible.' },
      { type: 'p', text: '**2. Keep one list.** Every lead needs a name, source, requirement, status and next follow-up date.' },
      { type: 'p', text: '**3. Add reminders.** Follow-ups should not depend on memory.' },
      { type: 'h2', text: 'When does a CRM help?' },
      { type: 'p', text: 'A CRM is useful when more than one person handles leads, or when follow-ups are being missed. It shows who the lead is, what was discussed and what happens next. See our [CRM software](/software/crm), or [compare WhatsApp CRM tools in India](/blog/best-whatsapp-crm-india).' },
      { type: 'h2', text: 'When does an AI agent help?' },
      { type: 'p', text: 'If many enquiries ask the same questions, or arrive outside office hours, an AI agent can reply, collect details and pass serious customers to your team. It does not replace your salesperson. It prepares the conversation. See our [WhatsApp AI agent](/software/whatsapp-ai-agent).' },
      { type: 'h2', text: 'When do you need custom software?' },
      { type: 'p', text: 'When your process has its own steps, approvals or reports that ready tools cannot handle, [custom software](/software/custom-software-development) can be built around the way you already work. It can be a one-time project or a subscription, depending on the requirement. Before you hire anyone, use this [checklist for choosing an AI automation company](/blog/how-to-choose-ai-automation-company-delhi).' },
    ],
    faqsHeading: 'Questions',
    faqs: [
      { q: 'Do I need all three at once?', a: 'No. Start with the biggest leak.' },
      { q: 'Will software guarantee more sales?', a: 'No. It helps you respond and follow up properly. Your offer and your team still matter.' },
      { q: 'Is this only for large companies?', a: 'No. A small team often feels missed follow-ups the most.' },
    ],
    closing: {
      heading: 'Talk to us',
      text: 'AGENTiX is a software company in [Dwarka, New Delhi](/locations/dwarka), working with businesses across India. [Book a free consultation](/book-a-demo) or message us on WhatsApp at [+91 92171 67347](https://wa.me/919217167347).',
      readNext: 'Read next: [WhatsApp CRM, chatbot or AI agent: what to buy first](/blog/whatsapp-crm-chatbot-or-ai-agent).',
    },
  },
}

for (const p of Object.values(BLOG_POSTS)) {
  p.path = `/blog/${p.slug}`
  p.breadcrumb = [HOME, BLOG, { name: p.breadcrumbName || p.h1, path: p.path }]
}

// Newest first (the /blog "Latest articles" list).
export const BLOG_LIST = Object.values(BLOG_POSTS).sort((a, b) => b.datePublished.localeCompare(a.datePublished))
export const getBlogPost = (slug) => (Object.prototype.hasOwnProperty.call(BLOG_POSTS, slug) ? BLOG_POSTS[slug] : undefined)

// Plain meanings of the words used in the guides, shown under the post list.
export const blogTerms = {
  heading: 'Words used in these guides',
  items: [
    { term: 'WhatsApp CRM', to: '/software/crm', text: 'One list of every lead, with the chat, the owner and the next follow-up date.' },
    { term: 'WhatsApp AI agent', to: '/software/whatsapp-ai-agent', text: 'Answers typed questions from your business information, in Hindi or English, and hands over to a person.' },
    { term: 'AI voice agent', to: '/software/ai-voice-agent', text: 'Answers and makes phone calls, books appointments and sends your team a summary.' },
    { term: 'WhatsApp Business Platform', to: '/blog/whatsapp-business-api-pricing-india', text: 'Meta\u2019s service for businesses that use WhatsApp through software, often called the WhatsApp API.' },
  ],
}

export const blogIndex = {
  path: '/blog',
  meta: {
    title: 'AGENTiX Blog: WhatsApp CRM and AI Guides',
    description: 'Practical guides on WhatsApp CRM, AI agents and automation for Indian businesses, from the AGENTiX team in Dwarka, Delhi.',
  },
  h1: 'AGENTiX Blog',
  intro: 'Practical guides on leads, follow-ups, CRM, AI agents and custom software for Indian businesses.',
  breadcrumb: [HOME, BLOG],
}
