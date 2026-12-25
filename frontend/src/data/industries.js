// Industries index page content.

export const meta = {
  title: 'Software for Your Industry | AGENTiX',
  description: 'AI and software solutions for healthcare, education, hospitality, real estate, retail, manufacturing and logistics.',
}

export const hero = {
  eyebrow: 'Industries',
  heading: 'Software and AI agents for your industry',
  sub: 'AGENTiX builds WhatsApp CRM, AI agents and custom software for seven industries. A clinic books appointments, a hotel manages rooms and a manufacturer sends quotations, so each page shows the workflows that matter in that business.',
  stat: { value: '7', label: 'industry pages with example workflows' },
}

export const items = [
  { slug: 'healthcare', name: 'Healthcare', icon: 'health', desc: 'Appointment bots, patient follow-up & billing AI' },
  { slug: 'education', name: 'Education', icon: 'education', desc: 'Admissions automation & student engagement' },
  { slug: 'hospitality', name: 'Hospitality', icon: 'hospitality', desc: 'Booking management & guest experience AI' },
  { slug: 'real-estate', name: 'Real Estate', icon: 'realestate', desc: 'Lead nurturing & property recommendation AI' },
  { slug: 'retail-ecommerce', name: 'Retail & E-commerce', icon: 'retail', desc: 'Personalisation, returns & inventory automation' },
  { slug: 'manufacturing', name: 'Manufacturing', icon: 'factory', desc: 'Enquiries, dealers, quotations and service' },
  { slug: 'logistics', name: 'Logistics', icon: 'truck', desc: 'Route optimisation & delivery status automation' },
]

export const cta = {
  heading: 'Don’t see your industry?',
  body: 'If your team repeats the same steps every day, software can probably help. Book a free audit and we will look at your process with you.',
  ctas: [
    { label: 'Book a Free Audit', to: '/contact', primary: true },
    { label: 'Explore Solutions', to: '/solutions', primary: false },
  ],
}
