// Location pages. Only 4 pages; the office is in Dwarka only. Dwarka owns office / visit questions,
// West Delhi owns "how it works for a business in my area" questions (docs/seo/query-map.md).
// Per page: meta, h1, lead (hero line), quickAnswer (opening passage), visual (same shape as softwareVisuals.js: layout, hero,
// proof, moments, order; Dwarka has no hero scene, it shows the visit card), set / limits / start blocks,
// faqs ([{ q, a }] or [{ q, rich }], see softwarePages.js), breadcrumb, path. Scenes hold sample data only.
// No "branch office" wording anywhere.

const chip = (kind, text) => ({ chip: kind, text })
const HOME = { name: 'Home', path: '/' }

export const LOCATION_PAGES = {
  dwarka: {
    slug: 'dwarka',
    name: 'Dwarka',
    meta: {
      title: 'Software Company in Dwarka, Delhi | AGENTiX',
      description: 'AGENTiX is a software and AI company in Sector 5, Dwarka, New Delhi. WhatsApp CRM, AI voice agents and custom software for local businesses. Book a demo.',
    },
    h1: 'Software company in Dwarka, New Delhi',
    lead: 'Come and see it working. Our office is in Sector 5, on the third floor of Pankaj Arcade.',
    quickAnswer: 'AGENTiX is a software and AI company in Sector 5, Dwarka, New Delhi. We build WhatsApp CRM, AI voice agents and custom software for local businesses in Dwarka, West Delhi and across India. Visit by appointment, Monday to Saturday, 10 AM to 7 PM.',
    visual: {
      moments: [
        {
          layout: 'side', span: 7, title: 'Bring three things to the first meeting',
          text: 'They show quickly whether you need a CRM, automatic replies or custom software.',
          points: [
            ['Your last 20 enquiries', 'From WhatsApp, calls, Instagram or walk-ins.'],
            ['The Excel sheet or register you use today', 'A photo is fine too.'],
            ['The three questions customers ask most', 'We use them in the demo.'],
          ],
          scene: { k: 'document', title: 'Your enquiry register', sub: 'A page from the front desk', issuer: 'Enquiries, 9 January', issuerField: null, kind: 'Handwritten register', status: 'Ready to import',
            lines: [{ label: '1. Neha', value: 'Class 10 fees', field: 'Neha' }, { label: '2. Imran', value: 'Timings?', field: 'Imran' }, { label: '3. Ritu', value: 'Call after 6', field: 'Ritu' }, { label: '4. Aarav', value: 'Demo class', field: 'Aarav' }], note: 'Each line becomes a lead',
            label: 'A handwritten enquiry register turned into a list of leads, sample data' },
        },
      ],
      order: [['def'], ['m0', 'alt']],
      after: [['set', 'alt']],
    },
    set: { title: 'What does AGENTiX build?', text: 'AGENTiX is the brand of Santure AI Private Limited. See [examples of our project work](/case-studies).', items: [
      ['[WhatsApp CRM](/software/crm)', 'Leads, chats, follow-ups and reminders'],
      ['[WhatsApp AI agent](/software/whatsapp-ai-agent)', 'Answers messages in Hindi and English'],
      ['[AI voice agent](/software/ai-voice-agent)', 'Answers and makes calls'],
      ['[Instagram automation](/software/instagram-automation)', 'Comments and DMs into your lead list'],
      ['[WhatsApp marketing](/software/whatsapp-marketing)', 'For opted-in customers'],
      ['[Custom software](/software/custom-software-development)', 'Including systems for [clinics and hospitals](/software/hospital-management), [hotels](/software/property-management) and [gyms](/software/gym-management)'],
    ] },
    faqs: [
      { q: 'Kya AI agent Hindi mein reply karta hai?', a: 'Haan. The WhatsApp and voice agents can be set up for Hindi and English. We show a live demo so you can check how it sounds for your business.' },
      { q: 'What can I do at your office?', a: 'Explain how your business works today, see a live demo of the WhatsApp CRM, the WhatsApp AI agent and the AI voice agent, and plan what to set up first. Please call before you come so the right person is free to meet you.' },
      { q: 'Where is AGENTiX in Dwarka?', a: 'Our office is at T-1, Pankaj Arcade, 3rd Floor, Plot No. 16, Sector 5, Dwarka, New Delhi 110075, near Kendriya Vidyalaya, Sector 5.' },
      { q: 'Do you work with small businesses in Delhi?', a: 'Yes. We work with clinics, coaching centres, gyms, shops and service businesses. We start with a free consultation and set up only what your business needs.' },
      { q: 'Can I visit and see a demo?', a: 'Yes, by appointment, Monday to Saturday, 10 AM to 7 PM. Please call +91 91823 43956 before visiting.' },
      { q: 'Do you work outside Dwarka?', a: 'Yes. We work with businesses across Delhi NCR and the rest of India by phone, WhatsApp and video call.' },
      { q: 'Is the first consultation free?', a: 'Yes. The first consultation and the demo are free. You get a quote after we understand your requirement.' },
      { q: 'Which businesses do you help in Dwarka and West Delhi?', a: 'Clinics, coaching centres, gyms, real estate teams, shops and service businesses. Most of them get enquiries on WhatsApp and phone calls and want every enquiry answered and followed up. We serve Dwarka, Janakpuri, Uttam Nagar, Vikaspuri and Palam.' },
      { q: 'I am comparing vendors. What should I ask?', rich: 'Our guide on [how to choose an AI automation company in Delhi](/blog/how-to-choose-ai-automation-company-delhi) lists what to ask each one, including us.' },
      { q: 'Does AGENTiX have other offices in Delhi NCR?', a: 'No. The only office is in Sector 5, Dwarka. Customers in other areas are served by phone, WhatsApp and video call, or can visit by appointment.' },
    ],
    isOffice: true,
    related: { software: ['crm', 'whatsapp-ai-agent', 'ai-voice-agent', 'custom-software-development'], industries: ['healthcare', 'education', 'real-estate', 'retail-ecommerce'], locations: ['west-delhi', 'gurugram', 'noida'], blog: ['how-to-choose-ai-automation-company-delhi', 'stop-losing-leads-crm-ai-software'] },
  },
  'west-delhi': {
    slug: 'west-delhi',
    name: 'West Delhi',
    meta: {
      title: 'CRM & AI Software for West Delhi Businesses | AGENTiX',
      description: 'WhatsApp CRM, AI agents and custom software for businesses in West Delhi, Janakpuri, Uttam Nagar and Vikaspuri. Office in Dwarka. Book a free demo.',
    },
    h1: 'Software solutions for West Delhi businesses',
    lead: 'The enquiry that comes at 9 pm gets a reply at 9 pm, even when your counter is closed.',
    quickAnswer: 'Shops, coaching centres, clinics, gyms and showrooms in Janakpuri, Vikaspuri, Uttam Nagar and Palam receive enquiries through calls, WhatsApp and walk-ins. We help organise them with AI replies, reminders and a simple CRM.',
    visual: {
      layout: 'split',
      hero: { k: 'chat', max: 560, customer: 'Pooja Nair', status: 'Shop closed, AI agent is replying', messages: [
        { from: 'customer', text: 'Bhaiya lehenga rent pe milega? 16 January ke liye', time: '9:04' },
        { from: 'agent', text: 'Namaste! Haan, rent pe milta hai. Kaunsa size aur budget?', time: '9:04' },
        { from: 'customer', text: 'M, 5000 tak', time: '9:06' },
        { from: 'agent', text: 'Kal 11 baje shop par 6 options dekh sakte hain. Naam likh doon?', time: '9:06' },
      ], label: 'A WhatsApp enquiry to a shop at 9 pm, answered by the AI agent after closing time. Sample data' },
      proof: { text: 'Our office is in Sector 5, Dwarka, a short trip for a face-to-face discussion. We do not have a separate branch in West Delhi.', label: 'Visit the office', to: '/locations/dwarka' },
      moments: [
        {
          layout: 'side', span: 7, flip: true, title: 'Nothing depends on one person remembering',
          text: 'A busy counter cannot answer every message and missed call. Details sit in a phone or a notebook, and when that person is on leave, the leads go cold.',
          points: [
            ['One list', 'A [WhatsApp CRM](/software/crm) holds every enquiry, chat and follow-up date.'],
            ['Replies in Hindi and English', 'A [WhatsApp AI agent](/software/whatsapp-ai-agent) answers timings, fees and location.'],
            ['Calls answered', 'An [AI voice agent](/software/ai-voice-agent) picks up when the team is busy and books appointments.'],
          ],
          scene: { k: 'record', title: 'Came in after closing', sub: 'Yesterday, 8 pm to 10 am', highlight: 0,
            columns: [{ key: 'n', label: 'Enquiry', width: '1.6fr' }, { key: 'f', label: 'From', width: '1fr', wide: true }, { key: 's', label: 'Status', width: '7.4em', align: 'right' }],
            rows: [
              { n: { text: 'Pooja Nair', sub: 'Lehenga on rent, size M' }, f: 'WhatsApp', s: chip('hot', 'Coming at 11') },
              { n: { text: 'Harsh Gupta', sub: 'Asked for shop timings' }, f: 'Phone call', s: chip('ok', 'Answered') },
              { n: { text: 'Simran Kaur', sub: 'Sherwani, wants photos' }, f: 'Instagram', s: chip('warn', 'Send photos') },
              { n: { text: 'Vikram Bedi', sub: 'Bulk order for a school' }, f: 'WhatsApp', s: chip('info', 'Call today') },
            ] },
        },
      ],
      order: [['def'], ['m0', 'alt'], ['set'], ['limits', 'night'], ['start']],
    },
    set: { title: 'Which setup fits which local business?', items: [
      ['Coaching centres', 'A CRM for admission enquiries and automatic replies on batches, fees and timings. See [software for education](/industries/education).'],
      ['Clinics', 'Appointment booking on WhatsApp or by phone. See [software for healthcare](/industries/healthcare).'],
      ['Gyms', 'Renewal reminders and trial follow-ups. See [gym management software](/software/gym-management).'],
      ['Shops and showrooms', 'One list for WhatsApp, Instagram and walk-in enquiries. See [software for retail](/industries/retail-ecommerce).'],
    ] },
    limits: { q: 'Areas we serve', line: 'Janakpuri, Vikaspuri, Uttam Nagar, Palam, Tilak Nagar and nearby.', text: 'All from our office in [Dwarka](/locations/dwarka). Meetings can be at our office, on a video call or by phone.' },
    start: { stepsTitle: 'Setup without leaving the counter', steps: ['First discussion on a phone or video call', 'You send your enquiry list and common questions on WhatsApp', 'We prepare the setup', 'Your team tests it with real questions before it goes live'] },
    faqs: [
      { q: 'Do you have an office in Janakpuri or Uttam Nagar?', a: 'No. Our office is in Sector 5, Dwarka. We serve Janakpuri, Uttam Nagar, Vikaspuri, Palam and Tilak Nagar from there, by visit to our office, phone or video call.' },
      { q: 'What should a small shop or centre set up first?', a: 'Start with one list of enquiries that has a follow-up date for each. Add automatic replies when the same questions keep coming. If you get only a few enquiries a week, a spreadsheet may be enough for now.' },
      { q: 'How does setup work if I cannot leave the counter?', a: 'Setup does not need a full day away from your shop or clinic. If you prefer to see it first, visit our Dwarka office by appointment.' },
      { q: 'Do you also send reminders?', a: 'Yes. Reminders for renewals, fee dates and follow-ups go out with approved WhatsApp templates.' },
      { q: 'Can walk-in enquiries be added to the same list?', a: 'Yes. Your staff can add a walk-in customer to the CRM with a name, number and need, so the follow-up is tracked like any WhatsApp enquiry.' },
      { q: 'Can the replies be in Hindi?', a: 'Yes. The WhatsApp AI agent and the AI voice agent can be set up for Hindi and English.' },
    ],
    related: { software: ['crm', 'whatsapp-ai-agent', 'gym-management'], industries: ['retail-ecommerce', 'education', 'healthcare'], locations: ['dwarka', 'gurugram', 'noida'], blog: ['whatsapp-crm-chatbot-or-ai-agent', 'best-whatsapp-crm-india', 'stop-losing-leads-crm-ai-software'] },
  },
  gurugram: {
    slug: 'gurugram',
    name: 'Gurugram',
    // P1-4 (23 Dec 2026): no unique local content yet -> noindex, out of the sitemap and internal link lists.
    noindex: true,
    meta: {
      title: 'Custom Software & CRM in Gurugram | AGENTiX',
      description: 'Custom software, sales CRM and process automation for offices and manufacturers in Gurugram. Served from our Dwarka office.',
    },
    h1: 'Custom software and CRM for Gurugram businesses',
    lead: 'Software that matches your own approvals, sales stages and reports.',
    visual: { layout: 'wide-split', order: [['def']], hero: { k: 'record', title: 'Quotations to approve', sub: 'Regional head', highlight: 0,
      columns: [{ key: 'c', label: 'Customer', width: '1.6fr' }, { key: 'v', label: 'Value', width: '6em', align: 'right', wide: true }, { key: 's', label: 'Step', width: '7em', align: 'right' }],
      rows: [
        { c: { text: 'Office fit-out', sub: 'Udyog Vihar' }, v: '₹8,40,000', s: chip('hot', 'Your turn') },
        { c: { text: 'Annual maintenance', sub: 'Sector 44' }, v: '₹1,20,000', s: chip('warn', 'Finance') },
        { c: { text: 'Warehouse racks', sub: 'Manesar' }, v: '₹5,65,000', s: chip('ok', 'Sent') },
      ] } },
    quickAnswer: 'Corporate offices, B2B service firms, real estate teams and manufacturing units around Udyog Vihar and Gurugram often need software that matches their own approvals, sales stages and reports. We design and build it, with discussions online or at our Dwarka office.',
    related: { software: ['custom-software-development', 'crm', 'property-management'], industries: ['real-estate', 'manufacturing'], locations: ['dwarka', 'west-delhi', 'noida'] },
  },
  noida: {
    slug: 'noida',
    name: 'Noida',
    noindex: true,
    meta: {
      title: 'Software Development & Automation for Noida | AGENTiX',
      description: 'Business automation, CRM and AI agents for IT, education and manufacturing businesses in Noida. Served from Delhi.',
    },
    h1: 'Software and automation for Noida businesses',
    lead: 'Lead management, workflow automation and custom applications, built online with your team.',
    visual: { layout: 'wide-split', order: [['def']], hero: { k: 'pipeline', title: 'Admissions', columns: [
      { title: 'Enquiry', count: 12, cards: [{ name: 'Aarav Jain', need: 'BCA', source: 'website' }, { name: 'Meera Sethi', need: 'Weekend batch', source: 'call' }] },
      { title: 'Counselling', count: 6, cards: [{ name: 'Dev Saxena', need: 'MBA', source: 'whatsapp' }] },
      { title: 'Form filled', count: 4, cards: [{ name: 'Isha Malik', need: 'BBA', source: 'whatsapp', moved: true }, { name: 'Kabir Ali', need: 'BCA', source: 'instagram' }] },
    ] } },
    quickAnswer: 'For education providers, IT-enabled services and manufacturers in Noida, we build lead management, workflow automation and custom applications. Projects run online, with meetings planned as needed.',
    related: { software: ['custom-software-development', 'crm', 'ai-voice-agent'], industries: ['education', 'manufacturing'], locations: ['dwarka', 'gurugram', 'west-delhi'] },
  },
}

for (const p of Object.values(LOCATION_PAGES)) {
  p.path = `/locations/${p.slug}`
  // The plain answer of a rich FAQ entry (for JSON-LD) is its text without the link markup.
  p.faqs = (p.faqs || []).map((f) => (f.a ? f : { ...f, a: f.rich.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') }))
  p.breadcrumb = [HOME, { name: p.name, path: p.path }]
}

export const LOCATION_LIST = Object.values(LOCATION_PAGES)
export const getLocationPage = (slug) => (Object.prototype.hasOwnProperty.call(LOCATION_PAGES, slug) ? LOCATION_PAGES[slug] : undefined)

// C-5 "How to find us" (shown on /locations/dwarka)
export const findUs = {
  heading: 'How to find us',
  text: 'AGENTiX, T-1, Pankaj Arcade, 3rd Floor, Plot No. 16, Sector 5, Dwarka, New Delhi 110075. Near Kendriya Vidyalaya, Sector 5. Please call +91 91823 43956 before visiting.',
  mapUrl: 'https://www.google.com/maps/place/AGENTiX/@28.5945938,77.0536346,17z/data=!3m1!4b1!4m6!3m5!1s0x390d1bba6cc1b833:0x806aa5c891f7ca9d!8m2!3d28.5945938!4d77.0536346!16s%2Fg%2F11_0gms5_p',
  hours: 'Monday to Saturday, 10:00 AM to 7:00 PM',
}
