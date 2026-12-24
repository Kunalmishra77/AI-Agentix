// Location pages (content file C-4, copied verbatim). Only 4 pages; the office is in Dwarka only.
// Exposes per page: meta, h1, body, faqs ([] - the content file gives none), breadcrumb, path.
// No "branch office" wording anywhere.

const HOME = { name: 'Home', path: '/' }

export const LOCATION_PAGES = {
  dwarka: {
    slug: 'dwarka',
    name: 'Dwarka',
    meta: {
      title: 'Software Company in Dwarka, Delhi | AGENTiX',
      description: 'AGENTiX is a software and AI company in Sector 5, Dwarka, New Delhi. WhatsApp CRM, AI voice agents and custom software for local businesses. Book a demo.',
    },
    h1: 'Software Company in Dwarka, New Delhi',
    body: 'AGENTiX is a software and AI company at T-1, Pankaj Arcade, 3rd Floor, Plot No. 16, Sector 5, Dwarka, New Delhi 110075. We build WhatsApp CRM, AI voice agents and custom software for local businesses in Dwarka, West Delhi and across India. Visit by appointment, Monday to Saturday, 10 AM to 7 PM.',
    sections: [
      { h2: 'Businesses we help in Dwarka and West Delhi', text: 'Clinics, coaching centres, gyms, real estate teams, shops and service businesses. Most of them get enquiries on WhatsApp and phone calls and want every enquiry answered and followed up. We serve Dwarka, Janakpuri, Uttam Nagar, Vikaspuri and Palam.' },
      { h2: 'What you can do at our office', text: 'Explain how your business works today, see a live demo of the WhatsApp CRM, the WhatsApp AI agent and the AI voice agent, and plan what to set up first. Please call before you come so the right person is free to meet you.' },
    ],
    faqs: [
      { q: 'Where is AGENTiX in Dwarka?', a: 'Our office is at T-1, Pankaj Arcade, 3rd Floor, Plot No. 16, Sector 5, Dwarka, New Delhi 110075, near Kendriya Vidyalaya, Sector 5.' },
      { q: 'Do you work with small businesses in Delhi?', a: 'Yes. We work with clinics, coaching centres, gyms, shops and service businesses. We start with a free consultation and set up only what your business needs.' },
      { q: 'Can I visit and see a demo?', a: 'Yes, by appointment, Monday to Saturday, 10 AM to 7 PM. Please call +91 91823 43956 before visiting.' },
      { q: 'Do you work outside Dwarka?', a: 'Yes. We work with businesses across Delhi NCR and the rest of India by phone, WhatsApp and video call.' },
    ],
    isOffice: true,
    related: { software: ['crm', 'whatsapp-ai-agent', 'ai-voice-agent', 'custom-software-development'], industries: ['healthcare', 'education', 'real-estate', 'retail-ecommerce'], locations: ['west-delhi', 'gurugram', 'noida'] },
  },
  'west-delhi': {
    slug: 'west-delhi',
    name: 'West Delhi',
    meta: {
      title: 'CRM & AI Software for West Delhi Businesses | AGENTiX',
      description: 'WhatsApp CRM, AI agents and custom software for businesses in West Delhi, Janakpuri, Uttam Nagar and Vikaspuri. Office in Dwarka. Book a free demo.',
    },
    h1: 'Software Solutions for West Delhi Businesses',
    body: 'Shops, coaching centres, clinics, gyms and showrooms in Janakpuri, Vikaspuri, Uttam Nagar and Palam receive enquiries through calls, WhatsApp and walk-ins. We help organise them with AI replies, reminders and a simple CRM. Our office is in Sector 5, Dwarka, a short trip for a face-to-face discussion. We do not have a separate branch in West Delhi.',
    sections: [
      { h2: 'The problem we see most often', text: 'A busy counter or front desk cannot answer every WhatsApp message and missed call during the day. Enquiries from the evening wait until the next morning, follow-ups depend on one person remembering, and the details sit in a phone or a notebook. When that person is on leave, the leads go cold.' },
      { h2: 'What we set up for West Delhi businesses', bullets: ['A [WhatsApp CRM](/software/crm) where every enquiry, chat and follow-up date is in one list', 'A [WhatsApp AI agent](/software/whatsapp-ai-agent) that answers common questions such as timings, fees and location in Hindi and English', 'An [AI voice agent](/software/ai-voice-agent) that answers calls when the team is busy and books appointments', 'Reminders for renewals, fee dates and follow-ups, sent with approved WhatsApp templates'] },
      { h2: 'Areas we serve', text: 'Janakpuri, Vikaspuri, Uttam Nagar, Palam, Tilak Nagar and nearby areas, from our office in [Dwarka](/locations/dwarka). Meetings can be at our office, on a video call or by phone.' },
    ],
    faqs: [],
    related: { software: ['crm', 'whatsapp-ai-agent', 'gym-management'], industries: ['retail-ecommerce', 'education', 'healthcare'], locations: ['dwarka', 'gurugram', 'noida'] },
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
    h1: 'Custom Software and CRM for Gurugram Businesses',
    body: 'Corporate offices, B2B service firms, real estate teams and manufacturing units around Udyog Vihar and Gurugram often need software that matches their own approvals, sales stages and reports. We design and build it, with discussions online or at our Dwarka office.',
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
    h1: 'Software and Automation for Noida Businesses',
    body: 'For education providers, IT-enabled services and manufacturers in Noida, we build lead management, workflow automation and custom applications. Projects run online, with meetings planned as needed.',
    related: { software: ['custom-software-development', 'crm', 'ai-voice-agent'], industries: ['education', 'manufacturing'], locations: ['dwarka', 'gurugram', 'west-delhi'] },
  },
}

for (const p of Object.values(LOCATION_PAGES)) {
  p.path = `/locations/${p.slug}`
  p.faqs = p.faqs || []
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
