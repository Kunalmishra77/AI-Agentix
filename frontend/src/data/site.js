// Global nav + footer content — verbatim from content-archive/global.md (SiteNav.jsx / SiteFooter.jsx).

// Single source of truth for how visitors reach us. WhatsApp = the AGENTiX
// WhatsApp bot line; phone = the calling number.
export const contactInfo = {
  phone: '+91 91823 43956',
  phoneHref: 'tel:+919182343956',
  email: 'aiagentix2025@gmail.com',          // sales
  supportEmail: 'support@ai-agentix.com',    // support (corrected by the owner, 25 Dec 2026)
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
  book: { label: 'Book a free demo', to: '/book-a-demo' },
}

// desc fields are verbatim from content-archive (about.md, technology.md, case-studies.md).
export const aboutSections = [
  { label: 'Our mission', to: '/about#mission' },
  { label: 'Our journey', to: '/about#journey' },
  { label: 'Our values', to: '/about#values' },
  { label: 'Why we’re different', to: '/about#different' },
]

export const agentTypes = [
  { label: 'Sales agent', to: '/technology/sales-agent' },
  { label: 'Support agent', to: '/technology/support-agent' },
  { label: 'Analytics agent', to: '/technology/analytics-agent' },
  { label: 'Content agent', to: '/technology/content-agent' },
  { label: 'Voice agent', to: '/technology/voice-agent' },
  { label: 'HR agent', to: '/technology/hr-agent' },
  { label: 'Finance agent', to: '/technology/finance-agent' },
  { label: 'Document agent', to: '/technology/document-agent' },
]

export const softwareMega = {
  items: [
    { label: 'WhatsApp CRM', to: '/software/crm', desc: 'Leads and follow-ups in one place' },
    { label: 'WhatsApp AI agent', to: '/software/whatsapp-ai-agent', desc: 'AI replies to enquiries' },
    { label: 'AI voice agent', to: '/software/ai-voice-agent', desc: 'AI receptionist and AI calling' },
    { label: 'Instagram automation', to: '/software/instagram-automation', desc: 'DMs and comments into your CRM' },
    { label: 'WhatsApp marketing', to: '/software/whatsapp-marketing', desc: 'Approved campaigns, official API' },
    { label: 'Custom software', to: '/software/custom-software-development', desc: 'Software built around your workflow' },
    { label: 'Hospital management', to: '/software/hospital-management', desc: 'Hospital and clinic software' },
    { label: 'Property management', to: '/software/property-management', desc: 'Property and hotel software' },
    { label: 'Gym management', to: '/software/gym-management', desc: 'Memberships, renewals and leads' },
  ],
}

export const solutionsMega = {
  items: [
    { label: 'Sales automation', to: '/solutions/sales-automation', desc: 'Lead replies and follow-ups' },
    { label: 'Marketing automation', to: '/solutions/marketing-automation', desc: 'Campaigns and follow-up messages' },
    { label: 'HRMS & hiring', to: '/solutions/hrms-hiring', desc: 'Screening, interviews and joining' },
    { label: 'Operations', to: '/solutions/operations', desc: 'Daily tasks, approvals and reports' },
    { label: 'Supply chain', to: '/solutions/supply-chain', desc: 'Stock, orders and delivery updates' },
    { label: 'Finance & accounts', to: '/solutions/finance-accounts', desc: 'Invoices, reconciliation and GST' },
    { label: 'AI voice & chat', to: '/solutions/ai-voice-chat', desc: 'Calls and WhatsApp replies' },
    { label: 'Manufacturing', to: '/solutions/manufacturing', desc: 'Production entry, quality checks and maintenance' },
    { label: 'Hospital management', to: '/solutions/hospital-management', desc: 'OPD, records, pharmacy and billing' },
    { label: 'AI Studio', to: '/ai-studio', desc: 'Videos, social posts and email' },
  ],
}

export const industriesMega = {
  items: [
    { label: 'Healthcare', to: '/industries/healthcare', desc: 'Appointments, patient follow-up, billing' },
    { label: 'Education', to: '/industries/education', desc: 'Admission enquiries and fee reminders' },
    { label: 'Hospitality', to: '/industries/hospitality', desc: 'Bookings and guest messages' },
    { label: 'Real estate', to: '/industries/real-estate', desc: 'Property leads and site visits' },
    { label: 'Retail & e-commerce', to: '/industries/retail-ecommerce', desc: 'Product questions and order updates' },
    { label: 'Manufacturing', to: '/industries/manufacturing', desc: 'Enquiries, dealers, quotations and service' },
    { label: 'Logistics', to: '/industries/logistics', desc: 'Order status and driver updates' },
  ],
}

// Main menu: four groups and one direct link (SiteNav, desktop panels and phone menu).
export const navGroups = [
  { key: 'products', label: 'Products', title: 'Software', line: 'Ready products on a plan, or software built around your work.',
    all: { label: 'All software', to: '/software' }, items: softwareMega.items, showDesc: true,
    shot: { src: '/images/work/agentix-crm.webp', width: 800, height: 400, alt: 'AGENTiX CRM board with leads sorted into New, Warm and Hot columns' } },
  { key: 'solutions', label: 'Solutions', title: 'Solutions', line: 'Automation for one part of your business at a time.',
    all: { label: 'All solutions', to: '/solutions' }, items: solutionsMega.items },
  { key: 'industries', label: 'Industries', title: 'Industries', line: 'What we build for your kind of business.',
    all: { label: 'All industries', to: '/industries' }, items: industriesMega.items },
  { key: 'work', label: 'Work', to: '/case-studies' },
  { key: 'company', label: 'Company', title: 'Company', line: 'A software and AI company in Dwarka, New Delhi.',
    all: { label: 'Contact us', to: '/contact' },
    items: [
      { label: 'About', to: '/about' },
      { label: 'Technology', to: '/technology' },
      { label: 'AI Studio', to: '/ai-studio' },
      { label: 'Blog', to: '/blog' },
      { label: 'Contact', to: '/contact' },
    ],
    more: [
      { title: 'Who we are', items: aboutSections },
      { title: 'AI agents explained', items: agentTypes, wide: true },
    ] },
]

export const footer = {
  brandBlurb: 'AGENTiX is a software and AI company in Dwarka, New Delhi. We build WhatsApp CRM, AI agents and custom software for businesses across India.',
  cols: [
    { title: 'Software', links: [
      { label: 'WhatsApp CRM', to: '/software/crm' }, { label: 'WhatsApp AI agent', to: '/software/whatsapp-ai-agent' },
      { label: 'AI voice agent', to: '/software/ai-voice-agent' }, { label: 'Instagram automation', to: '/software/instagram-automation' },
      { label: 'WhatsApp marketing', to: '/software/whatsapp-marketing' }, { label: 'Custom software', to: '/software/custom-software-development' },
      { label: 'Hospital management', to: '/software/hospital-management' }, { label: 'Property management', to: '/software/property-management' },
      { label: 'Gym management', to: '/software/gym-management' },
    ]},
    // AGX-016: every item links to its own detail page
    { title: 'Solutions', links: [
      { label: 'Sales automation', to: '/solutions/sales-automation' }, { label: 'Marketing automation', to: '/solutions/marketing-automation' },
      { label: 'HRMS & hiring', to: '/solutions/hrms-hiring' }, { label: 'Operations', to: '/solutions/operations' },
      { label: 'Supply chain', to: '/solutions/supply-chain' }, { label: 'Finance & accounts', to: '/solutions/finance-accounts' },
      { label: 'Voice & chat agents', to: '/solutions/ai-voice-chat' }, { label: 'Manufacturing', to: '/solutions/manufacturing' },
    ]},
    { title: 'Industries', links: [
      { label: 'Healthcare', to: '/industries/healthcare' }, { label: 'Education', to: '/industries/education' },
      { label: 'Hospitality', to: '/industries/hospitality' }, { label: 'Real estate', to: '/industries/real-estate' },
      { label: 'Retail & e-commerce', to: '/industries/retail-ecommerce' }, { label: 'Manufacturing', to: '/industries/manufacturing' },
      { label: 'Logistics', to: '/industries/logistics' },
    ]},
    { title: 'Company', links: [
      { label: 'About us', to: '/about' }, { label: 'Technology', to: '/technology' },
      { label: 'AI Studio', to: '/ai-studio' }, { label: 'Case studies', to: '/case-studies' },
      { label: 'Blog', to: '/blog' }, { label: 'Contact', to: '/contact' },
      { label: 'Partner with us', to: '/contact#partnerships' },
    ]},
    { title: 'Locations', links: [
      { label: 'Dwarka', to: '/locations/dwarka' }, { label: 'West Delhi', to: '/locations/west-delhi' },
      { label: 'Free Google Business Profile report', to: '/free-google-business-profile-report' },
    ]},
  ],
  newsletter: {
    title: 'Stay updated',
    blurb: 'Occasional insights on AI automation for growing businesses.',
    placeholder: 'Your email', submit: 'Subscribe', submitting: 'Subscribing…',
  },
  contact: {
    title: 'Contact', email: contactInfo.email, supportEmail: contactInfo.supportEmail, directionsUrl: contactInfo.directionsUrl, phone: contactInfo.phone, phoneHref: contactInfo.phoneHref, address: contactInfo.address,
    whatsappDisplay: contactInfo.whatsappDisplay, whatsappHref: whatsappLink('Hi AGENTiX, I would like to know about your software services.'),
    hours: contactInfo.hours, mapUrl: contactInfo.mapUrl,
  },
  copyright: 'AGENTiX. All rights reserved.',
  entity: 'AGENTiX is the brand of Santure AI Private Limited',
  legal: [
    { label: 'Privacy policy', to: '/privacy' },
    { label: 'Terms of service', to: '/terms' },
    { label: 'Refund policy', to: '/refund' },
  ],
}
