// HRMS & Hiring detail page. Honest scope only: no result figures, clients or prices.

export default {
  slug: 'hrms-hiring',
  heroImage: '/images/hero-hrms-hiring.webp',
  meta: {
    title: 'HRMS and Hiring Automation for Teams in India | AGENTiX',
    description: 'Screen candidates, schedule interviews, onboard staff and answer HR questions with AI agents and an HRMS. By AGENTiX, Dwarka, Delhi.',
  },
  hero: {
    eyebrow: 'HRMS & Hiring',
    heading: 'HRMS and Hiring Automation, From Application to Payslip',
    body: 'Sort applications against your job criteria, schedule interviews, collect joining documents and answer routine staff questions. HR makes the decisions.',
    ctas: [
      { label: 'Book a Free Demo', to: '/book-a-demo', primary: true },
      { label: 'See the HR Agent', to: '/technology/hr-agent', primary: false },
    ],
  },
  quickAnswer: {
    heading: 'What is an HRMS with hiring automation?',
    text: 'An HRMS with hiring automation keeps candidates, employee records, attendance, leave and payroll inputs in one system, and automates the messages between steps. It suits growing Indian companies where one or two HR people handle hiring and staff queries on Excel and WhatsApp. AGENTiX builds HRMS software around your own policies, and HR approves every shortlist, offer and payroll run.',
    more: 'To understand the AI part on its own, read [how the AI HR agent screens and schedules](/technology/hr-agent).',
  },
  capabilities: {
    eyebrow: 'What We Build',
    heading: 'What can an HRMS handle for a small HR team?',
    items: [
      { name: 'Candidate Screening', image: '/images/hr-recruitment.webp', icon: 'screen',
        desc: 'The system reads each resume, compares it with the criteria you wrote for the job and shows the reasons for each match. HR reviews the list and decides who to call.',
        points: ['Your criteria for each role', 'Reasons shown for each match', 'Missing details flagged', 'HR confirms the shortlist'] },
      { name: 'Interview Scheduling', image: '/images/scheduling.webp', icon: 'interview',
        desc: 'Shortlisted candidates receive open slots on WhatsApp or email and pick one. The interviewer, the candidate and HR all get the same confirmation.',
        points: ['Slots from team calendars', 'WhatsApp or email invites', 'Reminders to both sides', 'Easy rescheduling'] },
      { name: 'Onboarding', image: '/images/document-ocr.webp', icon: 'onboard',
        desc: 'New joiners get a checklist of documents, forms and policies. HR sees who has submitted what, and reminders go out for missing items.',
        points: ['Document checklist', 'Policy acknowledgement', 'Tasks for IT and admin', 'Pending items list'] },
      { name: 'Leave & Attendance', image: '/images/workflow-automation.webp', icon: 'approval',
        desc: 'Employees apply for leave from a phone, managers approve it and the balance updates. Attendance can be entered in the system or brought in from a device that shares its data.',
        points: ['Leave requests and approval', 'Balances by policy', 'Attendance records', 'Monthly summary for payroll'] },
      { name: 'Payroll Inputs', image: '/images/finance-gst.webp', icon: 'finance',
        desc: 'The HRMS prepares the monthly salary sheet from attendance, leave and salary structure. Your accountant checks statutory deductions and approves before payment.',
        points: ['Salary structure by employee', 'Attendance-based working', 'Payslip generation', 'Approval before payment'] },
      { name: 'HR Questions', image: '/images/chat-support.webp', icon: 'engage',
        desc: 'An AI assistant answers questions on leave balance, holidays and policy from the documents HR has uploaded. Personal or sensitive matters go to a person.',
        points: ['Answers from your policies', 'Hindi and English', 'Handover to HR', 'Record of common questions'] },
    ],
  },
  signature: {
    type: 'calculator',
    eyebrow: 'Hiring Workload Calculator',
    heading: 'How much time does screening take each month?',
    body: 'Enter your own hiring numbers to see how many hours go into reading resumes and fixing interview times.',
    note: 'This is arithmetic on the numbers you enter. It is not an estimate of savings.',
    inputs: [
      { key: 'roles', label: 'Open roles per month', min: 1, max: 50, step: 1, default: 4 },
      { key: 'cvs', label: 'Applications per role', min: 5, max: 500, step: 5, default: 60 },
      { key: 'mins', label: 'Minutes to read one application', min: 1, max: 20, step: 1, default: 5, unit: 'min' },
      { key: 'calls', label: 'Hours spent fixing interviews per role', min: 1, max: 20, step: 1, default: 3, unit: 'hrs' },
    ],
    outputs: [
      { key: 'screen', label: 'Screening time / month', unit: 'hrs', compute: (v) => v.roles * v.cvs * v.mins / 60 },
      { key: 'sched', label: 'Interview scheduling time / month', unit: 'hrs', compute: (v) => v.roles * v.calls },
      { key: 'total', label: 'Total / month', unit: 'hrs', compute: (v) => v.roles * v.cvs * v.mins / 60 + v.roles * v.calls },
    ],
  },
  process: {
    eyebrow: 'Employee Lifecycle',
    heading: 'What happens from application to payroll?',
    steps: [
      { no: '01', title: 'Role defined', text: 'HR writes the job details and must-have criteria.' },
      { no: '02', title: 'Applications sorted', text: 'The system compares resumes with the criteria and shows reasons.' },
      { no: '03', title: 'Interviews fixed', text: 'Candidates chosen by HR pick a slot and get reminders.' },
      { no: '04', title: 'Offer and joining', text: 'HR approves the offer. The joining checklist starts.' },
      { no: '05', title: 'Daily HR', text: 'Leave, attendance and staff questions run in the same system.' },
      { no: '06', title: 'Payroll sheet', text: 'The monthly sheet is prepared for your accountant to check.' },
    ],
  },
  integrations: {
    eyebrow: 'Connections',
    heading: 'What can the HRMS connect to?',
    body: 'These are examples. Job boards, attendance devices and HR tools differ in what they allow, so we check access before giving a quote.',
    tools: ['WhatsApp Business API', 'Email', 'Google Calendar', 'Google Workspace', 'Microsoft 365', 'Attendance device export', 'Tally export', 'Excel / Google Sheets'],
  },
  compare: {
    eyebrow: 'Side by Side',
    heading: 'HRMS or Excel and WhatsApp groups?',
    cols: ['Task', 'With an HRMS', 'Excel and WhatsApp'],
    rows: [
      { cap: 'Applications', ai: 'One list with status and reasons', traditional: 'Spread over inboxes' },
      { cap: 'Interview times', ai: 'Candidate picks an open slot', traditional: 'Calls and messages back and forth' },
      { cap: 'Joining documents', ai: 'Checklist with reminders', traditional: 'Asked for again and again' },
      { cap: 'Leave balance', ai: 'Visible to the employee', traditional: 'HR checks a sheet' },
      { cap: 'Hiring decision', ai: 'Made by HR and the manager', traditional: 'Made by HR and the manager' },
    ],
  },
  scope: {
    eyebrow: 'Before You Start',
    heading: 'What an HRMS needs, and what HR keeps',
    items: [
      { title: 'What it needs from you', points: ['Employee list and salary structure', 'Written leave and attendance policy', 'Job criteria for each role', 'One HR owner for the system'] },
      { title: 'What stays with a person', points: ['Shortlists, offers and rejections', 'Performance and disciplinary matters', 'Payroll approval', 'Statutory filings with your accountant'] },
      { title: 'Limits to know', points: ['AI can misread an unusual resume, so HR should review rejections', 'Screening is only as fair as the criteria you set', 'A team of five may not need an HRMS yet'] },
    ],
  },
  faq: {
    heading: 'HRMS and Hiring: Common Questions',
    items: [
      { q: 'Does AI decide who gets hired?', a: 'No. The AI compares resumes with the criteria HR has written and shows its reasons. HR and the hiring manager decide who is interviewed, selected or rejected.' },
      { q: 'Is AI resume screening fair?', a: 'AI screening can repeat bias present in the criteria or in the data. AGENTiX sets it to use job-related criteria, show reasons for each match and leave rejection to a person who can review the list.' },
      { q: 'Can the HRMS follow our own leave policy?', a: 'Yes. AGENTiX sets leave types, balances, approval levels and holidays as per your written policy. Please share the policy before the build so the rules are correct.' },
      { q: 'Does the HRMS run payroll and statutory filing?', a: 'The HRMS can prepare the salary sheet and payslips from attendance and salary structure. Your accountant should verify PF, ESI and tax deductions and do the filing.' },
      { q: 'Can employees use the HRMS on a phone?', a: 'Yes. AGENTiX can design the employee side for a phone, with leave requests, payslips and HR questions. Some of it can also run on WhatsApp.' },
      { q: 'How long does an HRMS take to build?', a: 'The time depends on the modules you choose and the state of your employee data. Many teams begin with hiring or leave first. AGENTiX confirms the timeline after the requirement discussion.' },
    ],
  },
  cta: {
    heading: 'Tell Us Which HR Task Takes the Most Time',
    body: 'We will go through your hiring and HR steps in a free consultation and suggest the first module to build.',
    ctas: [
      { label: 'Book a Free Demo', to: '/book-a-demo', primary: true },
      { label: 'Contact AGENTiX', to: '/contact', primary: false },
    ],
  },
}
