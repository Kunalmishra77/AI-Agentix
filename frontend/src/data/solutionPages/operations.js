// Operations Automation detail page. Honest scope only: no result figures, clients or prices.

export default {
  slug: 'operations',
  heroImage: '/images/hero-operations.webp',
  meta: {
    title: 'Operations Automation for Businesses in India | AGENTiX',
    description: 'Automate workflows, approvals and document processing, and see daily operations in one dashboard. By AGENTiX, Dwarka, Delhi. Book a demo.',
  },
  hero: {
    eyebrow: 'Operations Automation',
    heading: 'Operations Automation for Approvals, Documents and Daily Tasks',
    body: 'Replace approval chains on WhatsApp groups and data copied between sheets with one workflow that shows who has to do what, and by when.',
    ctas: [
      { label: 'Book a Free Demo', to: '/book-a-demo', primary: true },
      { label: 'Custom Software', to: '/software/custom-software-development', primary: false },
    ],
  },
  quickAnswer: {
    heading: 'What is operations automation?',
    text: 'Operations automation is software that moves routine work, such as approvals, data entry, document checks and daily reports, from one step to the next without someone chasing it. It suits Indian companies whose internal work runs on Excel, email and WhatsApp groups. AGENTiX maps your process, builds the workflow, and connects it to the software you already use. People keep the approvals and exceptions.',
    more: 'When the process is unusual or crosses many departments, AGENTiX builds it as [custom business software](/software/custom-software-development).',
  },
  capabilities: {
    eyebrow: 'What We Build',
    heading: 'Which operations tasks can be automated?',
    items: [
      { name: 'Workflows', image: '/images/workflow-automation.webp', icon: 'workflow',
        desc: 'A workflow gives every task a status, an owner and a due date. When one step is finished, the next person is told automatically on WhatsApp, email or the dashboard.',
        points: ['Steps drawn from your process', 'Named owner for each task', 'Automatic handover', 'Overdue list'] },
      { name: 'Approvals', image: '/images/business-intelligence.webp', icon: 'approval',
        desc: 'Requests for purchases, leave, discounts or payments go to the right approver by amount or type. The system keeps a record of who approved what, and when.',
        points: ['Rules by amount or type', 'Reminders to approvers', 'Backup approver on leave', 'Approval history'] },
      { name: 'Documents', image: '/images/document-ocr.webp', icon: 'document',
        desc: 'AI reads invoices, forms and delivery notes and fills the fields in your system. Entries it is unsure about are marked for a person to check.',
        points: ['PDFs, photos and scans', 'Fields you choose', 'Doubtful entries marked', 'Original file kept with the entry'] },
      { name: 'Exceptions', image: '/images/compliance-security.webp', icon: 'alert',
        desc: 'The system raises an alert when a task is late, a value is outside your limit or a document is missing. The alert goes to the person who can fix it.',
        points: ['Limits set by you', 'Alert to the right person', 'Context in the message', 'Record of how it was solved'] },
      { name: 'Daily Reports', image: '/images/analytics-bi.webp', icon: 'analytics',
        desc: 'Managers get a daily or weekly summary of work done, pending and late. The numbers come from the workflow, so nobody has to prepare a sheet.',
        points: ['Work done and pending', 'Late items by department', 'Summary on WhatsApp or email', 'Export to Excel'] },
      { name: 'Integrations', image: '/images/crm-sync.webp', icon: 'integration',
        desc: 'The workflow exchanges data with your accounting, CRM or stock software through an API, or through file import and export when there is no API.',
        points: ['API connections', 'Import and export files', 'Failed sync alerts', 'One entry instead of two'] },
    ],
  },
  signature: {
    type: 'calculator',
    eyebrow: 'Manual Work Calculator',
    heading: 'What does manual work cost you each month?',
    body: 'Enter your own numbers to see the size of the manual work today. Then decide which part is worth automating.',
    note: 'This is arithmetic on the numbers you enter, using 4 weeks a month. It is not an estimate of savings.',
    inputs: [
      { key: 'staff', label: 'People doing manual data work', min: 1, max: 200, step: 1, default: 5 },
      { key: 'hrs', label: 'Manual hours / person / week', min: 1, max: 40, step: 1, default: 10, unit: 'hrs' },
      { key: 'cost', label: 'Average cost per hour', min: 50, max: 2000, step: 25, default: 200, prefix: '₹' },
    ],
    outputs: [
      { key: 'hours', label: 'Manual hours / month', unit: 'hrs', compute: (v) => v.staff * v.hrs * 4 },
      { key: 'spend', label: 'Staff cost of that work / month', prefix: '₹', compute: (v) => v.staff * v.hrs * 4 * v.cost },
    ],
  },
  process: {
    eyebrow: 'How We Work',
    heading: 'How does an operations automation project run?',
    steps: [
      { no: '01', title: 'Map', text: 'We sit with the people who do the work and write down each step.' },
      { no: '02', title: 'Choose', text: 'You pick one or two workflows that cause the most delay.' },
      { no: '03', title: 'Design', text: 'We show screens, rules and approval levels before building.' },
      { no: '04', title: 'Build', text: 'We build the workflow and connect the agreed systems.' },
      { no: '05', title: 'Pilot', text: 'One team uses it on real work and reports what is wrong.' },
      { no: '06', title: 'Roll out', text: 'Other teams join after the pilot issues are fixed.' },
    ],
  },
  integrations: {
    eyebrow: 'Connections',
    heading: 'What can the workflow connect to?',
    body: 'These are examples. A connection needs an API or a clean export from the other system, and we check that before giving a quote.',
    tools: ['Tally', 'Zoho', 'Google Workspace', 'Microsoft 365', 'WhatsApp Business API', 'Email', 'Excel / Google Sheets', 'Your own software via API'],
  },
  compare: {
    eyebrow: 'Side by Side',
    heading: 'Automated workflow or sheets and chat groups?',
    cols: ['Task', 'With a workflow', 'Sheets and chat groups'],
    rows: [
      { cap: 'Who does it next', ai: 'Shown on the task', traditional: 'Asked in the group' },
      { cap: 'Approvals', ai: 'Sent by rule, with reminders', traditional: 'Wait in an inbox' },
      { cap: 'Document entry', ai: 'Read by AI, checked by a person', traditional: 'Typed by hand' },
      { cap: 'Late work', ai: 'Listed every day', traditional: 'Found when someone complains' },
      { cap: 'History', ai: 'Kept on each task', traditional: 'Scroll through old chats' },
    ],
  },
  scope: {
    eyebrow: 'Before You Start',
    heading: 'What operations automation needs, and where it stops',
    items: [
      { title: 'What it needs from you', points: ['A process that is already followed, even on paper', 'Time from the people who do the work', 'Sample documents and sheets', 'One owner who can decide rules'] },
      { title: 'What stays with a person', points: ['Approvals above your limits', 'Exceptions and judgement calls', 'Checking documents the AI is unsure about', 'Changes to the process'] },
      { title: 'When to wait', points: ['The process changes every week', 'No one agrees on the right steps', 'The task happens only a few times a year'] },
    ],
    work: 'Related work: AGENTiX runs its own agency on Agentix CRM, a live internal system for clients, projects, invoices and targets. AGENTiX has also made an operations prototype with demo data for a multi-brand services company. See [AGENTiX project write-ups](/case-studies).',
  },
  faq: {
    heading: 'Operations Automation: Common Questions',
    items: [
      { q: 'Which process should we automate first?', a: 'Choose a process that happens often, follows clear steps and causes delays today. Purchase approvals, invoice entry and daily reports are common first choices. Avoid a process that is still changing.' },
      { q: 'Do we need to write our process before calling AGENTiX?', a: 'No. AGENTiX maps the process with the people who do the work. It helps if you can share sample sheets, forms and one real example from start to finish.' },
      { q: 'What happens when an automated step fails?', a: 'The workflow stops at that step, keeps the data and alerts the owner. The owner can correct the entry and continue. How each failure is handled is agreed during design.' },
      { q: 'Can operations automation work with Tally or our existing software?', a: 'Usually, if the software has an API or can import and export files. AGENTiX checks this during the requirement discussion and tells you if a connection is not practical.' },
      { q: 'Is AI needed for every workflow?', a: 'No. Many workflows only need clear rules, reminders and a shared screen. AGENTiX uses AI where the input is messy, such as scanned documents or free-text messages.' },
      { q: 'How much does operations automation cost?', a: 'The cost depends on the number of workflows, users and integrations. AGENTiX gives a quote after the requirement discussion. You can choose a one-time project or a subscription.' },
    ],
  },
  cta: {
    heading: 'Bring One Process That Slows You Down',
    body: 'In a free consultation we map that process with you and say honestly whether automating it makes sense.',
    ctas: [
      { label: 'Book a Free Demo', to: '/book-a-demo', primary: true },
      { label: 'Contact AGENTiX', to: '/contact', primary: false },
    ],
  },
}
