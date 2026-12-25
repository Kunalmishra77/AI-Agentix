// AI Voice & Chat detail page. Angle: the department workflow (who gets which conversation).
// The product page is /software/ai-voice-agent; the technical explainer is /technology/voice-agent.
// Honest scope only: no result figures, clients or prices.

export default {
  slug: 'ai-voice-chat',
  heroImage: '/images/voice-chat.webp',
  meta: {
    title: 'AI Voice and Chat Agents for Business in India | AGENTiX',
    description: 'Voice and chat agents that answer enquiries, qualify leads and book meetings on WhatsApp, phone and website. By AGENTiX, Dwarka, Delhi.',
  },
  hero: {
    eyebrow: 'AI Voice & Chat',
    heading: 'Voice and Chat Agents for Your Front Desk, Sales and Support Teams',
    body: 'One set of answers for calls, WhatsApp, Instagram and website chat, with clear rules for which conversation goes to which team, and when a person takes over.',
    ctas: [
      { label: 'Book a Free Demo', to: '/book-a-demo', primary: true },
      { label: 'AI Voice Agent Product', to: '/software/ai-voice-agent', primary: false },
    ],
  },
  quickAnswer: {
    heading: 'How do voice and chat agents work together in one business?',
    text: 'A voice and chat setup lets one AI layer answer calls and messages from the same approved information, then pass each conversation to the right team. It suits businesses where the front desk, sales and support all receive enquiries on different numbers and apps. AGENTiX builds the agents, the routing rules and the shared CRM record, so a caller does not repeat what they already typed.',
    more: 'Need only one channel? Start with the [AI voice agent for business calls](/software/ai-voice-agent) or the [WhatsApp AI agent](/software/whatsapp-ai-agent). For the technical side, read [how an AI voice agent works](/technology/voice-agent).',
  },
  capabilities: {
    eyebrow: 'Team by Team',
    heading: 'What does the agent do for each department?',
    items: [
      { name: 'Front Desk', image: '/images/voice-agent.webp', icon: 'phone',
        desc: 'The voice agent answers when the desk is busy or closed, gives timings and location, and books or requests an appointment. The desk starts the day with a list of calls and what each caller wanted.',
        points: ['After-hours calls', 'Timings and directions', 'Appointment requests', 'Morning call list'] },
      { name: 'Sales', image: '/images/lead-scoring.webp', icon: 'target',
        desc: 'The chat agent asks new enquirers about need, budget and timing, then assigns the lead to a salesperson. The salesperson opens the CRM and sees the full chat or call summary.',
        points: ['Set qualifying questions', 'Lead assigned by rule', 'Chat and call summary', 'Next follow-up date'] },
      { name: 'Support', image: '/images/chat-support.webp', icon: 'escalate',
        desc: 'The agent answers repeated questions from approved content and collects details for anything else, such as an order number or photo. Support staff receive a complete request.',
        points: ['Answers from approved content', 'Order or ticket details collected', 'Complaints sent to a person', 'Open request list'] },
      { name: 'Managers', image: '/images/analytics-bi.webp', icon: 'analytics',
        desc: 'Managers see how many conversations came in, on which channel, and why people asked for a human. Unanswered questions show what to add to the agent’s information next.',
        points: ['Conversations by channel', 'Reasons for handover', 'Questions without an answer', 'Transcripts for review'] },
    ],
  },
  signature: {
    type: 'chat',
    eyebrow: 'Sample Conversation',
    heading: 'What does a handover to a person look like?',
    body: 'A scripted example: the agent collects the basics, sees a question it should not answer and passes the chat to sales.',
    note: 'Illustrative conversation, not a real customer chat. Your agent uses your own answers and rules.',
    agentName: 'AI Agent',
    status: 'Sample conversation',
    messages: [
      { from: 'user', text: 'Hi, I want to know about your weekend batches' },
      { from: 'ai', text: 'Sure. Weekend batches run on Saturday and Sunday mornings. Is this for you or for someone else?' },
      { from: 'user', text: 'For my son, class 11. Can you give a discount for two subjects?' },
      { from: 'ai', text: 'Our counsellor decides on fees, so I will pass this to them with your details. Is a call this evening fine?' },
    ],
    outcomes: ['Need and class noted', 'Fee question sent to a person', 'Call-back added to the CRM'],
  },
  process: {
    eyebrow: 'Routing',
    heading: 'How is each conversation routed?',
    steps: [
      { no: '01', title: 'Contact', text: 'A customer calls or writes on WhatsApp, Instagram or the website.' },
      { no: '02', title: 'Purpose', text: 'The agent finds out if it is a sales, booking or support matter.' },
      { no: '03', title: 'Answer or collect', text: 'It answers what is approved and collects details for the rest.' },
      { no: '04', title: 'Route', text: 'The conversation goes to the team and person you have set.' },
      { no: '05', title: 'Take over', text: 'A person continues the chat or calls back with the context.' },
      { no: '06', title: 'Review', text: 'The manager reads a sample each week and improves the answers.' },
    ],
  },
  integrations: {
    eyebrow: 'Channels',
    heading: 'Which channels can share one record?',
    body: 'These are examples. Phone lines and messaging accounts have their own approval steps, and we go through them with you before the build.',
    tools: ['Phone calls', 'WhatsApp Business API', 'Instagram DMs', 'Website chat', 'WhatsApp CRM', 'Google Calendar', 'Email', 'Your CRM via API'],
  },
  compare: {
    eyebrow: 'Side by Side',
    heading: 'Shared AI front line or separate inboxes?',
    cols: ['Situation', 'Shared voice and chat agent', 'Separate phones and inboxes'],
    rows: [
      { cap: 'Call after closing time', ai: 'Answered, with details noted', traditional: 'Missed until the next day' },
      { cap: 'Same person calls and writes', ai: 'One record in the CRM', traditional: 'Two unconnected enquiries' },
      { cap: 'Repeated questions', ai: 'Same approved answer', traditional: 'Answer depends on who replies' },
      { cap: 'Complaint', ai: 'Sent to a person with context', traditional: 'Found in a busy inbox' },
      { cap: 'Complex negotiation', ai: 'Handled by your team', traditional: 'Handled by your team' },
    ],
  },
  scope: {
    eyebrow: 'Before You Start',
    heading: 'What a voice and chat setup needs, and where it stops',
    items: [
      { title: 'What it needs from you', points: ['Written answers to common questions', 'A list of who handles what', 'Business numbers and account access', 'A person to review conversations weekly'] },
      { title: 'What stays with a person', points: ['Complaints and sensitive matters', 'Discounts and special terms', 'Medical, legal or financial advice', 'Any conversation the customer wants to have with a human'] },
      { title: 'Limits to know', points: ['Languages are Hindi and English', 'Noisy lines can cause mistakes on calls', 'The agent knows only what you give it', 'Outbound calls must follow TRAI rules'] },
    ],
    work: 'Related work: AGENTiX’s own WhatsApp and Instagram agent is live. VoiceCRM, an AGENTiX CRM for transcripts, summaries and follow-up tasks from voice calls, is a prototype. See [the AGENTiX WhatsApp and Instagram agent](/case-studies/agentix-whatsapp-crm) and [the VoiceCRM prototype](/case-studies/voicecrm-ai-calls).',
  },
  faq: {
    heading: 'Voice and Chat Agents: Common Questions',
    items: [
      { q: 'Should we start with a voice agent or a chat agent?', a: 'Start where you lose the most enquiries. If calls are missed while staff are busy, start with voice. If WhatsApp messages wait for hours, start with chat. The second channel can use the same answers later.' },
      { q: 'How does the agent know which team should get a conversation?', a: 'AGENTiX sets routing rules with you. The agent finds out the purpose, such as booking, sales or support, and sends the conversation to the team or person you named for it.' },
      { q: 'What happens when the agent does not know the answer?', a: 'The agent says that a team member will help, collects the details and passes the conversation on. The question is also listed so you can add an approved answer.' },
      { q: 'Can a customer ask for a person at any time?', a: 'Yes. A customer can ask for a person during a call or chat, and your team can take over a chat whenever they want.' },
      { q: 'Which languages can the voice and chat agents use?', a: 'AGENTiX sets up voice and chat agents for Hindi and English. Test the agent with your own sample questions during the demo.' },
      { q: 'Will staff have to learn a new system?', a: 'Staff work from one CRM screen that shows chats, call summaries and follow-ups. AGENTiX trains the team during setup and reviews the first conversations with them.' },
    ],
  },
  cta: {
    heading: 'Map Who Should Get Which Conversation',
    body: 'Tell us your numbers, apps and teams. We will sketch the routing with you in a free consultation.',
    ctas: [
      { label: 'Book a Free Demo', to: '/book-a-demo', primary: true },
      { label: 'Contact AGENTiX', to: '/contact', primary: false },
    ],
  },
}
