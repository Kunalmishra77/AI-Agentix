// About page content. Honesty rules: no client counts, satisfaction, revenue, team size,
// certification or target figures unless the owner can show the source. Project counts come
// from the AGENTiX portfolio (25 Dec 2026).
import { contactInfo } from './site'

export const meta = {
  title: 'About AGENTiX | Software and AI Company, Dwarka Delhi',
  description:
    'AGENTiX (Santure AI Private Limited) builds CRM, WhatsApp AI agents, AI voice agents and custom software for Indian businesses. Office in Dwarka, New Delhi.',
}

export const hero = {
  eyebrow: 'About AGENTiX',
  heading: 'We Exist to Make AI Work for Every Business',
  body:
    'AGENTiX is the brand of Santure AI Private Limited, a software and AI company in Sector 5, Dwarka, New Delhi. AGENTiX builds WhatsApp CRM, WhatsApp AI agents, AI voice agents, Instagram automation and custom software for businesses across India.',
  nodes: [
    { value: 'CRM', label: 'WhatsApp leads' },
    { value: 'Chat', label: 'WhatsApp AI agent' },
    { value: 'Voice', label: 'AI voice agent' },
    { value: 'Custom', label: 'Business software' },
  ],
  ctas: [
    { label: 'Work With Us', to: '/contact', primary: true },
    { label: 'Our Work', to: '/case-studies', primary: false },
  ],
}

// Fact band at the bottom of the hero.
export const stats = [
  { value: 'Jan 2025', label: 'Founded in New Delhi' },
  { value: 'Dwarka', label: 'Office in Sector 5, New Delhi' },
  { value: 'Hindi + English', label: 'Chat and voice agents' },
  { value: 'All India', label: 'Service area' },
]

// "AGENTiX at a glance" fact block. `notRelated`: [OWNER TO CONFIRM] before relying on it elsewhere.
export const glance = {
  heading: 'AGENTiX at a glance',
  facts: [
    { k: 'Brand', v: 'AGENTiX (website: ai-agentix.com)' },
    { k: 'Legal name', v: 'Santure AI Private Limited' },
    { k: 'Office', v: contactInfo.address },
    { k: 'Founders', v: 'Anant Sanadhya (CEO & Founder), Vimlendra Tiwari (Co-Founder & CTO) and Vitalsai Gorella (Co-Founder & CMO)' },
    { k: 'Products', links: [
      { label: 'WhatsApp CRM', to: '/software/crm' },
      { label: 'WhatsApp AI agent', to: '/software/whatsapp-ai-agent' },
      { label: 'AI voice agent', to: '/software/ai-voice-agent' },
      { label: 'Instagram automation', to: '/software/instagram-automation' },
      { label: 'custom software', to: '/software/custom-software-development' },
    ] },
    { k: 'Languages', v: 'Chat and voice agents can be set up for Hindi and English' },
    { k: 'Service area', v: 'All India, by phone, WhatsApp and video call. Office visits by appointment.' },
  ],
  notRelated: '', // owner to confirm (DEV-PENDING B6): 'AGENTiX (ai-agentix.com) is not related to other companies with similar names, such as Agentix.'
}

export const mission = {
  eyebrow: 'Our Mission',
  heading: 'Make useful AI practical for Indian businesses',
  bodies: [
    'The mission of AGENTiX is to make AI useful in the daily work of Indian businesses, not only in large companies. For most teams that daily work is WhatsApp chats, phone calls, follow-ups, bills and Excel sheets, so that is where our software starts.',
    'We build for how teams here already work: customers who write in Hindi or English, owners who check everything on a phone, and staff who need simple screens.',
  ],
  bullets: [
    'WhatsApp first',
    'Hindi and English agents',
    'GST invoices where a project needs them',
    'Designed with the DPDP Act in mind',
  ],
}

export const journey = {
  eyebrow: 'Our Journey',
  heading: 'Where AGENTiX is today',
  milestones: [
    { date: 'Jan 2025', title: 'Founded in New Delhi', text: 'AGENTiX started with a small founding team and one idea: make AI automation practical and affordable for Indian businesses of every size.' },
    { date: '2026', title: '11 client projects live', text: 'The AGENTiX portfolio lists 11 live client projects, including a serviced-apartment management system, an eco-resort booking platform, a gym CRM and a hospital website.' },
    { date: 'Now', title: 'More in development', text: 'Three more client projects are in development: a manufacturer CRM, a restoration services platform and a hair clinic platform. We label work that is not live yet as in development or prototype.' },
  ],
  cta: { label: 'Read the case studies', to: '/case-studies' },
}

export const values = {
  eyebrow: 'Our Values',
  heading: 'How we work with clients',
  // `stat` is a short summary line, never a result figure.
  items: [
    { title: 'Clear Scope First', text: 'We agree what will be built, what will not, and how you will check it before the work starts.', bullets: ['Written scope and quote', 'Integrations checked first', 'Design shown before the build', 'Support scope agreed in writing'], stat: 'Quote depends on scope' },
    { title: 'Partnership Mindset', text: 'We work with the people who will use the software, not only with the person who signs the order.', bullets: ['We learn your current process', 'Your team tests before go-live', 'First chats reviewed together', 'Reachable by phone and WhatsApp'], stat: 'Monday to Saturday, 10 AM to 7 PM' },
    { title: 'Radical Simplicity', text: 'If a screen needs a long manual, we have designed it badly. Staff should be able to use it on a phone.', bullets: ['Simple screens for non-technical teams', 'Phone-friendly design', 'Training for your users', 'Plain-language help'], stat: 'Training is part of go-live' },
    { title: 'Careful With Data', text: 'Security is planned from the start, and your data is used only for your project.', bullets: ['India hosting available on request', 'Encryption in transit and at rest', 'Role-based access controls', 'Designed with the DPDP Act, 2023 in mind'], stat: 'NDA & data processing agreement on request' },
    { title: 'People Stay in Charge', text: 'AI handles simple, repeated questions. A person decides on anything sensitive, unusual or costly.', bullets: ['Handover to a person at any time', 'You approve scripts and answers', 'Full chat history for your team', 'Approval before content is published'], stat: 'Your team can take over any chat' },
    { title: 'Honest About Status', text: 'We say which projects are live, which are in development and which are only prototypes or design concepts.', bullets: ['Real projects only as client work', 'Client names kept private', 'No result figures without proof', 'No promised rankings or returns'], stat: 'Status shown on our case studies' },
  ],
}

export const different = {
  eyebrow: 'What makes AGENTiX different?',
  heading: 'Four things you can check before you choose us',
  body: 'Ask any software company about these four points, including us.',
  items: [
    { title: 'Built Around WhatsApp', text: 'Most enquiries to Indian businesses start as a chat or a call. Our CRM keeps the chat next to the lead, so nobody has to search a personal phone.', metric: 'Ask for a demo with your own questions' },
    { title: 'Ready Product or Custom Build', text: 'Start with a ready product such as the WhatsApp CRM, or ask for software built around your process. We tell you when a ready product is enough.', metric: 'Subscription or one-time project' },
    { title: 'The Right Model for the Task', text: 'We choose the AI model for each task and test it on your sample questions. Where a fixed rule works better than AI, we use the rule.', metric: 'Tested on your questions before go-live' },
    { title: 'Clear Ownership', text: 'After full payment you own the custom code, workflows and AI configurations built for your project. AGENTiX keeps its own frameworks and reusable components.', metric: 'Written in our Terms of Service' },
  ],
}

// Leadership team — names, titles and qualifications as confirmed by the company.
// image: put the photo in /public/images/team/ (square, ≥ 400×400) and set the path
//        here, e.g. '/images/team/anant-sanadhya.webp'; null shows initials.
// qualification: short line under the title (degree / certification); '' hides it.
// bio: opens the "View profile" modal; '' means no modal. Do NOT invent bios.
export { leadership } from './leadership'

export const finalCta = {
  eyebrow: 'Ready to Start?',
  heading: "Let's Look at Your Process Together",
  body: 'Book a free 30-minute call with AGENTiX. Tell us which work takes the most time, and we will tell you what we would build first.',
  ctas: [
    { label: 'Book a Free Call', to: '/contact', primary: true },
    { label: 'See Case Studies', to: '/case-studies', primary: false },
  ],
}
