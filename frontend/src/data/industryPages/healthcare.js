// Healthcare industry page. Angle: patient calls, messages and appointments.
// Hospital department workflow is /solutions/hospital-management; the product is /software/hospital-management.
// Honest scope only: no result figures, clients or prices.

export default {
  slug: 'healthcare',
  heroImage: '/images/hero-ind-healthcare.webp',
  meta: {
    title: 'AI & Software for Healthcare in India | AGENTiX',
    description: 'Appointment reminders, patient follow-ups and hospital software with WhatsApp and AI voice agents. By AGENTiX, Dwarka, Delhi. Book a free demo.',
  },
  hero: {
    eyebrow: 'Healthcare',
    heading: 'Patient Calls, Appointments and Reminders for Clinics and Hospitals',
    subheading: 'AI voice and WhatsApp agents that answer patient enquiries, book or request appointments and send reminders, while your staff look after the people in front of them.',
    ctas: [
      { label: 'Book a Free Demo', to: '/book-a-demo', primary: true },
      { label: 'Hospital Software', to: '/software/hospital-management', primary: false },
    ],
    tags: ['Appointments', 'Missed calls', 'Reminders', 'Report-ready messages', 'Follow-up visits'],
  },
  quickAnswer: {
    heading: 'What does AGENTiX build for clinics and hospitals?',
    text: 'AGENTiX builds AI voice agents, WhatsApp agents and hospital software for healthcare providers in India. The agents answer questions on doctors, timings and location, take appointment requests and send reminders in Hindi and English. This suits clinics, diagnostic centres and hospitals whose reception misses calls in busy hours. The agents do not give medical advice, and urgent or clinical questions go to your staff.',
    more: 'For registration, OPD, pharmacy and billing, see [hospital and clinic management software](/software/hospital-management). To see how departments connect, read about the [hospital workflow by department](/solutions/hospital-management).',
  },
  challenges: {
    eyebrow: 'The Problem',
    heading: 'Where does patient communication break down?',
    items: [
      { title: 'Missed calls', desc: 'Reception is speaking to a patient at the desk while the phone rings. The caller tries another clinic.' },
      { title: 'Forgotten appointments', desc: 'Patients book days ahead and forget. The slot stays empty because nobody had time to call and confirm.' },
      { title: 'Repeated questions', desc: 'Staff answer the same questions on doctor timings, fees, address and test preparation all day.' },
      { title: 'No follow-up', desc: 'The doctor asks the patient to return in a month, but no one reminds the patient when the time comes.' },
    ],
  },
  solutions: {
    eyebrow: 'What We Set Up',
    heading: 'Which patient communication tasks can be automated?',
    items: [
      { name: 'Call Answering', image: '/images/voice-agent.webp',
        desc: 'An AI voice agent answers when the desk is busy or closed. It gives timings and location, takes the patient’s name and reason for the visit, and transfers the call when needed.',
        points: ['Hindi and English', 'After-hours calls', 'Call summary for reception', 'Transfer to staff'] },
      { name: 'Appointment Booking', image: '/images/scheduling.webp',
        desc: 'Patients ask for a slot by call or WhatsApp. The agent offers open slots from the doctor’s calendar, or sends a request for reception to confirm.',
        points: ['Slots by doctor', 'Confirmation message', 'Rescheduling request', 'Reception can override'] },
      { name: 'Reminders and Follow-Up', image: '/images/workflow-automation.webp',
        desc: 'Patients who agreed to receive messages get an appointment reminder and, later, a follow-up visit reminder. Staff see who confirmed and who needs a call.',
        points: ['Appointment reminder', 'Follow-up visit date', 'Test preparation notes', 'List of patients to call'] },
      { name: 'Enquiries on WhatsApp', image: '/images/chat-support.webp',
        desc: 'A WhatsApp AI agent answers questions on doctors, specialities, fees and address from content the clinic approves. Clinical questions are passed to staff.',
        points: ['Approved information only', 'No diagnosis or advice', 'Handover to staff', 'Enquiry saved in the CRM'] },
    ],
  },
  compliance: {
    eyebrow: 'Patient Data',
    heading: 'How is patient data handled?',
    items: [
      { icon: 'approval', title: 'Consent first', desc: 'Patients agree before they receive WhatsApp reminders, and they can opt out.' },
      { icon: 'users', title: 'Access by role', desc: 'Reception, doctors and billing each see what their work needs.' },
      { icon: 'document', title: 'Written data terms', desc: 'Hosting, retention and access are agreed in the contract, with the DPDP Act, 2023 in mind.' },
      { icon: 'language', title: 'Hindi and English', desc: 'Calls, chats and reminders can be set up in both languages.' },
    ],
  },
  scope: {
    eyebrow: 'Before You Start',
    heading: 'What a clinic needs, and what stays with staff',
    items: [
      { title: 'What we need from you', points: ['Doctor list, timings and fees', 'Common patient questions', 'Rules for urgent calls', 'Access to the appointment calendar'] },
      { title: 'What stays with your staff', points: ['All medical advice', 'Emergencies', 'Sharing results that need explanation', 'Complaints and billing disputes'] },
      { title: 'Limits to know', points: ['The agent is not an emergency service', 'Reminders reduce forgetting but cannot stop every no-show', 'The agent’s answers are only as current as your timings'] },
    ],
    work: 'Related work: AGENTiX built a live website for a multi-speciality hospital, with doctor search, appointment forms and lead tracking. An OPD system with registration by form or voice agent is a prototype. See [the hospital website project](/case-studies/hospital-website-cms) and [the OPD system prototype](/case-studies/hospital-opd-system).',
  },
  faq: {
    heading: 'Healthcare Automation: Common Questions',
    items: [
      { q: 'Can an AI agent book doctor appointments?', a: 'Yes. The agent can offer open slots from a connected calendar and confirm one, or it can send a request for your reception to confirm. Each doctor can have separate timings and rules.' },
      { q: 'Will the AI give medical advice to patients?', a: 'No. AGENTiX limits the agent to information the clinic approves, such as timings, fees, location and test preparation. Clinical questions and emergencies are passed to your staff.' },
      { q: 'Can the agent speak Hindi with patients?', a: 'Yes. The voice and WhatsApp agents can be set up for Hindi and English. Try the agent with your own patient questions during the demo.' },
      { q: 'How is patient data protected?', a: 'Access is limited by role, and the clinic decides who sees what. Hosting, retention and data terms are agreed in writing before the build, keeping the DPDP Act, 2023 in mind.' },
      { q: 'Does it work with our existing clinic software?', a: 'Often, if the software has an API or a shared calendar. If not, the agent can send appointment requests to reception on WhatsApp or in a simple CRM. AGENTiX checks this before quoting.' },
      { q: 'Is it useful for a single-doctor clinic?', a: 'Yes, if the clinic misses calls or gets the same questions every day. If calls are few and reception answers them all, the clinic may not need an AI agent yet.' },
    ],
  },
  cta: {
    heading: 'Count the Calls Your Desk Misses in a Week',
    body: 'Bring that number and your common questions to a free consultation. We will show how the agent would answer them.',
    ctas: [
      { label: 'Book a Free Demo', to: '/book-a-demo', primary: true },
      { label: 'Contact AGENTiX', to: '/contact', primary: false },
    ],
  },
}
