// Day 5 developer file (2 Jan 2027), text copied verbatim.
export default {
  slug: 'clinic-appointment-reminder-whatsapp',
  meta: {
    title: 'Appointment Reminder on WhatsApp: A Guide for Clinics',
    description: 'When to send clinic appointment reminders on WhatsApp, what to write, how patients confirm or reschedule, and what to leave out of the message.',
  },
  keywords: 'appointment reminder on WhatsApp, clinic appointment reminder, patient appointment reminder, hospital appointment reminder, reduce no-shows, clinic software Dwarka, appointment reminder Delhi',
  h1: 'Appointment Reminder on WhatsApp: How Clinics Can Set It Up',
  breadcrumbName: 'Clinic appointment reminders',
  cardText: 'When to remind patients, what to write, how they confirm or reschedule and what to leave out.',
  author: 'AGENTiX Team',
  datePublished: '2027-01-02',
  dateModified: '2027-01-02',
  related: { software: ['hospital-management', 'whatsapp-ai-agent', 'ai-voice-agent'] },
  blocks: [
    { type: 'p', text: '**Quick answer:** Take the patient\'s permission when they book, send a confirmation at once, remind them the day before and again a few hours before the visit, and let them reply to confirm or change the time. Keep medical details out of the message. Give reception a list of patients who did not reply.' },
    { type: 'p', text: 'Patients often book days ahead. Some forget, and some want another time but do not call. This guide is for clinics, diagnostic centres and hospital front desks.' },

    { type: 'h2', text: 'When should a clinic send reminders?' },
    { type: 'table', head: ['Message', 'Suggested time', 'What it should ask or say'], rows: [
      ['Confirmation', 'At the time of booking', 'Doctor, date, time and address'],
      ['First reminder', 'The day before', 'Reply 1 to confirm, 2 to change the time'],
      ['Same-day reminder', 'A few hours before', 'Time, location pin and desk number'],
      ['Missed visit', 'Same evening or next day', 'Offer a new slot, without blame'],
      ['Follow-up visit', 'A day or two before the date the doctor set', 'Ask them to pick a time'],
    ] },
    { type: 'p', text: 'These timings are a starting point. A test that needs preparation may need an earlier message.' },

    { type: 'h2', text: 'What should the reminder message say?' },
    { type: 'quote', text: 'Namaste Anita ji, this is a reminder from [Clinic name]. Your appointment with Dr. [Name] is tomorrow, 3 January, at 11:00 am. Reply 1 to confirm or 2 to change the time. Reply STOP if you do not want reminders.' },
    { type: 'p', text: 'Write it in the language the patient uses. Keep offers and health packages out of reminders; send promotions only to people who agreed to receive them, as a separate message.' },

    { type: 'h2', text: 'What should you leave out of the message?' },
    { type: 'ul', items: [
      'The illness, diagnosis or reason for the visit',
      'Test names or results that reveal a condition',
      'ID numbers, card numbers or bank details',
    ] },
    { type: 'p', text: 'WhatsApp\'s policy also says not to use it for telemedicine, or to send or ask for health information, where the applicable law does not allow it on such systems. Read the [WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/). This is general information, not legal advice; ask a lawyer about the Digital Personal Data Protection Act, 2023 and the rules for your practice.' },

    { type: 'h2', text: 'What happens when a patient replies?' },
    { type: 'ul', items: [
      '**Confirm:** mark the slot as confirmed.',
      '**Change:** offer two open slots, update the calendar and free the old one.',
      '**Medical question:** pass it to your staff. An automated reply should not answer it.',
      '**No reply:** add the patient to a call list for reception.',
    ] },

    { type: 'h2', text: 'How do you know if reminders are working?' },
    { type: 'p', text: 'Before you start, count one or two weeks of booked visits and missed visits. Count the same two numbers after reminders begin. Also note how many patients changed their time, because a moved slot can be given to someone else. Reminders reduce forgetting, but they cannot stop every no-show.' },

    { type: 'h2', text: 'Which tool do you need?' },
    { type: 'p', text: 'A single doctor can begin with the free WhatsApp Business app and a register. When several doctors share a desk, [hospital and clinic management software](/software/hospital-management) keeps the appointments and reminder status together. A [WhatsApp AI agent](/software/whatsapp-ai-agent) can take booking requests from approved information, and an [AI voice agent](/software/ai-voice-agent) can answer calls when the desk is busy. Message charges on the official platform are explained in our guide to [WhatsApp Business API pricing in India](/blog/whatsapp-business-api-pricing-india). See also [AI and software for healthcare](/industries/healthcare).' },
  ],
  faqsHeading: 'Frequently asked questions',
  faqs: [
    { q: 'When should a clinic send an appointment reminder?', a: 'A confirmation at the time of booking, a reminder the day before and a short one a few hours before the visit is a simple starting point. Change the timing after you see when patients reply.' },
    { q: 'Do patients need to agree before we send WhatsApp reminders?', a: 'Yes. WhatsApp\'s Business Messaging Policy requires that the person has given you their number and has opted in to receive messages from you. Stop when they ask you to.' },
    { q: 'Should the reminder mention the patient\'s illness or test result?', a: 'No. Keep it to the name, doctor or department, date, time and place. Other people may see the phone, and health information needs extra care under the law and WhatsApp\'s policy.' },
    { q: 'Is a WhatsApp template needed for reminders?', a: 'On the WhatsApp Business Platform, yes, when you message outside the 24-hour window that opens after the patient\'s last message. Inside that window you can reply without a template.' },
    { q: 'Is reminder automation useful for a single-doctor clinic?', a: 'It can be, if patients often forget or the reception cannot call everyone. If you see only a few patients a day, a phone call and a register may be enough.' },
  ],
  closing: {
    heading: 'Want to see it with your own clinic timings?',
    text: 'AGENTiX is a software company in [Sector 5, Dwarka, New Delhi](/locations/dwarka), working with businesses across India. Bring your doctor timings and common patient questions. [Book a free demo](/book-a-demo) or [contact us](/contact).',
    readNext: 'Read next: [WhatsApp CRM, chatbot or AI agent: what to buy first](/blog/whatsapp-crm-chatbot-or-ai-agent).',
  },
}
