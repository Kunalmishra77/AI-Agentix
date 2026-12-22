// Global nav + footer content — verbatim from content-archive/global.md (SiteNav.jsx / SiteFooter.jsx).

// Single source of truth for how visitors reach us. WhatsApp = the AGENTiX
// WhatsApp bot line; phone = the calling number.
export const contactInfo = {
  phone: '+91 91823 43956',
  phoneHref: 'tel:+919182343956',
  email: 'aiagentix2025@gmail.com',          // sales
  supportEmail: 'support@ai-agentics.com',   // support (confirmed by the owner, DEV-TASKS 21 Dec 2026)
  address: 'T-1, Pankaj Arcade, 3rd Floor, Plot No. 16, Sector 5, Dwarka, New Delhi 110075',
  whatsappNumber: '919217167347',
  whatsappDisplay: '+91 92171 67347',
  hours: 'Monday to Saturday, 10:00 AM to 7:00 PM',
  landmark: 'Near Kendriya Vidyalaya, Sector 5, Dwarka',
  geo: { lat: 28.5945938, lng: 77.0536346 },
  mapUrl: 'https://www.google.com/maps/place/AGENTiX/@28.5945938,77.0536346,17z/data=!3m1!4b1!4m6!3m5!1s0x390d1bba6cc1b833:0x806aa5c891f7ca9d!8m2!3d28.5945938!4d77.0536346!16s%2Fg%2F11_0gms5_p',
  directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=28.5945938,77.0536346',
  // Google review link: [OWNER TO CONFIRM] - set it here and the Contact page shows a "Leave a Google review" button.
  reviewUrl: '',
  mapEmbedUrl: 'https://www.google.com/maps?q=28.5945938,77.0536346&z=17&output=embed',
}
// Google Analytics 4 measurement ID (looks like 'G-XXXXXXXXXX'). Empty = no analytics and no
// cookie banner. When set, GA loads only after the visitor accepts analytics cookies.
export const analytics = {
  ga4Id: '',
  // Google Ads conversion tracking for the ads landing page (/book-a-demo).
  // googleAdsId looks like 'AW-123456789'; googleAdsLeadLabel is the conversion label
  // from Google Ads → Goals → Conversions → (your "Lead" action) → Tag setup.
  // Empty = no Ads tag. Runs in Consent Mode: no ad cookies unless the visitor accepts.
  googleAdsId: '',
  googleAdsLeadLabel: '',
  // Google Tag Manager container (GTM-52VWQFQV only) is loaded from public/agx-tags.js.
  // Privacy Policy now documents Google Ads cookies, so the Advertising choice is offered.
  adCookies: true,
}

// Product app (separate domain, same brand) - DEV-TASKS P1-6.
export const productApp = { label: 'Try the platform', href: 'https://app.aiagentixdev.com' }

// One list for footer, menu and Organization schema sameAs (DEV-TASKS P0-5).
// LinkedIn: company page link [OWNER TO CONFIRM]; until then the profile below.
// X (x.com/ai_agentix) is not listed until the owner confirms it is ours.
export const SOCIALS = [
  { name: 'Facebook', href: 'https://www.facebook.com/aiagentix' },
  { name: 'Instagram', href: 'https://www.instagram.com/agentix_2025/' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/agentix/' },
  { name: 'YouTube', href: 'https://www.youtube.com/@AGENTiX_2025' },
  { name: 'Reddit', href: 'https://www.reddit.com/user/AGENTiX_25/' },
  { name: 'Quora', href: 'https://www.quora.com/profile/AI-AGENTIX' },
]

export const whatsappLink = (text = 'Hi AGENTiX, I have a question about your services.') =>
  `https://wa.me/${contactInfo.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const brand = {
  name: 'AGENTiX',
  audit: { label: 'Get a Free AI Audit', to: '/contact' },
}

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about', mega: 'about' },
  { label: 'Software', to: '/software', mega: 'software' },
  { label: 'Solutions', to: '/solutions', mega: 'solutions' },
  { label: 'Industries', to: '/industries', mega: 'industries' },
  { label: 'Technology', to: '/technology', mega: 'technology' },
  { label: 'Case Studies', to: '/case-studies' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
]

// desc fields are verbatim from content-archive (about.md, technology.md, case-studies.md).
export const aboutMega = {
  title: 'About AGENTiX',
  tagline: 'We Exist to Make AI Work for Every Business',
  cta: { label: 'About Us', to: '/about' },
  stat: { value: '97%', label: 'client satisfaction' },
  items: [
    { label: 'Our Mission', to: '/about#mission', desc: 'Democratize AI for India’s 63 Million Businesses' },
    { label: 'Our Journey', to: '/about#journey', desc: 'Built Fast. Shipped Real. Year One.' },
    { label: 'Our Values', to: '/about#values', desc: 'Principles We Never Compromise On' },
    { label: 'Why We’re Different', to: '/about#different', desc: 'What Sets Our Work Apart' },
    { label: 'Case Studies', to: '/case-studies', desc: 'Real Results. Real Businesses.' },
    { label: 'AI Studio', to: '/ai-studio', desc: 'AI content, videos, social & email on autopilot' },
  ],
}

export const technologyMega = {
  title: 'AI Technology',
  tagline: 'The Technology Behind Every Automation',
  cta: { label: 'Explore Technology', to: '/technology' },
  stat: { value: '300+', label: 'tools we connect with' },
  items: [
    { label: 'Sales Agent', to: '/technology/sales-agent', desc: 'Lead Qualification & Follow-Up' },
    { label: 'Support Agent', to: '/technology/support-agent', desc: 'Ticket Resolution & Escalation' },
    { label: 'Analytics Agent', to: '/technology/analytics-agent', desc: 'Anomaly Detection & Forecasting' },
    { label: 'Content Agent', to: '/technology/content-agent', desc: 'Research, Write & Publish' },
    { label: 'Voice Agent', to: '/technology/voice-agent', desc: 'Inbound Calls & Outbound Outreach' },
    { label: 'HR Agent', to: '/technology/hr-agent', desc: 'Hiring, Onboarding & HR Ops' },
    { label: 'Finance Agent', to: '/technology/finance-agent', desc: 'Invoicing, Reconciliation & GST' },
    { label: 'Document Agent', to: '/technology/document-agent', desc: 'Contract Review & Document Processing' },
  ],
}

export const softwareMega = {
  title: 'Software',
  tagline: 'AI agents, CRM and custom software, as a subscription or a one-time project',
  cta: { label: 'All Software', to: '/software' },
  stat: { value: '9', label: 'software pages to explore' },
  items: [
    { label: 'WhatsApp CRM', to: '/software/crm', desc: 'Leads and follow-ups in one place' },
    { label: 'WhatsApp AI Agent', to: '/software/whatsapp-ai-agent', desc: 'AI replies to enquiries' },
    { label: 'AI Voice Agent', to: '/software/ai-voice-agent', desc: 'AI receptionist and AI calling' },
    { label: 'Instagram Automation', to: '/software/instagram-automation', desc: 'DMs and comments into your CRM' },
    { label: 'WhatsApp Marketing', to: '/software/whatsapp-marketing', desc: 'Approved campaigns, official API' },
    { label: 'Custom Software', to: '/software/custom-software-development', desc: 'Software built around your workflow' },
    { label: 'Hospital Management', to: '/software/hospital-management', desc: 'Hospital and clinic software' },
    { label: 'Property Management', to: '/software/property-management', desc: 'Property and hotel software' },
    { label: 'Gym Management', to: '/software/gym-management', desc: 'Memberships, renewals and leads' },
  ],
}

export const solutionsMega = {
  title: 'AI Solutions',
  tagline: 'End-to-end automation for every business function',
  cta: { label: 'All Solutions', to: '/solutions' },
  stat: { value: '400+', label: 'automations deployed' },
  items: [
    { label: 'Sales Automation', to: '/solutions/sales-automation', desc: 'AI-powered lead scoring, follow-ups & CRM sync' },
    { label: 'Marketing Automation', to: '/solutions/marketing-automation', desc: 'Multi-channel campaigns on autopilot' },
    { label: 'HRMS & Hiring', to: '/solutions/hrms-hiring', desc: 'Screen, schedule & onboard candidates with AI' },
    { label: 'Operations', to: '/solutions/operations', desc: 'Eliminate bottlenecks across every workflow' },
    { label: 'Supply Chain', to: '/solutions/supply-chain', desc: 'Real-time tracking, alerts & procurement AI' },
    { label: 'Finance & Accounts', to: '/solutions/finance-accounts', desc: 'Auto-reconciliation, invoicing & GST filing' },
    { label: 'AI Voice & Chat', to: '/solutions/ai-voice-chat', desc: '24/7 voice agents & WhatsApp bots' },
    { label: 'Manufacturing', to: '/solutions/manufacturing', desc: 'Predictive maintenance & quality inspection' },
    { label: 'Hospital Management', to: '/solutions/hospital-management', desc: 'End-to-end HMS automation for modern hospitals' },
    { label: 'AI Studio', to: '/ai-studio', desc: 'AI content, videos, social & email on autopilot' },
  ],
}

export const industriesMega = {
  title: 'Industries We Serve',
  tagline: 'Deep domain expertise across 15+ sectors',
  cta: { label: 'All Industries', to: '/industries' },
  stat: { value: '15+', label: 'industries covered' },
  items: [
    { label: 'Healthcare', to: '/industries/healthcare', desc: 'Appointment bots, patient follow-up & billing AI' },
    { label: 'Education', to: '/industries/education', desc: 'Admissions automation & student engagement' },
    { label: 'Hospitality', to: '/industries/hospitality', desc: 'Booking management & guest experience AI' },
    { label: 'Real Estate', to: '/industries/real-estate', desc: 'Lead nurturing & property recommendation AI' },
    { label: 'Retail & E-commerce', to: '/industries/retail-ecommerce', desc: 'Personalisation, returns & inventory automation' },
    { label: 'Manufacturing', to: '/industries/manufacturing', desc: 'Shop-floor AI, defect detection & OEE tracking' },
    { label: 'Logistics', to: '/industries/logistics', desc: 'Route optimisation & delivery status automation' },
  ],
}

export const footer = {
  partnersCaption: 'Powered by the world’s most powerful AI platforms',
  partners: ['OpenAI', 'Google Cloud', 'AWS', 'Meta AI', 'Twilio', 'Razorpay', 'n8n', 'Make', 'Anthropic', 'WhatsApp', 'HubSpot', 'LangChain'],
  brandBlurb: 'End-to-end AI automation partner for growing businesses — AI agents for sales, marketing, HR, operations, finance and support.',
  socials: [...SOCIALS.map((x) => ({ label: x.name, href: x.href })), { label: 'WhatsApp', href: whatsappLink('') }],
  cols: [
    { title: 'Software', links: [
      { label: 'WhatsApp CRM', to: '/software/crm' }, { label: 'WhatsApp AI Agent', to: '/software/whatsapp-ai-agent' },
      { label: 'AI Voice Agent', to: '/software/ai-voice-agent' }, { label: 'Instagram Automation', to: '/software/instagram-automation' },
      { label: 'WhatsApp Marketing', to: '/software/whatsapp-marketing' }, { label: 'Custom Software', to: '/software/custom-software-development' },
      { label: 'Hospital Management', to: '/software/hospital-management' }, { label: 'Property Management', to: '/software/property-management' },
      { label: 'Gym Management', to: '/software/gym-management' },
    ]},
    { title: 'Locations', links: [
      { label: 'Dwarka', to: '/locations/dwarka' }, { label: 'West Delhi', to: '/locations/west-delhi' },
      { label: 'Gurugram', to: '/locations/gurugram' }, { label: 'Noida', to: '/locations/noida' },
      { label: 'Blog', to: '/blog' }, { label: 'Free Google Business Profile Report', to: '/free-google-business-profile-report' },
    ]},
    // AGX-016: every item links to its own detail page
    { title: 'Solutions', links: [
      { label: 'Sales Automation', to: '/solutions/sales-automation' }, { label: 'Marketing Automation', to: '/solutions/marketing-automation' },
      { label: 'HRMS & Hiring', to: '/solutions/hrms-hiring' }, { label: 'Operations', to: '/solutions/operations' },
      { label: 'Supply Chain', to: '/solutions/supply-chain' }, { label: 'Finance & Accounts', to: '/solutions/finance-accounts' },
      { label: 'Voice & Chat Agents', to: '/solutions/ai-voice-chat' }, { label: 'Manufacturing', to: '/solutions/manufacturing' },
    ]},
    { title: 'Industries', links: [
      { label: 'Healthcare', to: '/industries/healthcare' }, { label: 'Education', to: '/industries/education' },
      { label: 'Hospitality', to: '/industries/hospitality' }, { label: 'Real Estate', to: '/industries/real-estate' },
      { label: 'Retail & E-commerce', to: '/industries/retail-ecommerce' }, { label: 'Manufacturing', to: '/industries/manufacturing' },
      { label: 'Logistics', to: '/industries/logistics' },
    ]},
    { title: 'Company', links: [
      { label: 'About Us', to: '/about' }, { label: 'Technology', to: '/technology' },
      { label: 'AI Studio', to: '/ai-studio' }, { label: 'Case Studies', to: '/case-studies' },
      { label: 'Contact', to: '/contact' },
      { label: 'Partner With Us', to: '/contact#partnerships' },
    ]},
  ],
  newsletter: {
    title: 'Stay Updated',
    blurb: 'Occasional insights on AI automation for growing businesses.',
    placeholder: 'Your email', submit: 'Subscribe', submitting: 'Subscribing…',
  },
  contact: {
    title: 'Contact', email: contactInfo.email, supportEmail: contactInfo.supportEmail, directionsUrl: contactInfo.directionsUrl, phone: contactInfo.phone, phoneHref: contactInfo.phoneHref, address: contactInfo.address,
    whatsappDisplay: contactInfo.whatsappDisplay, whatsappHref: whatsappLink('Hi AGENTiX, I would like to know about your software services.'),
    hours: contactInfo.hours, mapUrl: contactInfo.mapUrl,
  },
  copyright: 'AGENTiX. All rights reserved. Powering India’s Automation Revolution.',
  entity: 'A product of SANTURE AI PRIVATE LIMITED',
  legal: [
    { label: 'Privacy Policy', to: '/privacy' },
    { label: 'Terms of Service', to: '/terms' },
    { label: 'Refund Policy', to: '/refund' },
  ],
}
