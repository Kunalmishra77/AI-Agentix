// Solutions index content. Honest scope only: no result figures, ROI multiples or fixed timelines.

export const meta = {
  title: 'Business Automation Solutions for India | AGENTiX',
  description: 'AI automation for sales, marketing, HR, finance and operations. See which AGENTiX solution fits your team and book a free consultation in Delhi.',
}

export const hero = {
  heading: 'Business automation solutions, department by department',
  body: 'Find the solution for the problem you have: missed calls, late follow-ups, manual invoices, scattered HR records or slow approvals. AGENTiX builds each one around your workflow.',
  ctas: [
    { label: 'Book a free demo', to: '/book-a-demo', primary: true },
    { label: 'Find your solution', to: '/solutions#which-solution', primary: false },
  ],
}

// Quick answer + "which solution fits which problem" table (SolutionsFit.jsx).
export const fit = {
  answer: {
    heading: 'What automation solutions does AGENTiX build?',
    text: 'AGENTiX builds business automation for sales, marketing, HR, finance, operations, supply chain, manufacturing and hospitals. Each solution combines software, such as a CRM or a workflow, with AI agents that reply, read or remind. The solutions suit Indian businesses whose work is spread over WhatsApp, calls, Excel and Tally. Most start with one problem in one department, and add more only after the first part is used every day.',
  },
  heading: 'Which solution fits which problem?',
  intro: 'Pick the row that sounds most like your business. ',
  introNeed: 'The last column shows what you should have ready before you start.',
  cols: ['Your problem', 'Solution that fits', 'What it does', 'What you need first'],
  rows: [
    { problem: 'Leads are lost because follow-up is late', solution: 'Sales automation', to: '/solutions/sales-automation', does: 'Puts every enquiry in one CRM, qualifies it and reminds the owner', need: 'Your sales stages and qualifying questions' },
    { problem: 'Calls are missed when staff are busy or the office is closed', solution: 'AI voice agent', to: '/software/ai-voice-agent', does: 'Answers calls in Hindi and English, books or takes details', need: 'Answers to common questions and a number to transfer to' },
    { problem: 'Calls, WhatsApp and Instagram are handled by different teams', solution: 'Voice and chat workflow', to: '/solutions/ai-voice-chat', does: 'Uses one set of answers and routes each conversation to a team', need: 'A list of who handles what' },
    { problem: 'Content and campaigns are planned and posted by hand', solution: 'Marketing automation', to: '/solutions/marketing-automation', does: 'Drafts, schedules and tracks campaigns, with your approval', need: 'Brand notes and an opted-in contact list' },
    { problem: 'HR handles hiring, leave and queries on Excel and chat', solution: 'HRMS and hiring', to: '/solutions/hrms-hiring', does: 'Keeps candidates, employees, leave and payroll inputs together', need: 'Written HR policies and an employee list' },
    { problem: 'Accounts staff type invoices and chase payments', solution: 'Finance automation', to: '/solutions/finance-accounts', does: 'Reads invoices, sends reminders and prepares GST data', need: 'Sample invoices and your accountant’s time' },
    { problem: 'Approvals and tasks get stuck in chat groups', solution: 'Operations automation', to: '/solutions/operations', does: 'Moves tasks and approvals by rule and lists what is late', need: 'One process that is already followed' },
    { problem: 'Stock runs out or vendors deliver late', solution: 'Supply chain automation', to: '/solutions/supply-chain', does: 'Shows stock, raises reorder alerts and follows up vendors', need: 'A clean item list and regular stock entry' },
    { problem: 'The plant runs on registers and next-day reports', solution: 'Manufacturing automation', to: '/solutions/manufacturing', does: 'Records production, quality and maintenance by shift', need: 'Supervisors who will enter data' },
    { problem: 'Hospital departments pass paper slips', solution: 'Hospital workflow', to: '/solutions/hospital-management', does: 'Connects front desk, doctor, lab, pharmacy and billing', need: 'One lead person per department' },
    { problem: 'Your process does not match any ready software', solution: 'Custom software development', to: '/software/custom-software-development', does: 'Builds screens and rules around your own process', need: 'Time to explain the process and approve designs' },
  ],
}

export const items = [
  { name: 'Multi-channel outreach', to: '/solutions/marketing-automation', tagline: 'Campaigns with replies in one CRM',
    desc: 'Send approved campaigns on WhatsApp and email, and collect replies from chat, Instagram and calls in one CRM. Messages go only to people who agreed to receive them.',
    features: ['WhatsApp templates approved by Meta', 'Customer groups', 'Replies saved in the CRM', 'Follow-up by the lead owner'] },
  { name: 'AI lead qualification', to: '/solutions/sales-automation', tagline: 'Know which lead to call first',
    desc: 'The system asks each new enquirer your qualifying questions and tags the lead hot, warm or cold by your rules. A salesperson gets the lead with the answers.',
    features: ['Your own questions', 'Hot, warm and cold tags', 'Assignment by area or product', 'Reminders for open leads'] },
  { name: 'AI sales agent', to: '/technology/sales-agent', tagline: 'First reply and follow-up',
    desc: 'An AI sales agent replies to new enquiries on WhatsApp, collects details, books a meeting slot and hands interested buyers to your salesperson.',
    features: ['Replies after office hours', 'Hindi and English', 'Meeting booking', 'Chat summary for the salesperson'] },
  { name: 'AI support agent', to: '/technology/support-agent', tagline: 'Answers from your own content',
    desc: 'An AI support agent answers repeated questions from content you have approved. It passes complaints and unclear questions to a person with the full conversation.',
    features: ['Approved answers only', 'Handover to a person', 'Hindi and English', 'List of unanswered questions'] },
  { name: 'AI content engine', to: '/ai-studio', tagline: 'Drafts for your team to edit',
    desc: 'AI prepares outlines, drafts and captions from your brief and brand notes. Your team edits and approves, and the calendar publishes on the planned date.',
    features: ['Briefs and outlines', 'Drafts and captions', 'Approval step', 'Content calendar'] },
  { name: 'Business intelligence', to: '/technology/analytics-agent', tagline: 'One dashboard for daily numbers',
    desc: 'Bring sales, enquiry and operations numbers from your tools into one dashboard, and get an alert when a number crosses the limit you set.',
    features: ['Data from connected tools', 'Limits set by you', 'WhatsApp or email alerts', 'Weekly summary'] },
  { name: 'HR and ops automation', to: '/solutions/hrms-hiring', tagline: 'Hiring, joining and leave',
    desc: 'Sort applications by your criteria, schedule interviews, collect joining documents and manage leave in one HR system. HR takes the decisions.',
    features: ['Resume comparison with reasons', 'Interview scheduling', 'Joining checklist', 'Leave requests'] },
  { name: 'E-commerce automation', to: '/industries/retail-ecommerce', tagline: 'Product questions to order updates',
    desc: 'Answer product questions on WhatsApp and Instagram, share catalogue and payment links, and send order updates from your store data.',
    features: ['Product answers in chat', 'Catalogue and payment links', 'Order status messages', 'Follow-up reminders'] },
  { name: 'Workflow automation', to: '/solutions/operations', tagline: 'Tasks that move by themselves',
    desc: 'Give each task an owner, a due date and a next step. Approvals follow your rules, and late items appear on a daily list.',
    features: ['Approval rules', 'Document reading', 'Late task list', 'Connections through APIs or files'] },
  { name: 'AI voice agent', to: '/software/ai-voice-agent', tagline: 'Answers business calls',
    desc: 'An AI voice agent answers and makes calls in Hindi and English, asks set questions, books appointments and sends your team a summary.',
    features: ['Hindi and English calls', 'Appointment booking', 'Transfer to a person', 'Call summary in the CRM'] },
]

// The nine departments on the hero, in the order of the menu. `line` is the problem in the visitor's words.
export const departments = [
  { name: 'Sales', slug: 'sales-automation', page: 'sales automation', line: 'Leads are lost because follow-up is late.' },
  { name: 'Marketing', slug: 'marketing-automation', page: 'marketing automation', line: 'Content and campaigns are planned and posted by hand.' },
  { name: 'HR and hiring', slug: 'hrms-hiring', page: 'HRMS and hiring', line: 'Hiring, leave and staff queries run on Excel and chat.' },
  { name: 'Accounts', slug: 'finance-accounts', page: 'finance automation', line: 'Staff type invoices and chase payments.' },
  { name: 'Operations', slug: 'operations', page: 'operations automation', line: 'Approvals and tasks get stuck in chat groups.' },
  { name: 'Supply chain', slug: 'supply-chain', page: 'supply chain automation', line: 'Stock runs out, or vendors deliver late.' },
  { name: 'Calls and chat', slug: 'ai-voice-chat', page: 'voice and chat agents', line: 'Calls, WhatsApp and Instagram sit with different teams.' },
  { name: 'Factory floor', slug: 'manufacturing', page: 'manufacturing automation', line: 'The plant runs on registers and next-day reports.' },
  { name: 'Hospital', slug: 'hospital-management', page: 'hospital workflow', line: 'Departments pass paper slips.' },
]

export const process = {
  heading: 'How does a project with AGENTiX run?',
  body: 'Four steps. Scope, timeline and quote are agreed before the build starts.',
  steps: [
    { title: 'Free consultation', text: 'You show us how the work is done today. We tell you what is worth automating and what is not.' },
    { title: 'Scope and quote', text: 'We write down the workflow, screens, integrations and timeline, and share a quote for that scope.' },
    { title: 'Build and test', text: 'We build in stages, and your team tests with real examples before anything goes live.' },
    { title: 'Go live and support', text: 'We train your team, watch the first weeks closely and support the system as agreed in the contract.' },
  ],
}

// The steps inside each workflow.
export const demo = {
  heading: 'What happens inside each workflow?',
  body: 'Choose a workflow to see its steps, from the first customer message to the report.',
  flows: [
    { key: 'whatsapp', name: 'WhatsApp automation',
      summary: 'From an approved campaign to a lead in the CRM.',
      steps: ['Meta approves the template', 'Campaign goes to opted-in customers', 'Customer replies', 'AI agent answers common questions', 'Agent asks qualifying questions', 'Chat is saved in the CRM', 'Lead is assigned to a salesperson', 'Salesperson follows up'] },
    { key: 'voice', name: 'AI voice agent',
      summary: 'From a ringing phone to a summary for your team.',
      steps: ['Customer calls your number', 'Agent greets the caller', 'Caller explains the need', 'Agent asks set questions', 'Agent books or takes a message', 'Call is transferred if needed', 'Summary is saved in the CRM'] },
    { key: 'crm', name: 'CRM flow',
      summary: 'From a new lead to won or lost.',
      steps: ['Lead is created', 'Owner is assigned', 'Stage is updated', 'Follow-up date is set', 'Reminder is sent', 'Notes and chats are added', 'Lead is won or lost', 'Report is updated'] },
    { key: 'omnichannel', name: 'Multi-channel',
      summary: 'Different channels, one customer record.',
      steps: ['WhatsApp messages', 'Phone calls', 'Instagram comments and DMs', 'Website forms and chat', 'Email', 'One CRM record for the customer'] },
    { key: 'analytics', name: 'Reports',
      summary: 'From daily entries to a summary for the owner.',
      steps: ['Data comes from connected tools', 'Dashboard updates', 'Limits are checked', 'Alert is sent if a limit is crossed', 'Weekly summary goes to the owner'] },
  ],
}

export const compare = {
  heading: 'What changes when a manual process is automated?',
  cols: ['Task', 'Manual', 'Automated'],
  rows: [
    { metric: 'First reply to an enquiry', manual: 'When a person is free', ai: 'By the AI agent, at any hour' },
    { metric: 'Follow-up', manual: 'From memory or a sheet', ai: 'Reminder to a named owner' },
    { metric: 'Data entry', manual: 'Typed in more than one place', ai: 'Entered once, then shared' },
    { metric: 'Reports', manual: 'Prepared by a person', ai: 'Built from daily entries' },
    { metric: 'Exceptions and judgement', manual: 'Handled by your team', ai: 'Still handled by your team' },
  ],
}

export const faq = {
  heading: 'Business automation: common questions',
  items: [
    { q: 'What is business automation?', a: 'Business automation is software that carries out repeated steps, such as replying to enquiries, sending reminders, reading invoices or moving approvals, by rules you set. People handle decisions, exceptions and customer relationships.' },
    { q: 'Where should a small business start with automation?', a: 'Start with one problem that happens every day and costs you customers or time. For many small businesses that is missed enquiries, so a WhatsApp CRM or an AI agent for first replies is a sensible first step.' },
    { q: 'Does AGENTiX sell ready software or custom solutions?', a: 'Both. AGENTiX offers products such as a WhatsApp CRM, a WhatsApp AI agent and an AI voice agent, and also builds custom software. You can choose a subscription or a one-time project.' },
    { q: 'How much does business automation cost?', a: 'The cost depends on the workflow, number of users and integrations. AGENTiX does not publish fixed prices. You get a quote after a free consultation, for a written scope.' },
    { q: 'Does AGENTiX work with businesses outside Delhi?', a: 'Yes. The AGENTiX office is in Sector 5, Dwarka, New Delhi, and the team works with businesses across India through calls and online demos.' },
    { q: 'When is automation not worth it?', a: 'Automation is not worth it when the task is rare, the process changes every week or nobody owns the result. In those cases, first agree on the process and use a simple shared sheet.' },
  ],
}

export const finalCta = {
  heading: 'Not sure which solution you need?',
  body: 'Tell us where work gets stuck. We will suggest one place to start, or tell you if you do not need new software yet.',
  ctas: [
    { label: 'Book a free demo', to: '/book-a-demo', primary: true },
    { label: 'Contact AGENTiX', to: '/contact', primary: false },
  ],
}
