// Sales Automation detail page. Honest scope only: no result figures, clients or prices.

export default {
  slug: 'sales-automation',
  heroImage: '/images/hero-sales-automation.webp',
  meta: {
    title: 'Sales Automation Software with AI Agents | AGENTiX',
    description: 'Capture leads, qualify them on WhatsApp and call, and never miss a follow-up. Sales automation by AGENTiX, Dwarka, Delhi. Book a free demo.',
  },
  hero: {
    eyebrow: 'Sales Automation',
    heading: 'Sales Automation for Teams That Lose Leads to Late Follow-Up',
    body: 'AI agents reply to new enquiries, ask your qualifying questions and put every lead in one CRM with a next follow-up date. Your salespeople spend their time on calls and closing.',
    ctas: [
      { label: 'Book a Free Demo', to: '/book-a-demo', primary: true },
      { label: 'See the WhatsApp CRM', to: '/software/crm', primary: false },
    ],
  },
  quickAnswer: {
    heading: 'What is sales automation?',
    text: 'Sales automation is software that handles the repeated steps between an enquiry and a sale: first reply, qualifying questions, lead assignment, reminders and meeting booking. It suits Indian sales teams that get daily enquiries from WhatsApp, calls, ads and a website. AGENTiX builds sales automation that connects those sources to one CRM, while your salespeople still do the talking, negotiating and closing.',
    more: 'Most teams start with the [WhatsApp CRM for lead management](/software/crm) and add a [WhatsApp AI agent for first replies](/software/whatsapp-ai-agent) once the pipeline stages are settled.',
  },
  capabilities: {
    eyebrow: 'What We Build',
    heading: 'What can be automated in a sales process?',
    items: [
      { name: 'Lead Capture', image: '/images/omnichannel.webp', icon: 'send',
        desc: 'New enquiries from WhatsApp, Meta ads, Google, website forms and Excel sheets arrive in one lead list. Nobody has to copy a name and number from one screen to another.',
        points: ['One list for every source', 'Source saved on each lead', 'Excel or Google Sheet import', 'Repeat enquiries easier to spot'] },
      { name: 'Lead Qualification', image: '/images/lead-scoring.webp', icon: 'target',
        desc: 'An AI agent asks the questions you choose, such as need, budget, location and timing. The CRM then marks the lead hot, warm or cold by rules your sales head has agreed.',
        points: ['Your own qualifying questions', 'Hot, warm and cold tags', 'Hindi and English chats', 'Handover to a salesperson'] },
      { name: 'Follow-Up', image: '/images/workflow-automation.webp', icon: 'workflow',
        desc: 'Every lead carries a next follow-up date and an owner. The CRM reminds the owner, and approved WhatsApp templates can go to customers who agreed to receive messages.',
        points: ['Next action on every lead', 'Reminders to the lead owner', 'Approved WhatsApp templates', 'List of leads with no owner'] },
      { name: 'Meeting Booking', image: '/images/scheduling.webp', icon: 'calendar',
        desc: 'The agent offers open slots from a connected calendar and books a call, demo or site visit. The salesperson receives the lead details before the meeting.',
        points: ['Slots from your calendar', 'Confirmation to the customer', 'Reminder before the meeting', 'Notes ready for the salesperson'] },
      { name: 'Pipeline Reports', image: '/images/analytics-bi.webp', icon: 'analytics',
        desc: 'Sales reports show new leads, follow-ups due today, and deals won or lost by source and by team member. The owner sees where leads stop moving.',
        points: ['Pipeline by stage', 'Won and lost by source', 'Follow-ups due and overdue', 'View by team member'] },
    ],
  },
  signature: {
    type: 'calculator',
    eyebrow: 'Follow-Up Gap Calculator',
    heading: 'How much enquiry value goes without a follow-up?',
    body: 'Enter your own numbers. The calculator only multiplies them. It does not assume any improvement from software.',
    note: 'This is arithmetic on the numbers you enter, not a forecast or a promise of results.',
    inputs: [
      { key: 'leads', label: 'Enquiries per month', min: 10, max: 5000, step: 10, default: 300 },
      { key: 'missed', label: 'Enquiries that get no proper follow-up', min: 0, max: 100, step: 5, default: 20, unit: '%' },
      { key: 'close', label: 'Your usual enquiry-to-sale rate', min: 1, max: 50, step: 1, default: 5, unit: '%' },
      { key: 'deal', label: 'Average sale value', min: 1000, max: 500000, step: 1000, default: 25000, prefix: '₹' },
    ],
    outputs: [
      { key: 'count', label: 'Enquiries without follow-up / month', compute: (v) => v.leads * v.missed / 100 },
      { key: 'value', label: 'Sale value at your usual rate / month', prefix: '₹', compute: (v) => v.leads * v.missed / 100 * v.close / 100 * v.deal },
    ],
  },
  process: {
    eyebrow: 'The Workflow',
    heading: 'How does a lead move through the system?',
    steps: [
      { no: '01', title: 'Enquiry arrives', text: 'A customer writes on WhatsApp, calls, fills a form or clicks an ad.' },
      { no: '02', title: 'Agent replies', text: 'The AI agent answers common questions and asks your qualifying questions.' },
      { no: '03', title: 'CRM saves the lead', text: 'The CRM stores the chat, source, answers and a hot, warm or cold tag.' },
      { no: '04', title: 'Owner is assigned', text: 'The lead goes to a salesperson by your rules, such as area or product.' },
      { no: '05', title: 'Follow-up runs', text: 'The salesperson gets reminders until the lead is won, lost or parked.' },
      { no: '06', title: 'Owner reviews', text: 'Reports show which sources and stages need attention.' },
    ],
  },
  integrations: {
    eyebrow: 'Connections',
    heading: 'What can sales automation connect to?',
    body: 'These are examples. Each connection depends on the tool’s API and your account access, and we check it before giving a quote.',
    tools: ['WhatsApp Business API', 'Instagram', 'Meta lead ads', 'Google', 'Website forms', 'Shopify', 'Google Calendar', 'Excel / Google Sheets'],
  },
  compare: {
    eyebrow: 'Side by Side',
    heading: 'Automated follow-up or a manual sales process?',
    cols: ['Step', 'With automation', 'By hand'],
    rows: [
      { cap: 'First reply', ai: 'Sent by the agent, including after hours', traditional: 'Waits until someone is free' },
      { cap: 'Lead record', ai: 'Saved with chat and source', traditional: 'Copied into a sheet or a phone' },
      { cap: 'Qualification', ai: 'Same questions every time', traditional: 'Depends on who answers' },
      { cap: 'Follow-up', ai: 'Reminder to a named owner', traditional: 'Depends on memory' },
      { cap: 'Negotiation', ai: 'Stays with your salesperson', traditional: 'Stays with your salesperson' },
    ],
  },
  scope: {
    eyebrow: 'Before You Start',
    heading: 'What sales automation needs, and where it stops',
    items: [
      { title: 'What it needs from you', points: ['Your sales stages and qualifying questions', 'A business number for WhatsApp', 'One person who owns the CRM', 'Your existing lead sheet, if you have one'] },
      { title: 'What stays with a person', points: ['Pricing, discounts and negotiation', 'Complaints and sensitive chats', 'The decision to drop a lead', 'Checking agent chats in the first weeks'] },
      { title: 'Where it does not help', points: ['It cannot fix a shortage of enquiries', 'It cannot message people who never agreed to hear from you', 'A few enquiries a week can stay in a spreadsheet'] },
    ],
    work: 'Related work: AGENTiX runs its own live product, a WhatsApp and Instagram agent with a hot, warm and cold lead board. AGENTiX has also built a WhatsApp lead dashboard for a gym chain, which is a prototype. See [the AGENTiX WhatsApp and Instagram agent](/case-studies/agentix-whatsapp-crm) and [the gym lead dashboard prototype](/case-studies/gym-whatsapp-crm).',
  },
  faq: {
    heading: 'Sales Automation: Common Questions',
    items: [
      { q: 'What does sales automation actually do?', a: 'Sales automation replies to new enquiries, asks qualifying questions, saves each lead in a CRM, assigns it to a salesperson and reminds that person to follow up. Salespeople still handle calls, pricing and closing.' },
      { q: 'Will sales automation replace my sales team?', a: 'No. Sales automation takes over data entry, first replies and reminders. A salesperson can take over any chat at any time, and negotiation stays with your team.' },
      { q: 'Can AGENTiX connect to the CRM we already use?', a: 'Often yes, if your CRM has an API and your plan allows access to it. AGENTiX checks this in the requirement discussion. If you have no CRM, AGENTiX can set up its own WhatsApp CRM.' },
      { q: 'How is a lead marked hot, warm or cold?', a: 'You decide the rules. For example, a lead with a clear need, a matching budget and a near date can be marked hot. The agent collects the answers, the CRM applies the tag, and your team can change it.' },
      { q: 'How long does sales automation take to set up?', a: 'Setup time depends on the number of lead sources, questions and integrations. AGENTiX gives a time estimate after the free consultation, once the scope is clear.' },
      { q: 'What does sales automation cost?', a: 'The cost depends on scope: the number of users, channels and integrations. AGENTiX shares a quote after a free consultation and does not publish a fixed price.' },
    ],
  },
  cta: {
    heading: 'Show Us How Leads Reach You Today',
    body: 'In a free consultation we go through your lead sources and follow-up steps, and tell you what to automate first.',
    ctas: [
      { label: 'Book a Free Demo', to: '/book-a-demo', primary: true },
      { label: 'Contact AGENTiX', to: '/contact', primary: false },
    ],
  },
}
