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
  heading: 'The people behind AGENTiX',
  body: 'Three founders run this software and AI company from Dwarka, New Delhi. They lead strategy, engineering and delivery.',
}

// One line under each photo, taken from the confirmed bios in data/leadership.js (same order).
// `crop`: zoom and focus point, so the three faces read at a similar size.
export const people = [
  { line: 'Leads the company’s direction, partnerships and healthcare work.', crop: { transform: 'scale(1.32)', transformOrigin: '50% 22%' } },
  { line: 'Leads the technical build: AI and voice models, integrations and data.' },
  { line: 'Leads go-to-market and the rollout of each project.' },
]

export const mission = {
  heading: 'Make useful AI practical for Indian businesses',
  lead: 'AGENTiX is the brand of Santure AI Private Limited. We build WhatsApp CRM, WhatsApp AI agents, AI voice agents, Instagram automation and custom software for businesses across India.',
  bodies: [
    'For most teams, daily work is WhatsApp chats, phone calls, follow-ups, bills and Excel sheets. That is where our software starts.',
    'We build for customers who write in Hindi or English, owners who check everything on a phone, and staff who need simple screens.',
  ],
}

export const beliefs = {
  heading: 'What we believe about building software',
  items: [
    { title: 'If a screen needs a long manual, we have designed it badly.', text: 'Staff should be able to use it on a phone. Training is part of go-live.' },
    { title: 'A person decides anything sensitive, unusual or costly.', text: 'AI handles simple, repeated questions. Your team can take over any chat, at any time.' },
    { title: 'We say what is live, and what is not.', text: 'Every project is labelled live, in development or prototype. No result figures without proof, and no promised rankings or returns.' },
  ],
}

export const today = {
  heading: 'Where the work is today',
  figures: [
    { value: '11', label: 'client projects live', text: 'Including a serviced-apartment management system, an eco-resort booking platform, a gym CRM and a hospital website.' },
    { value: '3', label: 'more in development', text: 'A manufacturer CRM, a restoration services platform and a hair clinic platform.' },
  ],
  cta: { label: 'See the case studies', to: '/case-studies' },
  shots: [
    { name: 'hospital-website-doctors', to: '/case-studies/hospital-website-cms', alt: 'Hospital website page that lists doctors with a button to book an appointment', caption: 'Hospital website, live' },
    { name: 'gym-crm-today', to: '/case-studies/gym-crm', alt: 'Today screen of the gym CRM on a phone in Hindi, showing members, check-ins, fees due and calls', caption: 'Gym CRM in Hindi, live' },
  ],
}

export const different = {
  heading: 'What you can check before you choose us',
  body: 'Ask any software company about these points, including us.',
  items: [
    { title: 'Built around WhatsApp', text: 'Most enquiries to Indian businesses start as a chat or a call. Our CRM keeps the chat next to the lead, so nobody has to search a personal phone. Ask for a demo with your own questions.' },
    { title: 'Ready product or custom build', text: 'Start with a ready product such as the WhatsApp CRM, or ask for software built around your process. We tell you when a ready product is enough. You pay by subscription or as a one-time project.' },
    { title: 'The right model for the task', text: 'We choose the AI model for each task and test it on your sample questions before go-live. Where a fixed rule works better than AI, we use the rule.' },
    { title: 'Clear ownership', text: 'After full payment you own the custom code, workflows and AI configurations built for your project. AGENTiX keeps its own frameworks and reusable components. This is written in our Terms of Service.' },
    { title: 'Clear scope first', text: 'We agree in writing what will be built, what will not, and how you will check it before the work starts. Integrations are checked first and the design is shown before the build. The quote and support depend on that scope.' },
    { title: 'Your team in the room', text: 'We work with the people who will use the software, not only with the person who signs the order. We learn your current process, your team tests before go-live, and we review the first chats together.' },
    { title: 'Careful with data', text: 'Your data is used only for your project. It is encrypted in transit and at rest, and access is by role. Hosting in India, an NDA and a data processing agreement are available on request. We design with the DPDP Act, 2023 in mind.' },
    { title: 'GST and client privacy', text: 'We add GST invoices where a project needs them. You approve scripts and answers, content is approved before it is published, and client names stay private.' },
  ],
}

// "AGENTiX at a glance" fact block. `notRelated`: [OWNER TO CONFIRM] before relying on it elsewhere.
export const glance = {
  heading: 'AGENTiX at a glance',
  facts: [
    { k: 'Brand', v: 'AGENTiX (website: ai-agentix.com)' },
    { k: 'Legal name', v: 'Santure AI Private Limited' },
    { k: 'Founded', v: 'January 2025, New Delhi' },
    { k: 'Founders', v: 'Anant Sanadhya (CEO & Founder), Vimlendra Tiwari (Co-Founder & CTO) and Vitalsai Gorella (Co-Founder & CMO)' },
    { k: 'Office', v: contactInfo.address },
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

export const finalCta = {
  heading: 'Let’s look at your process together',
  body: 'Book a free 30-minute call. Tell us which work takes the most time, and we will tell you what we would build first.',
}
