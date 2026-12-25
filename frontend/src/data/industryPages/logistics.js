// Logistics industry page. Honest scope only: no result figures, clients or prices.

export default {
  slug: 'logistics',
  meta: {
    title: 'AI & Software for Logistics in India | AGENTiX',
    description: 'Shipment updates, driver and customer messages and dispatch follow-ups on WhatsApp with AI agents. By AGENTiX, Dwarka, Delhi. Book a free demo.',
  },
  hero: {
    heading: 'Shipment updates and quotes without the phone calls',
    subheading: 'WhatsApp agents and a CRM for transporters, couriers and delivery companies, so customers get a status and new quote requests get a reply.',
    ctas: [
      { label: 'Book a free demo', to: '/book-a-demo', primary: true },
      { label: 'Supply chain solution', to: '/solutions/supply-chain', primary: false },
    ],
  },
  quickAnswer: {
    heading: 'What does AGENTiX build for logistics companies?',
    text: 'AGENTiX builds WhatsApp agents, CRM software and custom dispatch tools for transporters, couriers and delivery companies in India. The WhatsApp agent answers status questions from the details your office updates. The CRM keeps quote requests, complaints and payment follow-ups with a named owner. It suits firms where the dispatch team spends the day on "where is my order" calls. Dispatchers still plan vehicles and handle problems.',
    more: 'If your main problem is stock and purchasing, see [supply chain automation for stock and vendors](/solutions/supply-chain).',
  },
  solutions: {
    heading: 'Which logistics tasks can be automated?',
    items: [
      { name: 'Status replies', desc: 'A customer sends the order or docket number on WhatsApp and gets the last status your team or software recorded. Unclear or delayed orders go to a person.',
        points: ['Search by docket number', 'Last recorded status', 'Delay passed to the office', 'Hindi and English'] },
      { name: 'Quote requests', desc: 'The agent collects pickup, drop, load type, weight and date. The CRM gives the request to a salesperson, who prices it and follows up.',
        points: ['Route and load details', 'Assigned salesperson', 'Follow-up reminder', 'Won and lost quotes'] },
      { name: 'Driver updates', desc: 'Drivers send pickup, delay and delivery updates in a simple WhatsApp format, with a photo of the delivery proof. The office sees them against the order.',
        points: ['No new app for the basic setup', 'Photo of delivery proof', 'Delay reason', 'Update linked to the order'] },
      { name: 'Dispatch and billing tools', desc: 'When the basics run well, AGENTiX can build custom software for trip sheets, vehicle allocation, vendor bills and customer statements.',
        points: ['Trip sheets', 'Vehicle and driver list', 'Customer statements', 'Payment due list'] },
    ],
  },
  segments: {
    heading: 'Which logistics businesses is this for?',
    items: [
      { name: 'Transporters', desc: 'Full-load and part-load enquiries, trip updates and payment follow-up.' },
      { name: 'Courier & last-mile', desc: 'Many small deliveries and many status questions.' },
      { name: 'Packers & movers', desc: 'Quote requests from ads, with survey visits and follow-up.' },
      { name: 'Warehouse & 3PL', desc: 'Client-wise requests, dispatch notices and reports.' },
    ],
  },
  process: {
    heading: 'How does an order move through the system?',
    steps: [
      { title: 'Request', text: 'The customer sends a quote or booking request on WhatsApp.' },
      { title: 'Quote', text: 'A salesperson prices it, and the CRM sets a follow-up.' },
      { title: 'Dispatch', text: 'The office assigns a vehicle and records the trip.' },
      { title: 'Updates', text: 'The driver sends status messages, and the customer can ask any time.' },
      { title: 'Delivery proof', text: 'The photo is saved against the order.' },
      { title: 'Payment', text: 'The invoice goes out, and dues are followed up.' },
    ],
  },
  scope: {
    heading: 'What a logistics firm needs, and what stays with dispatch',
    items: [
      { title: 'What we need from you', points: ['How you record orders today', 'Status names your team uses', 'Common customer questions', 'One person who keeps status updated'] },
      { title: 'What stays with your team', points: ['Vehicle and route planning', 'Pricing and credit decisions', 'Damage and delay disputes', 'Calls with key customers'] },
      { title: 'Limits to know', points: ['Status replies are only as fresh as the last update', 'Live GPS needs a tracking device or its API', 'AGENTiX does not promise fuel or cost savings'] },
    ],
  },
  story: {
    heading: 'How AGENTiX helps logistics and delivery businesses',
    blocks: [
      { h3: 'The problem we see', text: 'A customer sends "Where is my order?" on WhatsApp. The person who knows the answer is on a call with a driver, and the driver has sent his update to a different phone. Dispatch notes are in one register, delivery confirmations in a group chat and new business enquiries in someone\'s personal inbox. By evening nobody knows which customer was answered, which delivery was confirmed and which new enquiry is still waiting for a quote. The customer calls again, or moves to another transporter.' },
      { h3: 'What we set up', bullets: [
        'WhatsApp status replies: a [WhatsApp AI agent](/software/whatsapp-ai-agent) answers common questions like order status, delivery time and pickup address from the details your team keeps updated, and passes anything unusual to a person.',
        'One list for enquiries and leads: every new booking request, quote request and complaint goes into a [WhatsApp CRM](/software/crm), with the name, route, load and the person responsible.',
        'Reminders for follow-up: the team gets a reminder for every quote that needs a reply, every payment that is due and every customer who asked to be called back.',
        'Driver and dispatch updates in one place, so the office sees the same information the customer is asking about.',
      ] },
      { h3: 'Who it does not suit', text: 'If you need a full transport management system with live GPS tracking, fleet telematics or warehouse robotics from day one, this is not the right starting point. We focus on customer messages, enquiries and follow-ups. Larger systems can be built as [custom software](/software/custom-software-development) later, once the basics run well.' },
      { h3: 'Where we are', text: 'Our office is in [Sector 5, Dwarka, New Delhi](/locations/dwarka). Tell us how orders and updates move in your business today and we will show you what can be set up first. [Contact AGENTiX](/contact) or [book a free demo](/book-a-demo).' },
    ],
  },
  faq: {
    heading: 'Logistics automation: common questions',
    items: [
      { q: 'Can customers check their order status on WhatsApp?', a: 'Yes. The WhatsApp AI agent can answer status questions from the details your team keeps updated, and it passes unusual questions to a person.' },
      { q: 'Do drivers need to install a new app?', a: 'Not for the basic setup. Drivers can keep sending updates on WhatsApp. If you need a separate driver app, AGENTiX can discuss it as custom software.' },
      { q: 'Can we start with only enquiries and follow-ups?', a: 'Yes. You can start with the WhatsApp CRM for quote requests and reminders, and add status replies once the team is comfortable.' },
      { q: 'Can the system show live vehicle location?', a: 'Only if your vehicles have GPS devices and the GPS provider shares data through an API. Without that, the customer sees the last status recorded by your office or driver.' },
      { q: 'Does AGENTiX replace our transport management software?', a: 'No. The WhatsApp agent and CRM work beside your transport software. If your software has an API or export, AGENTiX can check whether order status can be read from it.' },
      { q: 'What does a logistics WhatsApp setup cost?', a: 'The cost depends on the number of users, message flows and integrations. AGENTiX gives a quote after a free consultation. Meta charges for some WhatsApp messages separately.' },
    ],
  },
  cta: {
    heading: 'How many status calls did you get today?',
    body: 'Tell us how orders and updates move in your business. We will show what can be set up first.',
    ctas: [
      { label: 'Book a free demo', to: '/book-a-demo', primary: true },
      { label: 'Contact AGENTiX', to: '/contact', primary: false },
    ],
  },
}
