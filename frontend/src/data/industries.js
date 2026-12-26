// Industries index page content.

export const meta = {
  title: 'Software for Your Industry | AGENTiX',
  description: 'AI and software solutions for healthcare, education, hospitality, real estate, retail, manufacturing and logistics.',
}

export const hero = {
  heading: 'Software and AI agents for your industry',
  sub: 'AGENTiX builds WhatsApp CRM, AI agents and custom software for seven industries. A clinic books appointments, a hotel manages rooms and a manufacturer sends quotations, so each page shows the workflows that matter in that business.',
}

export const visit = 'Our office is in Sector 5, Dwarka, open for visits by appointment. Elsewhere in India we work by phone, WhatsApp and video call.'
export const projectsLabel = 'Projects we have built'

// `run` finishes the sentence "I run a ..." on the hero.
export const items = [
  { slug: 'healthcare', name: 'Healthcare', run: 'clinic or hospital', desc: 'Patient calls, appointments, reminders and hospital software' },
  { slug: 'education', name: 'Education', run: 'school or coaching centre', desc: 'Admission enquiries, counsellor follow-up and fee reminders' },
  { slug: 'hospitality', name: 'Hospitality', run: 'hotel or guest house', desc: 'Booking enquiries, guest messages, rooms and billing' },
  { slug: 'real-estate', name: 'Real estate', run: 'property business', desc: 'Property leads, site visits and buyer follow-up' },
  { slug: 'retail-ecommerce', name: 'Retail and e-commerce', run: 'shop or online store', desc: 'Product questions, payment links and order updates' },
  { slug: 'manufacturing', name: 'Manufacturing', run: 'factory', desc: 'Enquiries, quotations, dealers and service requests' },
  { slug: 'logistics', name: 'Logistics', run: 'transport company', desc: 'Order status, quote requests and driver updates' },
]

export const cta = {
  heading: 'Don’t see your industry?',
  body: 'If your team repeats the same steps every day, software can probably help. Book a free demo and we will look at your process with you.',
  ctas: [
    { label: 'Book a free demo', to: '/book-a-demo', primary: true },
    { label: 'See solutions by department', to: '/solutions', primary: false },
  ],
}
