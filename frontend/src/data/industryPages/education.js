// Education industry page. Honest scope only: no result figures, clients or prices.

export default {
  slug: 'education',
  heroImage: '/images/hero-ind-education.webp',
  meta: {
    title: 'AI & Software for Education in India | AGENTiX',
    description: 'Admission enquiries, parent updates and fee reminders on WhatsApp with AI agents and CRM. By AGENTiX, Dwarka, Delhi. Book a free demo.',
  },
  hero: {
    eyebrow: 'Education',
    heading: 'Admission Enquiries, Parent Updates and Fee Reminders in One Place',
    subheading: 'WhatsApp AI agents and a CRM for schools, coaching centres and training institutes, so counsellors follow up every enquiry during admission season.',
    ctas: [
      { label: 'Book a Free Demo', to: '/book-a-demo', primary: true },
      { label: 'See the WhatsApp CRM', to: '/software/crm', primary: false },
    ],
    tags: ['Admission enquiries', 'Counsellor follow-up', 'Parent updates', 'Fee reminders', 'Demo classes'],
  },
  quickAnswer: {
    heading: 'What does AGENTiX build for schools and coaching centres?',
    text: 'AGENTiX builds WhatsApp AI agents and CRM software for schools, coaching centres and training institutes in India. The AI agent answers questions on courses, fees, batches and timings. The CRM keeps every admission enquiry with its class, course and follow-up date. It suits institutes that get many enquiries in admission season and have a small front office. Counsellors still speak to parents and close admissions.',
    more: 'The two main parts are the [WhatsApp AI agent for enquiries](/software/whatsapp-ai-agent) and the [WhatsApp CRM for follow-up](/software/crm).',
  },
  challenges: {
    eyebrow: 'The Problem',
    heading: 'Where do institutes lose admissions?',
    items: [
      { title: 'Late replies', desc: 'Parents write in the evening and on Sundays, when the office is closed. By the next day they may have visited another institute.' },
      { title: 'Scattered enquiries', desc: 'Enquiries sit in a register, a counsellor’s phone, Instagram and ad forms. No one has the full list.' },
      { title: 'Missed follow-up', desc: 'A parent who attended a demo class needs a call within a few days. Without a reminder, that call is easy to forget.' },
      { title: 'Repeated messages', desc: 'Staff type the same fee, holiday and timetable messages to many parents, one group at a time.' },
    ],
  },
  solutions: {
    eyebrow: 'What We Set Up',
    heading: 'Which education tasks can be automated?',
    items: [
      { name: 'Admission Enquiry Replies', image: '/images/chat-support.webp',
        desc: 'The WhatsApp AI agent answers questions on courses, eligibility, batches, fees and location from the details you approve. It notes the student’s class and the parent’s number.',
        points: ['Course and batch details', 'Fees as approved by you', 'Student class and subject', 'Hindi and English'] },
      { name: 'Counsellor CRM', image: '/images/lead-scoring.webp',
        desc: 'Every enquiry moves through stages such as new, called, demo attended and admitted. Each counsellor sees their own follow-ups for the day.',
        points: ['Stages you choose', 'Counsellor-wise list', 'Follow-up reminders', 'Reason for lost enquiries'] },
      { name: 'Demo Class Booking', image: '/images/scheduling.webp',
        desc: 'Parents pick a demo class or campus visit slot on WhatsApp or a call. The institute gets the list, and the parent gets a reminder.',
        points: ['Slots by subject or branch', 'Reminder before the visit', 'Attendance marked', 'Next-day follow-up'] },
      { name: 'Parent Updates and Fee Reminders', image: '/images/workflow-automation.webp',
        desc: 'Fee dates, holidays, test schedules and results notices go to parents who agreed to receive WhatsApp messages. Replies come back to the office, not to a personal phone.',
        points: ['Approved message templates', 'Class-wise groups', 'Fee due list', 'Replies in one inbox'] },
    ],
  },
  segments: {
    eyebrow: 'Who It Suits',
    heading: 'Which institutes is this for?',
    items: [
      { name: 'Coaching Centres', desc: 'Batch enquiries, demo classes and fee follow-up for a small front office.' },
      { name: 'Schools', desc: 'Admission enquiries, campus visits and parent notices.' },
      { name: 'Colleges & Universities', desc: 'Course enquiries and application follow-up by department.' },
      { name: 'Skill & Vocational Institutes', desc: 'Course counselling, batch reminders and placement updates.' },
    ],
  },
  integrations: {
    eyebrow: 'Connections',
    heading: 'What can the education setup connect to?',
    body: 'These are examples. School ERPs and learning platforms differ, so we check for an API or export before giving a quote.',
    tools: ['WhatsApp Business API', 'Instagram', 'Meta lead ads', 'Website forms', 'Google Calendar', 'Google Sheets', 'Payment links', 'School ERP via API'],
  },
  scope: {
    eyebrow: 'Before You Start',
    heading: 'What an institute needs, and what stays with staff',
    items: [
      { title: 'What we need from you', points: ['Course, batch and fee details', 'Common questions from parents', 'Your enquiry register or sheet', 'Names of counsellors and branches'] },
      { title: 'What stays with your staff', points: ['Counselling and admission decisions', 'Fee discounts and scholarships', 'Conversations about a child’s progress', 'Complaints from parents'] },
      { title: 'Who it does not suit', points: ['Institutes that need a full learning management system first', 'Schools with only a few enquiries in a year', 'Automatic grading or teaching by AI'] },
    ],
  },
  faq: {
    heading: 'Education Automation: Common Questions',
    items: [
      { q: 'Can a WhatsApp AI agent answer admission questions?', a: 'Yes. The agent answers questions on courses, eligibility, batches, fees and timings from the details your institute approves. It passes counselling questions and special cases to your staff.' },
      { q: 'How does a CRM help during admission season?', a: 'A CRM keeps every enquiry in one list with a stage, a counsellor and a follow-up date. The head of admissions can see which parents were called, who attended a demo class and who is still waiting.' },
      { q: 'Can we send fee reminders to parents on WhatsApp?', a: 'Yes, to parents who agreed to receive WhatsApp messages from the institute. Reminders use templates approved by Meta, and a payment link can be added.' },
      { q: 'How is student data handled?', a: 'Access is set by role, so staff see only what they need. Much student data belongs to children, so AGENTiX agrees consent, access and retention with the institute in writing before the build.' },
      { q: 'Does the AI replace teachers or counsellors?', a: 'No. The AI handles repeated questions and reminders. Counsellors guide parents and students, and teachers teach.' },
      { q: 'Can we use it for more than one branch?', a: 'Yes. Enquiries can be assigned by branch, course or area, and each branch can have its own counsellors, timings and demo slots.' },
    ],
  },
  cta: {
    heading: 'Get Ready Before Admission Season',
    body: 'Share your common questions and enquiry sheet. We will show how the first replies and follow-ups can run.',
    ctas: [
      { label: 'Book a Free Demo', to: '/book-a-demo', primary: true },
      { label: 'Contact AGENTiX', to: '/contact', primary: false },
    ],
  },
}
