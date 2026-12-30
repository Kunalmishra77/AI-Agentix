// Day 2 developer file (30 Dec 2026), text copied verbatim.
const DPDP = 'https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf'

export default {
  slug: 'school-coaching-admission-enquiry-follow-up',
  meta: {
    title: 'Admission Enquiry Follow-Up for Schools and Coaching',
    description: 'A simple admission follow-up plan for schools and coaching centres: reply to parents on WhatsApp, book demo classes, call back on time and track results.',
  },
  keywords: 'admission enquiry follow-up, WhatsApp CRM for coaching institute, admission CRM for schools, coaching management software Delhi, school admission enquiry WhatsApp, admission CRM Dwarka',
  h1: 'School and Coaching Admission Enquiries: How to Follow Up Every Parent',
  breadcrumbName: 'Admission enquiry follow-up',
  cardText: 'A follow-up plan for admission enquiries, demo classes and parent calls.',
  author: 'AGENTiX Team',
  datePublished: '2026-12-30',
  dateModified: '2026-12-30',
  related: { software: ['crm', 'whatsapp-ai-agent', 'ai-voice-agent'] },
  blocks: [
    { type: 'p', text: '**Quick answer:** Put every admission enquiry in one list with the class, course and next call date. Reply to parents with the details they asked for and one next step, such as a demo class or a campus visit. Call them after the visit, and write down why some do not join.' },
    { type: 'p', text: 'Admission season brings calls, walk-ins, WhatsApp messages and ad forms at the same time. A small front office can answer the first question and still miss the follow-up. This plan is for schools, coaching centres and training institutes getting ready for the 2027 session.' },

    { type: 'h2', text: 'Where do institutes lose admission enquiries?' },
    { type: 'ul', items: [
      'A parent writes at night or on Sunday and gets no reply until much later.',
      'Enquiries are split between a register, personal phones and ad forms.',
      'A demo class happens, but nobody calls the parent afterwards.',
      'The same parent is called by two counsellors, or by none.',
    ] },

    { type: 'h2', text: 'What details should you note for every enquiry?' },
    { type: 'ul', items: [
      'Parent name and phone number',
      'Student\'s class and the course or batch asked about',
      'Where the enquiry came from: walk-in, call, WhatsApp, website or ad',
      'One counsellor responsible for it',
      'Current stage and next follow-up date',
      'Whether the parent agreed to receive messages',
    ] },
    { type: 'p', text: 'Ask only for what you need. A long form at the first message puts parents off.' },

    { type: 'h2', text: 'What should the first reply to a parent say?' },
    { type: 'p', text: 'Answer the question first, then give one easy next step. For example:' },
    { type: 'quote', text: 'Namaste, thank you for asking about our Class 11 batch. We have weekday and weekend timings. Would you like to attend a demo class this week, or should a counsellor call you?' },
    { type: 'p', text: 'Share fees only from your current approved fee sheet. Reply in the language the parent used.' },

    { type: 'h2', text: 'What is a simple admission follow-up plan?' },
    { type: 'table', head: ['Stage', 'What to do', 'Next date to set'], rows: [
      ['New enquiry', 'Reply with course, timing and demo or visit options', 'Same or next working day'],
      ['Demo or visit booked', 'Send the time, address and what to bring', 'One day before'],
      ['Attended', 'Call the parent and note their questions', 'Within 2 days'],
      ['Did not attend', 'Offer one new slot', 'Within 2 days'],
      ['Thinking about it', 'Answer the open question, such as timing or instalments', 'A date the parent agrees to'],
      ['Admitted or closed', 'Record the result and the reason', 'None'],
    ] },
    { type: 'p', text: 'Change the timings to suit your admission calendar. If a parent asks you to stop messaging, stop.' },

    { type: 'h2', text: 'Should you call or message parents?' },
    { type: 'p', text: 'Use a message for details a parent may want to read again, such as fees, timings and the address. Use a call for doubts about the course, the child\'s level or payment. An [AI voice agent](/software/ai-voice-agent) can take repeated, simple calls when the desk is busy, but counselling should stay with your staff. Before any automated calling, read our note on [AI voice agent costs and calling rules](/blog/ai-voice-agent-cost-rules-india).' },

    { type: 'h2', text: 'How do you know which follow-ups are working?' },
    { type: 'p', text: 'Once a week, count four things: new enquiries, demo classes or visits booked, parents who attended and admissions. Then read the reasons for lost enquiries. If many parents book but do not attend, check your reminders and slot timings. If many attend but do not join, look at the call that comes after.' },

    { type: 'h2', text: 'What rules apply to parent and student data?' },
    { type: 'p', text: 'Message only parents who agreed to hear from you. On the WhatsApp Business Platform you can reply freely for 24 hours after a parent\'s last message; after that, you need an approved template. See the [WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/) and our guide to [WhatsApp Business API pricing in India](/blog/whatsapp-business-api-pricing-india).' },
    { type: 'p', text: `Many students are under 18. The [Digital Personal Data Protection Act, 2023](${DPDP}) has specific duties for children's data. Decide who can see student records and how long you keep them, and take advice on what applies to you.` },

    { type: 'h2', text: 'What can you set up before the rush?' },
    { type: 'ol', items: [
      'Choose one business number for admission enquiries.',
      'Write approved replies for courses, fees, timings, address and demo classes.',
      'Move open enquiries into one list and give each a counsellor and a date.',
      'Fix demo class or campus visit slots.',
      'Decide who checks the list every morning.',
    ] },
    { type: 'p', text: 'A [WhatsApp CRM](/software/crm) keeps the list and reminders together, and a [WhatsApp AI agent](/software/whatsapp-ai-agent) can answer common questions after office hours. See how this fits [schools and coaching centres](/industries/education).' },
  ],
  faqsHeading: 'Frequently asked questions',
  faqs: [
    { q: 'What is an admission CRM?', a: 'An admission CRM keeps every enquiry in one list with the class or course, a stage, a counsellor and the next follow-up date. The team can see who to call today and which parents are still waiting.' },
    { q: 'Can a small coaching centre follow up without software?', a: 'Yes. A shared sheet with one row per enquiry and a next call date can work when enquiries are few. Software helps when rows get missed or several counsellors handle the same list.' },
    { q: 'Can a school send admission reminders on WhatsApp?', a: 'Yes, to parents who have agreed to receive them. On the WhatsApp Business Platform, a message sent outside the 24-hour reply window must use an approved template, and Meta charges for messages separately.' },
    { q: 'Can an AI agent give fees and batch details to parents?', a: 'It can answer from the course, batch and fee details your institute has approved. Discounts, scholarships, admission decisions and complaints should go to a staff member.' },
    { q: 'Is parent consent needed to store a student\'s details?', a: 'India\'s Digital Personal Data Protection Act, 2023 asks for a parent\'s verifiable consent before processing the personal data of a child under 18. Its duties are being phased in and the Rules give some exemptions, so check what applies to your institute.' },
  ],
  closing: {
    heading: 'Want to see it with your own admission list?',
    text: 'AGENTiX is a software company in [Sector 5, Dwarka, New Delhi](/locations/dwarka), working with businesses across India. [Book a free demo](/book-a-demo) or [contact us](/contact).',
    readNext: 'Read next: [WhatsApp CRM, chatbot or AI agent: what to buy first](/blog/whatsapp-crm-chatbot-or-ai-agent).',
  },
}
