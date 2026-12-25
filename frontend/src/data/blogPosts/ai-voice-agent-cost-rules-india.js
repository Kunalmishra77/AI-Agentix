// Facts and sources checked on 25 December 2026 (TRAI documents listed inline).
const TRAI_THIRD = 'https://www.trai.gov.in/sites/default/files/2026-09/Regulation_18092026.pdf'
const TRAI_THIRD_PR = 'https://www.trai.gov.in/sites/default/files/2026-09/PR_No119of2026.pdf'
const TRAI_FOURTH = 'https://www.trai.gov.in/sites/default/files/2026-11/Regulation_TCCCPR_04112026.pdf'
const TRAI_SERIES = 'https://trai.gov.in/sites/default/files/2026-07/PR_No91of2026.pdf'
const TRAI_1600 = 'https://trai.gov.in/sites/default/files/2025-12/Direction_16122025.pdf'

export default {
  slug: 'ai-voice-agent-cost-rules-india',
  meta: {
    title: 'AI Voice Agent in India: Cost Drivers and TRAI Rules',
    description: 'What an AI voice agent does, what decides its cost, and the TRAI, DLT, 140 and 1600 number rules to check before your business makes automated calls.',
  },
  h1: 'AI Voice Agents in India: What They Cost and Which Calling Rules to Check',
  breadcrumbName: 'AI Voice Agent Cost and Rules',
  cardText: 'What decides the cost, what the agent can and cannot do, and the TRAI rules to check first.',
  author: 'AGENTiX Team',
  datePublished: '2026-12-25',
  dateModified: '2026-12-25',
  related: { software: ['ai-voice-agent', 'crm', 'whatsapp-ai-agent'] },
  blocks: [
    { type: 'p', text: '**Quick answer:** An AI voice agent is software that answers or makes phone calls, asks set questions and passes the details to your team. Its cost depends mainly on call minutes, setup work and integrations. Before it makes calls in India, check sender registration, customer consent, the right number series and TRAI\'s 2026 rule on declaring automated calls to your telecom provider.' },
    { type: 'p', text: 'This is general information, not legal advice. The rules changed twice in 2026, so confirm your own case with your telecom provider or a legal adviser. We read the TRAI documents linked here on 25 December 2026.' },

    { type: 'h2', text: 'What is an AI voice agent?' },
    { type: 'p', text: 'An AI voice agent is a program that holds a spoken conversation on a phone call. It turns the caller\'s speech into text, decides on a reply from your business information, and speaks the reply aloud. An older IVR menu asks callers to "press 1". A voice agent lets callers say what they need in their own words.' },
    { type: 'p', text: 'There are two very different uses. **Incoming calls** are made by the customer, and the agent works as a receptionist. **Outgoing calls** are made by your business, and most of the calling rules below are about these.' },

    { type: 'h2', text: 'What can an AI voice agent do, and what should it not do?' },
    { type: 'p', text: 'An AI voice agent is good at short, repeated calls with a clear end, such as booking a slot or noting an enquiry. It is a poor choice for calls that need judgement, sympathy or negotiation. Plan a transfer to a person from the first day.' },
    { type: 'table', head: ['Type of call', 'Good fit?', 'Why'], rows: [
      ['Answering when the office is closed', 'Yes', 'The agent can greet, take details and send a summary'],
      ['Booking or confirming an appointment', 'Yes', 'The questions are fixed and the result is clear'],
      ['Asking a new enquiry three or four basic questions', 'Yes, after checking the calling rules', 'It is an outgoing call, so consent and number series matter'],
      ['Complaints and refunds', 'Only to take details', 'An upset customer should reach a person quickly'],
      ['Price negotiation', 'No', 'It needs judgement and authority'],
      ['Medical, legal or financial advice', 'No', 'A wrong answer can harm the customer'],
    ] },

    { type: 'h2', text: 'What decides the cost of an AI voice agent?' },
    { type: 'p', text: 'The cost of an AI voice agent has two parts: a setup cost for building and testing the call flow, and a running cost that grows with call minutes. Two businesses with the same number of calls can pay different amounts because their calls differ in length, languages and integrations.' },
    { type: 'table', head: ['Cost driver', 'What makes it go up', 'What to ask the vendor'], rows: [
      ['Call minutes', 'Longer calls and more calls', 'Is billing per second, per 30 seconds or per minute?'],
      ['Telephony', 'Number rental and outgoing calls', 'Are telecom charges included or billed separately?'],
      ['Speech and AI model', 'Premium voices and longer answers', 'Is this included in the per-minute rate?'],
      ['Call flow', 'Many branches and exceptions', 'How many flows and changes are included?'],
      ['Integrations', 'Calendar, CRM or custom software', 'Which connections are ready, and which are extra work?'],
      ['Languages', 'Testing each language separately', 'Can I hear a test call in each language I need?'],
      ['Support', 'Regular reviews and script changes', 'Who listens to calls and corrects mistakes?'],
    ] },

    { type: 'h2', text: 'How do I estimate my monthly call minutes?' },
    { type: 'p', text: 'Multiply calls per month by average call length. For example, 20 calls a day for 26 working days is 520 calls. At an average of 2.5 minutes, that is 1,300 minutes a month. These are sample numbers, not a price or a promise, so use your own call log.' },
    { type: 'p', text: 'Now ask each vendor for one written figure: the total bill for that many minutes, including telecom charges and tax. This is easier to compare than a low per-minute rate with extras added later. AGENTiX does not publish a price, because the quote depends on scope. Calling is billed on usage.' },

    { type: 'h2', text: 'Which TRAI rules should a business check before making automated calls?' },
    { type: 'p', text: 'A business in India should check four things before it makes automated calls: whether it must register as a sender, whether customers have consented, which number series applies, and whether automated calling has been declared to the telecom provider. TRAI sets these rules under its commercial communications regulations, known as TCCCPR, 2018.' },
    { type: 'ul', items: [
      `**Registration.** The regulations say a sender who is not registered with a telecom provider shall not make commercial communications. TRAI quotes this rule in its [direction of 16 December 2025](${TRAI_1600}). Registration records are kept on the providers' DLT platforms. DLT means distributed ledger technology.`,
      `**Promotional calls: 140 series.** TRAI says entities of any sector must use 140 series numbers for promotional calls, and customers can block these calls on the DND registry. See its [clarification of 10 July 2026](${TRAI_SERIES}).`,
      `**Service calls: 1600 series.** The 1600 series was allocated for service and transactional calls by government and by banking, financial services and insurance entities, according to the same [December 2025 direction](${TRAI_1600}). If you run a clinic, school or shop, ask your provider which number to use for service calls.`,
      '**Consent and DND.** Keep proof of what each customer agreed to, when, and how. Ask your provider how consent must be recorded.',
    ] },

    { type: 'h2', text: 'What changed for automated calls in 2026?' },
    { type: 'p', text: `TRAI's Third Amendment, dated 18 September 2026, defines "Application-to-Person" or A2P calls. These are calls started by software without direct human dialling, including autodialling, robo-calls and artificial voice technologies. Outgoing calls by an AI voice agent appear to match this wording, so ask your provider to confirm. Read the [Third Amendment](${TRAI_THIRD}).` },
    { type: 'ul', items: [
      '**Advance declaration.** Every sender must declare the use of A2P calls to its telecom provider, along with the calling numbers. Undeclared A2P calls are treated as unsolicited commercial communication. The document says this rule starts sixty days after publication in the Official Gazette. Ask your provider for the exact date.',
      `**Enquiries.** TRAI's [press release](${TRAI_THIRD_PR}) says a business may send commercial communication on the basis of a customer's enquiry only for seven days from that enquiry. The enquiry must be in writing or digital, and the sender must keep a verifiable record.`,
      `**A charge between telecom companies.** The Third Amendment also allowed a charge of up to Rs 0.05 per minute between providers for some A2P calls. The [Fourth Amendment](${TRAI_FOURTH}) of 4 November 2026 says this part will start on a date TRAI will notify later.`,
    ] },

    { type: 'h2', text: 'What should I prepare before going live?' },
    { type: 'p', text: 'Prepare your call list, your script and your compliance answers before you pay for minutes. Most delays come from unclear questions and missing approvals, not from the software.' },
    { type: 'ol', items: [
      'Write down the one result you want from each call, such as a booked slot.',
      'List your ten most common caller questions with approved answers.',
      'Separate incoming, service and promotional calls. Do not mix them in one campaign.',
      'Get written answers from your telecom provider on registration, number series and A2P declaration.',
      'Decide who receives transferred calls and what happens when nobody picks up.',
      'Tell callers clearly that they are speaking to an automated assistant. We suggest this as good practice.',
      'Start with incoming calls or a small group, and listen to the recordings each day at first.',
    ] },
  ],
  faqsHeading: 'Frequently asked questions',
  faqs: [
    { q: 'How much does an AI voice agent cost in India?', a: 'It depends on call minutes, telephony charges, the call flow, languages and integrations. Ask for one total figure for your expected monthly minutes. AGENTiX gives a quote after understanding the scope, and calling is billed on usage.' },
    { q: 'Are AI voice calls allowed in India?', a: 'This guide does not give a yes or no answer, because it depends on the type of call, consent, registration and the number used. TRAI has rules for commercial calls and for calls started by software. Confirm your case with your telecom provider or a legal adviser.' },
    { q: 'What is the difference between the 140 and 1600 series?', a: 'The 140 series is for promotional calls by entities of any sector. The 1600 series is for service and transactional calls by government and by banking, financial services and insurance entities, according to TRAI documents checked on 25 December 2026.' },
    { q: 'Can an AI voice agent speak Hindi?', a: 'Yes, some can. The AGENTiX voice agent can be set up for Hindi and English. Ask any vendor for a test call using your own questions and customer names.' },
    { q: 'Can an AI voice agent replace my receptionist?', a: 'It can cover simple calls, busy hours and closed hours. Keep a person available for complaints, sensitive matters and anything the agent does not understand.' },
  ],
  closing: {
    heading: 'Want to hear one with your own questions?',
    text: 'AGENTiX builds an [AI voice agent and AI receptionist](/software/ai-voice-agent) for Hindi and English calls, from its office in [Dwarka, New Delhi](/locations/dwarka). [Contact us](/contact) with your approximate call volume and the type of calls you handle.',
    readNext: 'Read next: [how to choose an AI automation company in Delhi](/blog/how-to-choose-ai-automation-company-delhi), or see [WhatsApp Business API pricing in India](/blog/whatsapp-business-api-pricing-india) if your customers prefer chat.',
  },
}
