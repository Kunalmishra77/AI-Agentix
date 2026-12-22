// Blog (content file C-12, copied verbatim). Keyed by slug.
// Exposes per post: meta {title,description}, h1, author, datePublished, dateModified,
// breadcrumb [{name,path}], faqs [{q,a}] (the "Questions" section), blocks (rendered body).
// Block text supports **bold** and [label](/path) inline links.

const HOME = { name: 'Home', path: '/' }
const BLOG = { name: 'Blog', path: '/blog' }

export const BLOG_POSTS = {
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
      { type: 'p', text: 'A CRM is useful when more than one person handles leads, or when follow-ups are being missed. It shows who the lead is, what was discussed and what happens next. See our [CRM software](/software/crm).' },
      { type: 'h2', text: 'When does an AI agent help?' },
      { type: 'p', text: 'If many enquiries ask the same questions, or arrive outside office hours, an AI agent can reply, collect details and pass serious customers to your team. It does not replace your salesperson. It prepares the conversation. See our [WhatsApp AI agent](/software/whatsapp-ai-agent).' },
      { type: 'h2', text: 'When do you need custom software?' },
      { type: 'p', text: 'When your process has its own steps, approvals or reports that ready tools cannot handle, [custom software](/software/custom-software-development) can be built around the way you already work. It can be a one-time project or a subscription, depending on the requirement.' },
    ],
    faqsHeading: 'Questions',
    faqs: [
      { q: 'Do I need all three at once?', a: 'No. Start with the biggest leak.' },
      { q: 'Will software guarantee more sales?', a: 'No. It helps you respond and follow up properly. Your offer and your team still matter.' },
      { q: 'Is this only for large companies?', a: 'No. A small team often feels missed follow-ups the most.' },
    ],
    closing: {
      heading: 'Talk to us',
      text: 'AGENTiX is a software company in Dwarka, New Delhi, working with businesses across India. [Book a free consultation](/book-a-demo) or message us on WhatsApp at [+91 92171 67347](https://wa.me/919217167347).',
    },
  },
}

for (const p of Object.values(BLOG_POSTS)) {
  p.path = `/blog/${p.slug}`
  p.breadcrumb = [HOME, BLOG, { name: p.h1, path: p.path }]
}

export const BLOG_LIST = Object.values(BLOG_POSTS)
export const getBlogPost = (slug) => (Object.prototype.hasOwnProperty.call(BLOG_POSTS, slug) ? BLOG_POSTS[slug] : undefined)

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
