// Finance & Accounts Automation detail page. Honest scope only: no result figures, clients or prices.

export default {
  slug: 'finance-accounts',
  heroImage: '/images/hero-finance-accounts.webp',
  meta: {
    title: 'Finance Automation for Businesses in India | AGENTiX',
    description: 'Automate invoicing, payment reminders, expense entries and GST reports, with your team reviewing every step. By AGENTiX, Dwarka, Delhi.',
  },
  hero: {
    eyebrow: 'Finance & Accounts',
    heading: 'Finance Automation for Invoices, Payments and GST Reports',
    body: 'Read purchase invoices, remind customers about dues, capture expenses on WhatsApp and prepare GST data for your accountant to check and file.',
    ctas: [
      { label: 'Book a Free Demo', to: '/book-a-demo', primary: true },
      { label: 'See the Finance Agent', to: '/technology/finance-agent', primary: false },
    ],
  },
  quickAnswer: {
    heading: 'What is finance automation?',
    text: 'Finance automation is software that reads invoices, matches payments, sends due reminders and prepares reports, so the accounts team checks entries instead of typing them. It suits Indian businesses that use Tally or Excel and handle many invoices each month. AGENTiX builds finance workflows around your accounting software. Your accountant reviews the entries, approves payments and files GST returns.',
    more: 'For the steps the AI follows on one invoice, read [how the AI finance agent works](/technology/finance-agent).',
  },
  capabilities: {
    eyebrow: 'What We Build',
    heading: 'Which accounts tasks can be automated?',
    items: [
      { name: 'Purchase Invoices', image: '/images/finance-billing.webp', icon: 'invoice',
        desc: 'AI reads the vendor, GSTIN, items, tax and total from a PDF, photo or email. It compares the invoice with the purchase order and marks any mismatch for review.',
        points: ['PDF, photo and email invoices', 'Purchase order comparison', 'Mismatch marked', 'Accountant confirms the entry'] },
      { name: 'Expense Claims', image: '/images/document-ocr.webp', icon: 'expense',
        desc: 'Employees send a photo of the bill on WhatsApp. The system reads the amount, asks for the purpose and sends the claim to a manager for approval.',
        points: ['Bill photo on WhatsApp', 'Expense heads and limits', 'Manager approval', 'Monthly claim summary'] },
      { name: 'Payment Reminders', image: '/images/workflow-automation.webp', icon: 'receivable',
        desc: 'Customers get polite reminders before and after the due date on WhatsApp or email. The accounts team sees who has paid, who has promised a date and who needs a call.',
        points: ['Reminders by due date', 'Invoice copy attached', 'Promise-to-pay notes', 'Ageing list for calls'] },
      { name: 'Bank Matching', image: '/images/finance-gst.webp', icon: 'approval',
        desc: 'The system compares bank statement lines with invoices and receipts and suggests matches. Unmatched lines stay on a list until a person clears them.',
        points: ['Statement upload', 'Suggested matches', 'Unmatched items list', 'Person confirms'] },
      { name: 'GST Data', image: '/images/compliance-security.webp', icon: 'document',
        desc: 'Sales and purchase data is arranged for GST return preparation, with missing GSTINs and rate differences listed. Filing is done by your accountant.',
        points: ['Sales and purchase registers', 'Missing GSTIN list', 'Rate difference check', 'Export for your accountant'] },
      { name: 'Management Reports', image: '/images/analytics-bi.webp', icon: 'analytics',
        desc: 'Owners see receivables, payables, expenses and expected cash movement on one screen. The report uses entries your accountant has confirmed.',
        points: ['Receivables and payables', 'Expenses by head', 'Expected cash movement', 'Export to Excel'] },
    ],
  },
  signature: {
    type: 'calculator',
    eyebrow: 'Invoice Workload Calculator',
    heading: 'How much time goes into typing invoices?',
    body: 'Enter your own numbers to see the size of the data entry work today.',
    note: 'This is arithmetic on the numbers you enter. It is not an estimate of savings, since entries read by AI still need checking.',
    inputs: [
      { key: 'inv', label: 'Purchase invoices per month', min: 10, max: 5000, step: 10, default: 300 },
      { key: 'mins', label: 'Minutes to enter one invoice', min: 1, max: 30, step: 1, default: 6, unit: 'min' },
      { key: 'cost', label: 'Average cost per hour', min: 50, max: 2000, step: 25, default: 250, prefix: '₹' },
    ],
    outputs: [
      { key: 'hours', label: 'Invoice entry time / month', unit: 'hrs', compute: (v) => v.inv * v.mins / 60 },
      { key: 'spend', label: 'Staff cost of that time / month', prefix: '₹', compute: (v) => v.inv * v.mins / 60 * v.cost },
    ],
  },
  integrations: {
    eyebrow: 'Connections',
    heading: 'What can finance automation connect to?',
    body: 'These are examples. Banks and accounting software differ in what they allow, so we check access before giving a quote.',
    tools: ['Tally', 'Zoho Books', 'QuickBooks', 'Razorpay', 'Bank statement files', 'Email inbox', 'WhatsApp Business API', 'Excel / Google Sheets'],
  },
  compare: {
    eyebrow: 'Side by Side',
    heading: 'Finance automation or manual entry?',
    cols: ['Task', 'With automation', 'By hand'],
    rows: [
      { cap: 'Invoice entry', ai: 'Read by AI, checked by accounts', traditional: 'Typed line by line' },
      { cap: 'Purchase order check', ai: 'Mismatch marked on screen', traditional: 'Compared on paper' },
      { cap: 'Due reminders', ai: 'Sent on schedule', traditional: 'Sent when someone remembers' },
      { cap: 'Expense bills', ai: 'Photo on WhatsApp', traditional: 'Paper bills at month end' },
      { cap: 'GST filing', ai: 'Your accountant files', traditional: 'Your accountant files' },
    ],
  },
  scope: {
    eyebrow: 'Before You Start',
    heading: 'What finance automation needs, and what your accountant keeps',
    items: [
      { title: 'What it needs from you', points: ['Your ledger and vendor list', 'Sample invoices in each format', 'Approval limits by person', 'Your accountant’s time during setup'] },
      { title: 'What stays with a person', points: ['Approving payments', 'Confirming ledger entries', 'Filing GST and other returns', 'Tax and accounting judgement'] },
      { title: 'Limits to know', points: ['Blurred or handwritten bills may be misread', 'It does not give tax advice', 'It is not a replacement for accounting software', 'A few invoices a month can be typed by hand'] },
    ],
    work: 'Related work: the serviced-apartment platform AGENTiX built for a serviced-apartment group is live and includes folios, GST invoices, payroll and owner payouts. See [the serviced-apartment platform](/case-studies/serviced-apartment-pms).',
  },
  faq: {
    heading: 'Finance Automation: Common Questions',
    items: [
      { q: 'Does finance automation replace Tally?', a: 'No. Finance automation works around your accounting software. It prepares entries, reminders and reports, and sends confirmed data to Tally or another system through an integration or an import file.' },
      { q: 'Can AI read all types of invoices?', a: 'AI reads clear PDFs, scans and photos well enough to save typing, but it can misread blurred, handwritten or unusual bills. AGENTiX marks uncertain fields so your accounts team can check them.' },
      { q: 'Does AGENTiX file GST returns?', a: 'No. The system arranges sales and purchase data and lists gaps such as missing GSTINs. Your accountant or tax consultant reviews the data and files the return.' },
      { q: 'Can payment reminders go out on WhatsApp?', a: 'Yes. Reminders can use WhatsApp templates approved by Meta, sent to customers who agreed to receive messages from you. The invoice copy and payment link can be included.' },
      { q: 'Who can see our financial data?', a: 'You decide. Each user gets a login with access to the companies, reports and approvals you allow. Data terms and hosting are agreed in writing before the build.' },
      { q: 'How much does finance automation cost?', a: 'The cost depends on invoice volume, the number of companies and the integrations needed. AGENTiX shares a quote after a free consultation.' },
    ],
  },
  cta: {
    heading: 'Send Us Three Sample Invoices',
    body: 'We will show you what can be read automatically, what needs checking and where your accountant stays in control.',
    ctas: [
      { label: 'Book a Free Demo', to: '/book-a-demo', primary: true },
      { label: 'Contact AGENTiX', to: '/contact', primary: false },
    ],
  },
}
