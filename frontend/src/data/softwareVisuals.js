// The picture side of each software page: hero scene, feature moments with their captions, and the order and
// tone of the blocks. Loaded only by SoftwarePage. Words that search and FAQ schema depend on are in softwarePages.js.
//   layout: hero layout of PageHero ('split' | 'wide-split' | 'top')
//   hero, scene: { k: scene name (see components/seo-pages/Scene.jsx), max?: width in px, ...props of that scene }
//   proof: one honest line about real work, with a link
//   moments: see Moment in components/seo-pages/ProductParts.jsx ('side' | 'over' | 'pair')
//   order: [block, tone]; at most one 'night' block per page
// Everything in scenes is sample data. Names are made up.

const SAT = 'Saturday, 9 January'
const chip = (kind, text) => ({ chip: kind, text })
const who = (text, sub) => ({ text, sub, avatar: true })

export const SOFTWARE_VISUALS = {
  crm: {
    layout: 'top',
    hero: {
      k: 'flow', widths: [1, 1.75], label: 'A WhatsApp enquiry becomes a card in the sales pipeline and moves to Visit booked',
      items: [
        { k: 'chat', customer: 'Kavya Menon', status: 'New enquiry', messages: [
          { from: 'customer', text: 'Hi, 3 seater sofa ka price?', time: '11:20' },
          { from: 'agent', text: 'Namaste Kavya ji! ₹42,000 se start hai. Showroom kab aana chahenge?', time: '11:22' },
          { from: 'customer', text: 'Saturday evening', time: '11:23' },
        ] },
        { k: 'pipeline', title: 'Showroom leads', active: true, columns: [
          { title: 'New', count: 6, cards: [{ name: 'Harsh Gupta', need: 'Dining table', source: 'website' }, { name: 'Anika Das', need: 'Office chairs, 12', source: 'instagram' }] },
          { title: 'Contacted', count: 4, cards: [{ name: 'Imran Khan', need: 'King size bed', source: 'call' }] },
          { title: 'Visit booked', count: 3, cards: [{ name: 'Kavya Menon', need: '3 seater sofa', source: 'whatsapp', moved: true }, { name: 'Dev Saxena', need: 'Wardrobe', source: 'whatsapp' }] },
        ] },
      ],
    },
    proof: { text: 'This is our own product. It is live, with a shared WhatsApp inbox and a lead board.', label: 'See the AGENTiX CRM', to: '/case-studies/agentix-whatsapp-crm' },
    moments: [
      {
        layout: 'side', span: 7, title: 'Everyone knows who to call next',
        text: 'Leads arrive in Excel sheets, personal phones, ad portals and WhatsApp chats. Here they sit in one list that the whole team can see.',
        points: [
          ['Your own stages', 'New, Contacted, Visit booked, Won, or whatever you call them.'],
          ['Hot, warm and cold tags', 'So the right people get called first.'],
          ['Follow-up reminders', 'The person who owns the lead is reminded. Messages can go out on WhatsApp with approved templates.'],
        ],
        scene: { k: 'record', title: 'Follow-ups due today', sub: SAT, highlight: 0, end: '4 due',
          columns: [{ key: 'l', label: 'Lead', width: '1.6fr' }, { key: 'o', label: 'Owner', width: '1fr', wide: true }, { key: 'w', label: 'Call at', width: '5em' }, { key: 't', label: 'Tag', width: '5em', align: 'right' }],
          rows: [
            { l: who('Kavya Menon', 'Asked for sofa photos'), o: 'Priya', w: '11:00', t: chip('hot', 'Hot') },
            { l: who('Harsh Gupta', 'Comparing two sizes'), o: 'Aman', w: '12:30', t: chip('warn', 'Warm') },
            { l: who('Imran Khan', 'Wants delivery date'), o: 'Priya', w: '3:00', t: chip('hot', 'Hot') },
            { l: who('Anika Das', 'Will decide in February'), o: 'Aman', w: '5:15', t: chip('info', 'Cold') },
          ] },
      },
      {
        layout: 'pair', span: 5,
        items: [
          { title: 'The chat sits beside the lead', text: 'Anyone can read what was said last before they call. Leads from Meta ads, Google and Shopify come straight in, with nothing copied by hand.',
            scene: { k: 'lead', name: 'Kavya Menon', need: '3 seater sofa', heat: 'hot', fields: [{ label: 'Budget', value: '₹40,000 to 50,000' }, { label: 'Owner', value: 'Priya' }], next: 'Showroom, Sat 6 pm' } },
          { title: 'Reports your owner reads', text: 'New leads, follow-ups due today, and leads won or lost, by source and by team member.',
            scene: { k: 'dashboard', title: 'This week', sub: '4 to 9 January', figures: [{ value: '61', label: 'New leads' }, { value: '14', label: 'Follow-ups due' }, { value: '9', label: 'Won' }, { value: '5', label: 'Lost' }],
              chart: { title: 'New leads by day', data: [['Mon', 8], ['Tue', 11], ['Wed', 9], ['Thu', 7], ['Fri', 12], ['Sat', 14]] } } },
        ],
      },
    ],
    order: [['def'], ['m0', 'alt'], ['m1'], ['limits', 'night'], ['start'], ['compare', 'alt']],
  },

  'whatsapp-ai-agent': {
    layout: 'split',
    hero: { k: 'chat', max: 560, customer: 'Neha Verma', messages: [
      { from: 'customer', text: 'Hello, root canal ka kitna lagega?', time: '9:14' },
      { from: 'agent', text: 'Namaste! Main clinic ka AI assistant hoon. Doctor check karke exact fees batate hain. Appointment book kar doon?', time: '9:14' },
      { from: 'customer', text: 'Haan, but pain bahut hai. Kisi se baat ho sakti hai?', time: '9:15' },
      { from: 'agent', text: 'Bilkul. Main abhi front desk ko connect karti hoon.', time: '9:15' },
    ], handover: { to: 'Priya Nair', note: 'Patient in pain, full chat attached' }, label: 'WhatsApp chat: the AI agent answers a clinic patient, then hands the chat to a person at the front desk. Sample data' },
    proof: { text: 'In our own product, the agent offers slots and books an appointment inside the chat.', label: 'See the AGENTiX CRM', to: '/case-studies/agentix-whatsapp-crm' },
    moments: [
      {
        layout: 'over', title: 'It asks, books and saves in the same chat',
        text: 'It collects name, need and budget before your team calls, books a slot in your calendar, and sends reminders with approved WhatsApp templates.',
        scene: { k: 'flow', label: 'The agent asks questions on WhatsApp, books a slot in the calendar and saves the lead', phoneCount: 2, items: [
          { k: 'chat', customer: 'Aarav Jain', messages: [
            { from: 'customer', text: 'Class 11 maths ka batch hai?', time: '7:40' },
            { from: 'agent', text: 'Ji haan, 5 baje aur 7 baje. Demo class kab aana hai?', time: '7:40' },
            { from: 'customer', text: 'Saturday 5 baje', time: '7:41' },
          ] },
          { k: 'calendar', title: 'Demo classes', slots: [{ time: '4:00', by: 'Isha M.' }, { time: '5:00', by: 'Aarav J.', booked: true }, { time: '6:00' }, { time: '7:00', by: 'Kabir A.' }, { time: '7:30' }, { time: '8:00' }], active: true },
          { k: 'lead', name: 'Aarav Jain', heat: 'warm', need: 'Class 11 maths', fields: [{ label: 'Batch', value: '5 pm' }], next: 'Demo, Sat 5 pm' },
        ] },
      },
      {
        layout: 'side', span: 7, flip: true, title: 'It answers only what you approve',
        text: 'Timings, fees, location and availability come from the information you give it. When a question falls outside, a person gets the chat.',
        points: [['You can step in at any time', 'Your team sees the full chat and can take over.'], ['You correct it as you go', 'Read the chats daily in the first week and add missing questions.']],
        scene: { k: 'record', title: 'Approved answers', sub: 'Dental clinic', highlight: 3,
          columns: [{ key: 'q', label: 'Customer asks', width: '1.4fr' }, { key: 'a', label: 'Reply', width: '1.4fr', wide: true }, { key: 's', label: 'Who replies', width: '7.4em', align: 'right' }],
          rows: [
            { q: 'Are you open on Sunday?', a: 'Closed. Mon to Sat, 10 to 7', s: chip('ok', 'AI agent') },
            { q: 'Where is the clinic?', a: 'Sends the map location', s: chip('ok', 'AI agent') },
            { q: 'Consultation fee?', a: 'Fixed answer from the clinic', s: chip('ok', 'AI agent') },
            { q: 'Which medicine should I take?', a: 'Not answered by the agent', s: chip('hot', 'A person') },
          ] },
      },
      {
        layout: 'side', span: 8, title: 'One inbox, with a person in charge',
        text: 'This is the real AGENTiX inbox with demo data: the chat in the middle, the contact and booking beside it.',
        scene: { k: 'screen', name: 'agentix-conversations', alt: 'AGENTiX shared inbox with a WhatsApp chat in which the AI agent books an appointment', caption: 'AGENTiX inbox, demo data' },
      },
    ],
    order: [['def'], ['m0', 'alt'], ['m1'], ['limits', 'night'], ['m2'], ['compare', 'alt']],
  },

  'ai-voice-agent': {
    layout: 'split',
    hero: { k: 'call', max: 620, title: 'Incoming call', sub: 'Answered by the AI receptionist', time: '0:46', played: 0.8, lines: [
      { who: 'ai', text: 'Namaste, Sunrise Physiotherapy. Kaise madad karun?' },
      { who: 'Meera', text: 'Kal shaam ka appointment mil jayega?' },
      { who: 'ai', text: 'Kal 6 baje ya 6:30 baje khaali hai.' },
      { who: 'Meera', text: '6:30 theek hai.' },
    ], result: 'Booked: tomorrow, 6:30 pm', label: 'Incoming phone call answered by the AI receptionist, which offers two slots and books one. Sample data' },
    proof: { text: 'We have built a working prototype of a calling dashboard, with call outcomes and follow-up tasks.', label: 'See VoiceCRM', to: '/case-studies/voicecrm-ai-calls' },
    moments: [
      {
        layout: 'pair', span: 7,
        items: [
          { title: 'It answers when the desk is busy or closed', text: 'It greets the caller, asks the questions you set, and offers open slots from your calendar. Nobody has to call back.',
            scene: { k: 'calendar', title: 'Physiotherapy, Room 1', sub: 'Tuesday, 12 January', days: [['Mon', 11], ['Tue', 12], ['Wed', 13], ['Thu', 14], ['Fri', 15], ['Sat', 16]], day: 1, chip: 'Booked by phone',
              slots: [{ time: '5:00', by: 'Suresh P.' }, { time: '5:30', by: 'Anika D.' }, { time: '6:00' }, { time: '6:30', by: 'Meera S.', booked: true }, { time: '7:00' }, { time: '7:30', by: 'Karan J.' }], note: 'Confirmed on the call' } },
          { title: 'Your team gets the summary', text: 'Who called, what they wanted, and what to do next.',
            scene: { k: 'lead', title: 'Call summary', name: 'Meera Sethi', heat: 'warm', need: 'Knee pain, first visit', source: 'call', fields: [{ label: 'Call length', value: '46 seconds' }], next: 'Visit, Tue 6:30 pm', note: 'Transcript attached' } },
        ],
      },
      {
        layout: 'over', title: 'New lead? It calls soon after',
        text: 'When someone enquires on your website or ads, the agent can call, ask a few questions and pass the details on. Calling rules apply, so keep a record of each enquiry.',
        scene: { k: 'flow', label: 'A website enquiry is saved, the AI agent calls the person, and the answers go to the sales team', phoneCount: 2, items: [
          { k: 'lead', title: 'Website enquiry', name: 'Arjun Rao', heat: 'warm', need: 'Shop on rent', source: 'website', fields: [{ label: 'Received', value: '4:05 pm' }], next: 'Call now', note: 'Enquiry record kept' },
          { k: 'call', sub: 'Calling Arjun Rao', time: '0:52', active: true, lines: [{ who: 'ai', text: 'Arjun ji, aapne shop ke liye enquiry ki thi. Kitna area chahiye?' }, { who: 'Arjun', text: '400 square feet, ground floor.' }], result: 'Details noted' },
          { k: 'record', title: 'For the sales team', sub: 'New today', highlight: 0, columns: [{ key: 'n', label: 'Lead', width: '1.5fr' }, { key: 's', label: 'Status', width: '6.4em', align: 'right' }], rows: [{ n: { text: 'Arjun Rao', sub: '400 sq ft, ground floor' }, s: chip('hot', 'Call back') }, { n: { text: 'Neha Verma', sub: 'Office, 2 cabins' }, s: chip('ok', 'Visit set') }, { n: { text: 'Kabir Ali', sub: 'Godown' }, s: chip('muted', 'Not now') }] },
        ] },
      },
      {
        layout: 'side', span: 6, title: 'When the caller is confused, a person takes over',
        text: 'It transfers the call to your team or takes a message for a callback. You can step in at any time.',
        scene: { k: 'call', title: 'Call in progress', sub: 'Suresh Pillai', time: '1:12', played: 0.9, lines: [{ who: 'Suresh', text: 'Mere bill mein galat amount hai, do baar likha hai.' }, { who: 'ai', text: 'Samajh gayi. Billing team se baat karwati hoon.' }], result: 'Transferred to Ritu, billing' },
      },
    ],
    order: [['def'], ['m0', 'alt'], ['m1', 'night'], ['m2'], ['limits', 'alt'], ['compare']],
    faqTone: 'alt',
  },

  'instagram-automation': {
    layout: 'wide-split',
    hero: { k: 'instagram', label: 'A comment with the word PRICE gets a public reply and a direct message with the details, sample data' },
    proof: { text: 'It runs on SocialFlow, our own product, which is live.', label: 'See SocialFlow', to: '/case-studies/socialflow-instagram-automation' },
    moments: [
      {
        layout: 'over', title: 'The comment becomes a lead',
        text: 'The DM asks for a phone number and saves it. The lead goes to your CRM, and a person in your team can take the chat.',
        scene: { k: 'flow', widths: [1, 1.3], label: 'An Instagram message with a phone number is saved as a new lead in the pipeline', items: [
          { k: 'lead', name: 'Neha Verma', heat: 'warm', need: 'Cotton kurta set, M', source: 'instagram', fields: [{ label: 'Phone', value: '98xxx xx210' }, { label: 'Asked', value: 'COD available?' }], next: 'Confirm order', note: 'Saved from the DM' },
          { k: 'pipeline', title: 'Instagram orders', active: true, columns: [
            { title: 'New DM', count: 9, cards: [{ name: 'Simran Kaur', need: 'Dupatta, red', source: 'instagram' }, { name: 'Pooja Nair', need: 'Size chart', source: 'instagram' }] },
            { title: 'Number shared', count: 5, cards: [{ name: 'Neha Verma', need: 'Kurta set, M', source: 'instagram', moved: true }, { name: 'Ritu Malik', need: '2 kurta sets', source: 'instagram' }] },
            { title: 'Ordered', count: 4, cards: [{ name: 'Anika Das', need: 'Kurta set, L', source: 'whatsapp' }] },
          ] },
        ] },
      },
      {
        layout: 'side', span: 8, flip: true, title: 'You choose the word',
        text: 'Pick a post or Reel, set the keyword, and write the reply once. This is the rule screen from SocialFlow, redrawn here with demo data.',
        scene: { k: 'screen', name: 'socialflow-comment-dm', alt: 'SocialFlow comment-to-DM rule for a post that asks people to comment PRICE', caption: 'SocialFlow, demo data' },
      },
    ],
    order: [['def'], ['m0', 'alt'], ['m1'], ['limits', 'night'], ['start'], ['compare', 'alt']],
  },

  'whatsapp-marketing': {
    layout: 'wide-split',
    hero: { k: 'campaign', title: 'Winter service offer', message: 'Namaste Rohit ji, your geyser service is due. Book this week and pick your own time. Reply STOP to opt out.', button: 'Pick a time', sent: 480, delivered: 451, read: 362, replied: 58,
      label: 'A WhatsApp campaign to 480 opted-in customers with delivered, read and replied counts, sample data' },
    moments: [
      {
        layout: 'side', span: 7, title: 'It starts with a yes',
        text: 'WhatsApp needs the customer’s permission before you send offers. We keep who agreed, where and when, and take people off the list when they say stop.',
        scene: { k: 'record', title: 'Contact permissions', sub: 'Before the campaign goes out', highlight: 3,
          columns: [{ key: 'n', label: 'Customer', width: '1.4fr' }, { key: 'h', label: 'Agreed', width: '1.5fr', wide: true }, { key: 's', label: 'Status', width: '7em', align: 'right' }],
          rows: [
            { n: who('Rohit Sharma', '12 November'), h: 'Service form', s: chip('ok', 'Opted in') },
            { n: who('Anika Das', '3 December'), h: 'At checkout', s: chip('ok', 'Opted in') },
            { n: who('Karan Joshi', '18 December'), h: 'In a WhatsApp chat', s: chip('ok', 'Opted in') },
            { n: who('Simran Kaur', 'Replied STOP'), h: 'Removed today', s: chip('hot', 'Stopped') },
          ] },
      },
      {
        layout: 'over', title: 'Every reply lands in the CRM',
        text: 'Your team, or an AI agent, follows up from the same place. Nothing stays on one person’s phone.',
        scene: { k: 'flow', widths: [1, 1], label: 'A customer replies to a campaign and the reply is saved as a lead in the CRM', items: [
          { k: 'chat', customer: 'Rohit Sharma', status: 'Replied to the winter offer', messages: [
            { from: 'agent', text: 'Your geyser service is due. Book this week and pick your own time.', time: '10:00' },
            { from: 'customer', text: 'Sunday ko aa sakte ho?', time: '10:18' },
            { from: 'agent', text: 'Sunday 11 baje technician free hai. Book kar dein?', time: '10:18' },
            { from: 'customer', text: 'Yes', time: '10:19' },
          ] },
          { k: 'lead', title: 'Campaign reply', name: 'Rohit Sharma', heat: 'hot', need: 'Geyser service', active: true, fields: [{ label: 'Campaign', value: 'Winter service offer' }], next: 'Visit, Sun 11 am' },
        ] },
      },
      {
        layout: 'side', span: 6, flip: true, title: 'Meta checks the message first',
        text: 'Templates need approval before they can start a conversation. We help you write them: clear words, a real sample, one purpose each. Meta takes the decision.',
        scene: { k: 'record', title: 'Message templates', sub: 'WhatsApp Business Platform', icon: 'whatsapp', highlight: -1,
          columns: [{ key: 'n', label: 'Template', width: '1.6fr' }, { key: 's', label: 'Status', width: '6.6em', align: 'right' }],
          rows: [
            { n: { text: 'Service reminder', sub: 'Utility' }, s: chip('ok', 'Approved') },
            { n: { text: 'Winter service offer', sub: 'Marketing' }, s: chip('ok', 'Approved') },
            { n: { text: 'New year greeting', sub: 'Marketing' }, s: chip('warn', 'In review') },
            { n: { text: 'Big offer!!!', sub: 'Marketing, wording unclear' }, s: chip('muted', 'Rejected') },
          ] },
      },
    ],
    order: [['def'], ['m0', 'alt'], ['m1', 'night'], ['m2'], ['limits', 'alt'], ['compare']],
    faqTone: 'alt',
  },

  'hospital-management': {
    layout: 'top',
    hero: {
      k: 'flow', widths: [1.55, 1], label: 'A patient in the OPD queue and the same patient’s visit record, shared by every desk', items: [
        { k: 'record', title: 'OPD today', sub: SAT, end: '24 patients',
          columns: [{ key: 't', label: 'Token', width: '3.4em' }, { key: 'p', label: 'Patient', width: '1.4fr' }, { key: 'd', label: 'Doctor', width: '1.3fr', wide: true }, { key: 's', label: 'Now at', width: '7em', align: 'right' }],
          rows: [
            { t: '11', p: { text: 'Simran Kaur', sub: '10:15 am' }, d: 'Dr Mehta, Medicine', s: chip('ok', 'Pharmacy') },
            { t: '12', p: { text: 'Dev Saxena', sub: '10:30 am' }, d: 'Dr Mehta, Medicine', s: chip('hot', 'With doctor') },
            { t: '13', p: { text: 'Anika Das', sub: '10:45 am' }, d: 'Dr Rao, Child care', s: chip('info', 'Vitals') },
          ] },
        { k: 'record', title: 'Dev Saxena', sub: 'Visit record, token 12', icon: 'document', active: true, highlight: 1,
          columns: [{ key: 'a', label: 'Desk', width: '1.5fr' }, { key: 's', label: 'Status', width: '6em', align: 'right' }],
          rows: [
            { a: { text: 'Registration, vitals', sub: '10:12 to 10:24 am' }, s: chip('ok', 'Done') },
            { a: { text: 'Consultation', sub: 'Dr Mehta' }, s: chip('hot', 'Now') },
            { a: { text: 'Pharmacy and bill', sub: 'Next' }, s: chip('muted', 'Waiting') },
          ] },
      ],
    },
    proof: { text: 'We have built a working prototype that follows a patient from registration to pharmacy, with a visit tracker in English and Hindi.', label: 'See the prototype', to: '/case-studies/hospital-opd-system' },
    moments: [
      {
        layout: 'side', span: 8, title: 'The doctor sees the whole patient',
        text: 'History, vitals and past notes on one screen. This is our hospital software prototype with a fictional patient. It is not medical advice.',
        scene: { k: 'screen', name: 'agentix-hims-doctor', alt: 'Agentix HIMS prototype doctor workspace with a patient summary and a drug interaction alert', caption: 'Prototype, fictional patient' },
      },
      {
        layout: 'pair', span: 5,
        items: [
          { title: 'The patient knows when to come', text: 'Appointment reminders can go out on WhatsApp, if included in the scope.',
            scene: { k: 'chat', customer: 'Anika Das', status: 'Appointment reminder', messages: [
              { from: 'agent', text: 'Reminder: Dr Rao, kal 10:45 baje. Token 13.', time: '6:00' },
              { from: 'customer', text: 'Thoda late ho sakta hai, 11:15?', time: '6:08' },
              { from: 'agent', text: '11:15 khaali hai. Appointment badal diya hai.', time: '6:08' },
            ] } },
          { title: 'Every charge on one list', text: 'Medicines are issued against the prescription, and the desk sees which payments are pending.',
            scene: { k: 'record', title: 'Billing desk', sub: SAT, icon: 'invoice', highlight: 1,
              columns: [{ key: 'p', label: 'Patient', width: '1.4fr' }, { key: 'f', label: 'For', width: '1.6fr', wide: true }, { key: 'a', label: 'Amount', width: '4.4em', align: 'right' }, { key: 's', label: 'Status', width: '5.4em', align: 'right' }],
              rows: [
                { p: 'Simran Kaur', f: 'Consultation, medicines', a: '₹1,140', s: chip('ok', 'Paid') },
                { p: 'Vikram Bedi', f: 'Consultation, dressing', a: '₹950', s: chip('hot', 'Pending') },
                { p: 'Ritu Malik', f: 'Follow-up visit', a: '₹300', s: chip('ok', 'Paid') },
                { p: 'Suresh Pillai', f: 'Consultation, ECG', a: '₹1,250', s: chip('ok', 'Paid') },
              ] } },
        ],
      },
    ],
    order: [['def'], ['m0', 'alt'], ['m1'], ['set', 'alt'], ['limits', 'night'], ['compare', 'alt']],
  },

  'property-management': {
    layout: 'wide-split',
    hero: { k: 'record', title: 'Rooms today', sub: 'Saturday, 9 January', end: '3 properties', highlight: 1,
      columns: [{ key: 'u', label: 'Unit', width: '1fr' }, { key: 'g', label: 'Guest', width: '1.4fr' }, { key: 'n', label: 'Stay', width: '1fr', wide: true }, { key: 's', label: 'Status', width: '7.2em', align: 'right' }],
      rows: [
        { u: { text: '101', sub: 'Studio' }, g: 'Meera Sethi', n: '42 nights', s: chip('ok', 'Occupied') },
        { u: { text: '102', sub: 'Studio' }, g: 'Arjun Rao', n: '3 nights', s: chip('hot', 'Arriving 2 pm') },
        { u: { text: '201', sub: 'One bedroom' }, g: 'No guest', n: 'Free till Tue', s: chip('warn', 'Cleaning') },
        { u: { text: '202', sub: 'One bedroom' }, g: 'Kavya Menon', n: '12 nights', s: chip('ok', 'Occupied') },
        { u: { text: '301', sub: 'Two bedroom' }, g: 'Imran Khan', n: 'From Monday', s: chip('info', 'Booked') },
      ], label: 'List of rooms with guest, length of stay and status, sample data' },
    proof: { text: 'Live today: a multi-property platform for a serviced-apartment group, from reservations and billing to payroll and an owner portal.', label: 'See the project', to: '/case-studies/serviced-apartment-pms' },
    moments: [
      {
        layout: 'over', title: 'The front desk checks out, housekeeping already knows',
        text: 'One change updates the room, the bill and the task list. Nobody has to call upstairs to ask if 201 is ready.',
        scene: { k: 'flow', widths: [1, 1.15], label: 'A guest folio is closed and the room appears on the housekeeping list', items: [
          { k: 'invoice', number: 'F-0318', customer: 'Dev Saxena, unit 201', items: [{ name: 'Room, 4 nights', qty: 4, rate: 3200 }, { name: 'Extra bed', qty: 1, rate: 800 }], gst: 5, status: 'paid', due: 'Checked out 11:10 am', reminder: null },
          { k: 'record', title: 'Housekeeping', sub: 'Tasks for today', active: true, highlight: 0, columns: [{ key: 'u', label: 'Unit', width: '1.5fr' }, { key: 'w', label: 'With', width: '1fr', wide: true }, { key: 's', label: 'Status', width: '6.6em', align: 'right' }], rows: [
            { u: { text: '201', sub: 'Full clean after check-out' }, w: 'Sunita', s: chip('hot', 'Started') },
            { u: { text: '102', sub: 'Ready before 2 pm' }, w: 'Sunita', s: chip('ok', 'Done') },
            { u: { text: '101', sub: 'Weekly linen change' }, w: 'Ramesh', s: chip('warn', 'Next') },
            { u: { text: '202', sub: 'Tap leaking, bathroom' }, w: 'Ramesh', s: chip('warn', 'Next') },
          ] },
        ] },
      },
      {
        layout: 'side', span: 7, flip: true, title: 'Each owner sees only their own units',
        text: 'Serviced apartments have long stays, many owners and monthly settlements. The owner login shows unit-wise income and expenses, and nobody else’s.',
        scene: { k: 'record', title: 'Owner view', sub: 'December, units 101 and 202', icon: 'chart', highlight: 3,
          columns: [{ key: 'a', label: 'Item', width: '1.6fr' }, { key: 'b', label: '101', width: '5em', align: 'right' }, { key: 'c', label: '202', width: '5em', align: 'right' }],
          rows: [
            { a: 'Nights booked', b: '28', c: '24' },
            { a: 'Income', b: '₹70,000', c: '₹81,600' },
            { a: 'Cleaning and repairs', b: '₹6,200', c: '₹8,400' },
            { a: { text: 'Balance' }, b: { text: '₹63,800' }, c: { text: '₹73,200' } },
          ], note: 'Before owner sharing terms' },
      },
    ],
    order: [['def'], ['m0', 'alt'], ['m1', 'night'], ['set'], ['limits', 'alt'], ['compare']],
    faqTone: 'alt',
  },

  'gym-management': {
    layout: 'split',
    hero: { k: 'record', max: 620, title: 'Renewals this week', sub: 'Your gym', highlight: 0, end: '4 members',
      columns: [{ key: 'm', label: 'Member', width: '1.5fr' }, { key: 'p', label: 'Plan', width: '1fr', wide: true }, { key: 's', label: 'Status', width: '7.8em', align: 'right' }],
      rows: [
        { m: who('Karan Joshi', 'Ends today'), p: '6 months', s: chip('hot', 'Reminder sent') },
        { m: who('Pooja Nair', 'Ends Monday'), p: '3 months', s: chip('warn', 'Due') },
        { m: who('Aman Verma', 'Ended 6 January'), p: '12 months', s: chip('hot', 'Overdue') },
        { m: who('Ritu Malik', 'Till 8 July'), p: '6 months', s: chip('ok', 'Renewed') },
      ], label: 'Gym members whose plans end this week, with reminder and renewal status, sample data' },
    proof: { text: 'A neighbourhood gym runs on it today: Hindi-first, made for a phone, a renewal in three taps, and a face-recognition check-in kiosk.', label: 'See the gym CRM', to: '/case-studies/gym-crm' },
    moments: [
      {
        layout: 'side', span: 5, flip: true, title: 'The whole gym on the owner’s phone',
        text: 'This is the real app, in Hindi, with demo data. The first screen shows who came, whose fees are due and who to call.',
        points: [['Who is due', 'Plans that end today, this week or are already overdue.'], ['Who came', 'Check-ins per member, so you can see who has stopped coming.'], ['Who asked', 'New enquiries and trial visits, followed up until they join or say no.']],
        scene: { k: 'screen', max: 340, name: 'gym-crm-today', alt: 'Today screen of the gym CRM on a phone in Hindi, showing members, check-ins, fees due and calls', caption: 'Gym CRM, demo data' },
      },
      {
        layout: 'over', title: 'The reminder goes out before the plan ends',
        text: 'It uses an approved WhatsApp template. The member replies, pays at the desk or by UPI, and the new date is saved.',
        scene: { k: 'flow', widths: [1, 1], label: 'A WhatsApp renewal reminder, the member’s reply and the renewed plan', items: [
          { k: 'chat', customer: 'Karan Joshi', status: 'Renewal reminder', messages: [
            { from: 'agent', text: 'Karan ji, aapka 6 month plan aaj khatam ho raha hai. Renew karein?', time: '9:00' },
            { from: 'customer', text: 'Haan, same plan. Shaam ko pay karunga', time: '9:12' },
            { from: 'agent', text: 'Done. Front desk ko bata diya hai.', time: '9:12' },
          ] },
          { k: 'record', title: 'Karan Joshi', sub: 'Member since 2024', icon: 'lead', active: true, highlight: 2, columns: [{ key: 'a', label: 'Plan', width: '1.5fr' }, { key: 's', label: 'Status', width: '6em', align: 'right' }], rows: [
            { a: { text: '6 months', sub: 'Till 9 July 2026' }, s: chip('muted', 'Ended') }, { a: { text: '6 months', sub: 'Till 9 January 2027' }, s: chip('muted', 'Ends today') }, { a: { text: '6 months', sub: 'Till 9 July 2027' }, s: chip('ok', 'Renewed') },
          ] },
        ] },
      },
    ],
    order: [['def'], ['m0', 'alt'], ['m1'], ['limits', 'night'], ['compare', 'alt']],
  },

  'custom-software-development': {
    layout: 'wide-split',
    hero: { k: 'document', title: 'Your order form, as software', sub: 'Drawn from the paper you use today', issuer: 'Order form', issuerField: null, kind: 'Dealer copy', status: 'Draft screen',
      lines: [{ label: 'Dealer', value: 'Gupta Traders', field: 'Dealer' }, { label: 'Item', value: 'Basin mixer', field: 'Item' }, { label: 'Quantity', value: '24', field: 'Quantity' }, { label: 'Discount', value: '8%', field: 'Discount' }, { label: 'Approved by', value: 'Sales head', field: 'Approval' }],
      note: 'Your steps, your words', label: 'A paper order form turned into fields of a software screen, sample data' },
    proof: { text: 'In development now: a CRM for a bathroom-fittings manufacturer, with leads, dealers, catalogue, quotations, orders and service tickets.', label: 'See the project', to: '/case-studies/manufacturer-crm' },
    moments: [
      {
        layout: 'side', span: 7, title: 'Your approvals, in your order',
        text: 'Ready tools ask you to change. Here the software follows the steps your team already takes, and each person sees only what they should.',
        scene: { k: 'record', title: 'Orders waiting for approval', sub: 'Sales head’s view', highlight: 0,
          columns: [{ key: 'o', label: 'Order', width: '1.5fr' }, { key: 'd', label: 'Discount', width: '4.6em', wide: true }, { key: 'v', label: 'Value', width: '5em', align: 'right' }, { key: 's', label: 'Step', width: '7em', align: 'right' }],
          rows: [
            { o: { text: 'Gupta Traders', sub: '24 basin mixers' }, d: '8%', v: '₹1,03,200', s: chip('hot', 'Your turn') },
            { o: { text: 'Shree Sanitary', sub: '60 health faucets' }, d: '5%', v: '₹38,400', s: chip('warn', 'Accounts') },
            { o: { text: 'Bedi Hardware', sub: '12 shower sets' }, d: '0%', v: '₹74,900', s: chip('ok', 'Dispatch') },
            { o: { text: 'Rao Interiors', sub: '6 basins' }, d: '3%', v: '₹21,600', s: chip('ok', 'Dispatch') },
          ] },
      },
      {
        layout: 'side', span: 8, flip: true, title: 'What a custom build looks like',
        text: 'This is the manufacturer’s dashboard: leads, orders, sales against target and open service tickets, on one screen.',
        scene: { k: 'screen', name: 'manufacturer-crm-dashboard', alt: 'Manufacturer CRM dashboard with open leads, orders, a sales against target chart and service tickets', caption: 'In development, demo data' },
      },
    ],
    order: [['def'], ['m0', 'night'], ['m1'], ['set', 'alt'], ['start'], ['limits', 'alt'], ['compare']],
    faqTone: 'alt',
  },
}

// /software hub: ready products as picture tiles of different weight, built systems as a list beside one scene.
const v = SOFTWARE_VISUALS
export const CATALOGUE = {
  ready: [
    { slug: 'crm', className: 'lg:col-span-7', line: 'Every lead, chat and follow-up in one list.', scene: { ...v.crm.hero.items[1], active: false } },
    { slug: 'whatsapp-ai-agent', className: 'lg:col-span-5', line: 'Answers in Hindi and English, then calls your team in.', scene: { ...v['whatsapp-ai-agent'].hero, messages: v['whatsapp-ai-agent'].hero.messages.slice(0, 2), handover: undefined } },
    { slug: 'ai-voice-agent', className: 'lg:col-span-5', line: 'Picks up when your team cannot.', scene: v['ai-voice-agent'].hero },
    { slug: 'instagram-automation', className: 'lg:col-span-7', line: 'Comments and DMs become leads.', scene: v['instagram-automation'].hero },
    { slug: 'whatsapp-marketing', className: 'lg:col-span-12', wide: true, line: 'Approved offers and reminders to customers who agreed.', scene: v['whatsapp-marketing'].hero },
  ],
  built: [
    { slug: 'hospital-management', line: 'OPD, patient records, pharmacy and billing' },
    { slug: 'property-management', line: 'Rooms, bills, housekeeping and owner access' },
    { slug: 'gym-management', line: 'Members, renewals, check-ins and enquiries' },
    { slug: 'custom-software-development', line: 'When no ready tool matches your process' },
  ],
  builtScene: v['property-management'].hero,
}
