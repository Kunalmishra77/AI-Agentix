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
      description: 'Visit AGENTiX in Sector 5, Dwarka for CRM, AI agents and custom software. Monday to Saturday, 10 AM to 7 PM, by appointment.',
    },
    h1: 'Software Company in Dwarka, New Delhi',
    body: 'Our office is at T-1, Pankaj Arcade, Plot No. 16, Sector 5, Dwarka. Clinics, institutes, retailers, real estate and service businesses in Dwarka can meet us in person to explain how they work, see a demo and plan their software. We build AI agents for enquiries, CRM for follow-ups and custom tools for daily operations.',
    isOffice: true,
    related: { software: ['crm', 'whatsapp-ai-agent', 'custom-software-development'], industries: ['healthcare', 'education', 'real-estate', 'retail-ecommerce'], locations: ['west-delhi', 'gurugram', 'noida'] },
  },
  'west-delhi': {
    slug: 'west-delhi',
    name: 'West Delhi',
    meta: {
      title: 'Business Software for West Delhi | AGENTiX',
      description: 'CRM, AI enquiry handling and custom software for businesses in Janakpuri, Vikaspuri, Uttam Nagar and nearby. Office in Dwarka.',
    },
    h1: 'Software Solutions for West Delhi Businesses',
    body: 'Shops, coaching centres, clinics, gyms and showrooms in Janakpuri, Vikaspuri, Uttam Nagar and Palam receive enquiries through calls, WhatsApp and walk-ins. We help organise them with AI replies, reminders and a simple CRM. Our Dwarka office is a short trip for a face-to-face discussion.',
    related: { software: ['crm', 'whatsapp-ai-agent', 'gym-management'], industries: ['retail-ecommerce', 'education', 'healthcare'], locations: ['dwarka', 'gurugram', 'noida'] },
  },
  gurugram: {
    slug: 'gurugram',
    name: 'Gurugram',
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
  p.faqs = []
  p.breadcrumb = [HOME, { name: p.name, path: p.path }]
}

export const LOCATION_LIST = Object.values(LOCATION_PAGES)
export const getLocationPage = (slug) => (Object.prototype.hasOwnProperty.call(LOCATION_PAGES, slug) ? LOCATION_PAGES[slug] : undefined)

// C-5 "How to find us" (shown on /locations/dwarka)
export const findUs = {
  heading: 'How to find us',
  text: 'AGENTiX, T-1, Pankaj Arcade, Plot No. 16, Sector 5, Dwarka, New Delhi 110075. Near Kendriya Vidyalaya, Sector 5. Please call +91 91823 43956 before visiting.',
  mapUrl: 'https://www.google.com/maps/place/AGENTiX/@28.5945938,77.0536346,17z/data=!3m1!4b1!4m6!3m5!1s0x390d1bba6cc1b833:0x806aa5c891f7ca9d!8m2!3d28.5945938!4d77.0536346!16s%2Fg%2F11_0gms5_p',
  hours: 'Monday to Saturday, 10:00 AM to 7:00 PM',
}
