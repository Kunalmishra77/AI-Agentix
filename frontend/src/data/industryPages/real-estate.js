// Real Estate industry page. Honest scope only: no result figures, clients or prices.

export default {
  slug: 'real-estate',
  heroImage: '/images/hero-ind-real-estate.webp',
  meta: {
    title: 'AI & CRM for Real Estate in India | AGENTiX',
    description: 'Track property leads, site visits and follow-ups in one WhatsApp CRM, with AI agents answering first enquiries. AGENTiX, Dwarka, Delhi.',
  },
  hero: {
    eyebrow: 'Real Estate',
    heading: 'A CRM and AI Agents for Property Leads and Site Visits',
    subheading: 'Reply to portal, ad and WhatsApp enquiries quickly, find out budget and location, and keep every site visit and follow-up on one list.',
    ctas: [
      { label: 'Book a Free Demo', to: '/book-a-demo', primary: true },
      { label: 'See the WhatsApp CRM', to: '/software/crm', primary: false },
    ],
    tags: ['Property leads', 'Budget and location', 'Site visits', 'Follow-ups', 'Channel partners'],
  },
  quickAnswer: {
    heading: 'What does AGENTiX build for real estate teams?',
    text: 'AGENTiX builds WhatsApp CRM software and AI agents for brokers, builders and channel partners in India. The AI agent replies to a new enquiry, asks about budget, location and type of property, and requests a site visit slot. The CRM keeps the lead, the visit and the next call date. It suits teams that buy leads from ads and portals. Agents still show property, advise and negotiate.',
    more: 'Read more about the [WhatsApp CRM for sales teams](/software/crm) and the [AI voice agent that calls new leads](/software/ai-voice-agent).',
  },
  challenges: {
    eyebrow: 'The Problem',
    heading: 'Where do property leads get lost?',
    items: [
      { title: 'Slow first call', desc: 'The same buyer fills forms on several portals. The team that calls late speaks to someone who has already fixed a visit.' },
      { title: 'Unclear requirement', desc: 'Agents spend time on leads that do not match in budget, area or property type.' },
      { title: 'Missed visits', desc: 'A site visit is fixed on the phone, no reminder goes out and the buyer does not come.' },
      { title: 'Lost history', desc: 'When an agent leaves, the chats and notes leave with their phone.' },
    ],
  },
  solutions: {
    eyebrow: 'What We Set Up',
    heading: 'Which real estate tasks can be automated?',
    items: [
      { name: 'First Reply and Qualification', image: '/images/lead-scoring.webp',
        desc: 'The WhatsApp or voice agent contacts the enquirer, asks about budget, location, size and timing, and saves the answers. Your agent calls with the details already known.',
        points: ['Budget and location', 'Buy, rent or invest', 'Hot, warm and cold tags', 'Hindi and English'] },
      { name: 'Property Shortlist', image: '/images/personalization.webp',
        desc: 'The CRM lists properties from your inventory that match the buyer’s budget and area. The agent picks which ones to send on WhatsApp with photos and details.',
        points: ['Your own inventory', 'Match by budget and area', 'Photos and brochure', 'Agent decides what to send'] },
      { name: 'Site Visits', image: '/images/scheduling.webp',
        desc: 'The buyer picks a slot, and the buyer and the agent get a reminder. After the visit, the CRM asks the agent for feedback and the next step.',
        points: ['Slot booking', 'Location pin and reminder', 'Visit feedback', 'Next follow-up date'] },
      { name: 'Follow-Up and Documents', image: '/images/document-ocr.webp',
        desc: 'Long sales need patient follow-up. The CRM keeps the next call date, payment stage and a checklist of documents for each buyer.',
        points: ['Next call date', 'Booking and payment stage', 'Document checklist', 'Handover to another agent'] },
    ],
  },
  segments: {
    eyebrow: 'Who It Suits',
    heading: 'Which real estate businesses is this for?',
    items: [
      { name: 'Builders & Developers', desc: 'Project launches with many leads, sales teams and channel partners.' },
      { name: 'Brokers & Agencies', desc: 'Leads from portals, ads and references for sale and rent.' },
      { name: 'Commercial Property', desc: 'Office and shop enquiries with longer follow-up.' },
      { name: 'Property Managers', desc: 'Tenant requests, rent reminders and owner updates.' },
    ],
  },
  process: {
    eyebrow: 'Buyer Journey',
    heading: 'How does a property lead move through the CRM?',
    steps: [
      { no: '01', title: 'Enquiry', text: 'The lead comes from a portal, ad, website or WhatsApp.' },
      { no: '02', title: 'Requirement', text: 'The AI agent asks about budget, area, size and timing.' },
      { no: '03', title: 'Shortlist', text: 'Your agent sends matching properties.' },
      { no: '04', title: 'Site visit', text: 'The slot is booked, and reminders go out.' },
      { no: '05', title: 'Negotiation', text: 'Your agent discusses price and terms.' },
      { no: '06', title: 'Booking', text: 'The CRM tracks documents and payment stages.' },
    ],
  },
  scope: {
    eyebrow: 'Before You Start',
    heading: 'What a real estate team needs, and what stays with agents',
    items: [
      { title: 'What we need from you', points: ['Your lead sheet and lead sources', 'Property list with price, area and photos', 'Qualifying questions', 'Rules for sharing leads between agents'] },
      { title: 'What stays with your agents', points: ['Site visits and advice', 'Price negotiation', 'Legal and RERA checks with your lawyer', 'Final confirmation of availability'] },
      { title: 'Limits to know', points: ['Portal connections depend on the portal and your plan', 'The CRM cannot improve poor quality leads', 'Calls must follow TRAI rules', 'AGENTiX does not promise bookings'] },
    ],
  },
  faq: {
    heading: 'Real Estate CRM and AI: Common Questions',
    items: [
      { q: 'How does an AI agent handle property enquiries at night?', a: 'The AI agent replies on WhatsApp, asks about budget, location and property type, and offers a site visit slot. Your agent sees the full chat in the CRM the next morning.' },
      { q: 'Can leads from property portals come into the CRM?', a: 'Often yes, if the portal and your plan allow it through an API or email. Leads from Meta ads, Google and Excel sheets can also be brought in. AGENTiX checks each source before quoting.' },
      { q: 'Can the CRM divide leads between agents?', a: 'Yes. Leads can be shared by project, area or turn. A manager can move a lead to another agent, and the chat history stays with the lead.' },
      { q: 'Can we run more than one project in the same CRM?', a: 'Yes. Each project can have its own inventory, questions, agents and reports. The owner can see all projects together.' },
      { q: 'Does the software help with RERA compliance?', a: 'The CRM can store project details, documents and a record of messages. It does not confirm legal compliance. Your lawyer or compliance person should check RERA requirements and advertisements.' },
      { q: 'Is a CRM useful for a two-person brokerage?', a: 'It is useful if you handle many leads a week or lose track of follow-ups. If you manage a few clients by reference, a shared sheet and a phone may be enough.' },
    ],
  },
  cta: {
    heading: 'Bring Your Last Fifty Leads',
    body: 'We will show how they would look in the CRM, with stages, owners and the next call date.',
    ctas: [
      { label: 'Book a Free Demo', to: '/book-a-demo', primary: true },
      { label: 'Contact AGENTiX', to: '/contact', primary: false },
    ],
  },
}
