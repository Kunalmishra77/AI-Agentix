// Hospitality industry page — content verbatim from
// content-archive/pages/industries/hospitality.md

export default {
  slug: 'hospitality',
  heroImage: '/images/hero-ind-hospitality.webp',
  meta: {
    title: 'AI & Software for Hospitality in India | AGENTiX',
    description: 'Handle booking enquiries, guest messages and follow-ups on WhatsApp with AI agents and CRM. By AGENTiX, Dwarka, Delhi. Book a free demo.',
  },
  hero: {
    eyebrow: 'AI for Hospitality',
    heading: 'Delight Every Guest with AI-Powered Hospitality',
    subheading: 'Automate reservations, personalize guest experiences, and optimize revenue — so your team can focus on delivering exceptional service.',
    ctas: [
      { label: 'Book a Demo', to: '/contact', primary: true },
      { label: 'View Results', to: '/case-studies', primary: false },
    ],
    tags: ['Reservations', 'Guest Personalization', 'Concierge AI', 'Housekeeping', 'Revenue Management', 'Reputation'],
  },
  stats: [
    { value: '96%', label: 'Guest Satisfaction', sub: 'average CSAT score' },
    { value: '32%', label: 'RevPAR Improvement', sub: 'year-over-year increase' },
    { value: '70%', label: 'Call Volume Reduction', sub: 'via AI automation' },
    { value: '88%', label: 'Average Occupancy', sub: 'peak season rate' },
  ],
  solutions: {
    eyebrow: 'Complete Hospitality AI Suite',
    heading: 'Six modules across every part of hotel operations',
    items: [
      { name: 'Reservation Automation', image: '/images/scheduling.webp',
        desc: 'AI handles booking inquiries, modifications, and cancellations 24/7 via web, WhatsApp, and phone. Reduces front-desk call volume by 70% while improving response time to seconds.',
        points: ['24/7 booking inquiries', 'Modifications & cancellations', 'Web, WhatsApp & phone', 'Seconds-fast responses'] },
      { name: 'Guest Experience Personalization', image: '/images/personalization.webp',
        desc: 'Analyze guest history, preferences, and feedback to create personalized room setups, dining recommendations, and activity suggestions automatically on each visit.',
        points: ['Guest history analysis', 'Personalized room setups', 'Dining recommendations', 'Activity suggestions'] },
      { name: 'Concierge AI Assistant', image: '/images/chat-support.webp',
        desc: 'Virtual concierge answers questions about amenities, local attractions, dining, and transportation. Available in 40+ languages for international guests.',
        points: ['Amenities & attractions', 'Dining & transportation', '40+ languages', 'Instant guest answers'] },
      { name: 'Housekeeping Optimization', image: '/images/business-intelligence.webp',
        desc: 'AI-driven scheduling optimizes room turnover, predicts demand patterns, and routes housekeeping staff efficiently — reducing labor costs by 22%.',
        points: ['Room turnover scheduling', 'Demand prediction', 'Efficient staff routing', '22% lower labor cost'] },
      { name: 'Revenue Management', image: '/images/sales-agent.webp',
        desc: 'Dynamic pricing engine adjusts room rates in real-time based on demand, competitor pricing, events, and seasonality to maximize RevPAR automatically.',
        points: ['Real-time dynamic pricing', 'Competitor rate tracking', 'Event & seasonality signals', 'RevPAR maximization'] },
      { name: 'Review & Reputation Management', image: '/images/business-intelligence.webp',
        desc: 'Monitor and respond to reviews across TripAdvisor, Google, and Booking.com with AI-crafted personalized responses. Alert management to negative trends instantly.',
        points: ['Multi-platform monitoring', 'AI-crafted responses', 'Negative-trend alerts', 'Reputation dashboards'] },
    ],
  },
  segments: {
    eyebrow: 'Designed for Every Property Type',
    heading: 'From luxury hotels to boutique properties',
    items: [
      { name: 'Luxury Hotels', desc: 'White-glove AI that matches the premium experience guests expect.' },
      { name: 'Beach Resorts', desc: 'Activity booking, spa scheduling, and F&B automation for resort guests.' },
      { name: 'Business Hotels', desc: 'Corporate booking tools, conference room automation, and billing workflows.' },
      { name: 'Boutique Properties', desc: 'Personalized automation that preserves the intimate boutique feel.' },
      { name: 'Hotel Chains', desc: 'Centralized AI management across all properties with local customization.' },
    ],
  },
  process: {
    eyebrow: 'Guest Journey Automation',
    heading: 'AI touches every stage of the guest lifecycle',
    steps: [
      { no: '01', title: 'Discovery', text: 'AI responds to inquiries across website, OTAs, and social 24/7' },
      { no: '02', title: 'Booking', text: 'Seamless reservation automation with instant confirmation' },
      { no: '03', title: 'Pre-Arrival', text: 'Personalized welcome messages, upsells, and preference capture' },
      { no: '04', title: 'In-Stay', text: 'Concierge AI handles requests, recommendations, and issues' },
      { no: '05', title: 'Checkout', text: 'Smooth check-out, invoice delivery, and feedback collection' },
      { no: '06', title: 'Post-Stay', text: 'Review requests, loyalty offers, and re-booking automation' },
    ],
  },
  proof: {
    eyebrow: 'Hotel Success Stories',
    heading: 'Hotels that transformed with AGENTiX',
    items: [
      { tag: 'Grand Palace Resort', stat: '32% RevPAR increase', text: 'Dynamic pricing AI optimized 640 room rates in real-time, capturing peak demand events automatically.', meta: '+32% RevPAR' },
      { tag: 'Coastline Boutique Hotel', stat: '96% guest satisfaction', text: 'AI concierge resolved 89% of guest requests without human intervention while maintaining personal touch.', meta: '96% satisfaction' },
      { tag: 'CitiStay Hotel Chain', stat: '₹2.4M saved annually', text: 'Automated housekeeping scheduling and reservation management across 12 properties reduced labor costs by 22%.', meta: '₹2.4M/year saved' },
    ],
  },
  story: {
    heading: 'How AGENTiX helps hotels, guest houses and restaurants',
    blocks: [
      { h3: 'The problem we see', text: 'Booking enquiries arrive at night and on weekends, when the front desk is busy or closed. Calls are missed while staff check in a guest, and WhatsApp messages about room types, rates and availability wait until someone is free. Many guests book with whoever replies first. Enquiries that are answered are often not followed up, so a guest who asked about dates next month never hears back.' },
      { h3: 'What we set up', bullets: [
        'An AI receptionist for calls: an [AI voice agent](/software/ai-voice-agent) answers calls in Hindi and English when the desk is busy, takes the guest\'s dates and details and passes booking requests to your team.',
        'WhatsApp replies for rooms and rates: a [WhatsApp AI agent](/software/whatsapp-ai-agent) answers common questions about room types, rates, check-in time and location from the details you approve.',
        'Follow-up reminders: every enquiry goes into a [WhatsApp CRM](/software/crm), and the team is reminded to follow up with guests who have not confirmed.',
      ] },
      { h3: 'How we start', text: 'We begin with a free consultation. You share your room types, rates, policies and the questions guests ask most often. We set up the replies and call flow, your team checks them, and only then do they go live. You can change the rates and answers whenever they change.' },
      { h3: 'Who it does not suit', text: 'If you need a new property management system or channel manager, this is not a replacement for one. We work alongside the tools you already use and focus on enquiries, calls and follow-ups. A very small property with only a few enquiries a week may not need this yet.' },
      { h3: 'Talk to us', text: 'Our office is in [Sector 5, Dwarka, New Delhi](/locations/dwarka). Tell us how bookings come in today and we will show you what can be answered automatically. [Contact AGENTiX](/contact) or [book a free demo](/book-a-demo).' },
    ],
  },
  faq: {
    heading: 'Hospitality AI — Questions Answered',
    items: [
      { q: 'Can the AI answer booking calls at night?', a: 'Yes. The AI voice agent can answer calls when the desk is busy or closed, take the guest\'s dates and details and pass the booking request to your team.' },
      { q: 'Will the AI confirm bookings by itself?', a: 'Only if you want it to. By default it collects the details and your team confirms the booking, so rates and availability stay in your control.' },
      { q: 'Does this replace our booking software?', a: 'No. It works alongside your existing booking or property management software and handles enquiries, calls and follow-ups.' },
      { q: 'Does the AI work with our existing PMS (Property Management System)?', a: 'Yes. We integrate with Opera, Cloudbeds, Mews, RMS, and 30+ other PMS platforms via API. No replacement needed.' },
      { q: 'Can the concierge AI handle special requests and complaints?', a: 'Yes. The AI handles routine requests autonomously and escalates complex issues to human staff with full context, guest history, and suggested resolutions.' },
      { q: 'How does revenue management AI compare to manual pricing?', a: 'Hotels using our dynamic pricing see 18-35% RevPAR improvement vs. manual rate setting, based on competitor analysis and demand forecasting across 200+ signals.' },
      { q: 'Is guest data handled securely and GDPR-compliant?', a: 'Absolutely. All guest data is encrypted, access-controlled, and compliant with GDPR, CCPA, and PCI-DSS. Guests can request data deletion at any time.' },
      { q: 'What languages does the guest-facing AI support?', a: 'The guest AI supports 40+ languages including Arabic, Mandarin, Hindi, French, German, Spanish, Japanese, and all major European languages.' },
    ],
  },
  cta: {
    heading: 'Elevate Your Guest Experience',
    body: 'Join 300+ hotels and resorts already using AGENTiX to deliver exceptional hospitality at scale.',
    ctas: [
      { label: 'Start Free Trial', to: '/contact', primary: true },
      { label: 'Talk to Sales', to: '/contact', primary: false },
    ],
  },
}
