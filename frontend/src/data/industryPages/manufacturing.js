// Manufacturing industry page. Angle: the office side (enquiries, quotations, dealers, service).
// The shop floor (planning, quality, maintenance) is /solutions/manufacturing.
// Honest scope only: no result figures, clients or prices.

export default {
  slug: 'manufacturing',
  heroImage: '/images/hero-ind-manufacturing.webp',
  meta: {
    title: 'AI & Software for Manufacturing in India | AGENTiX',
    description: 'CRM, dealer portal, quotations, orders and service requests for manufacturers in India, in one connected system. By AGENTiX, Dwarka, Delhi.',
  },
  hero: {
    eyebrow: 'Manufacturing',
    heading: 'Software for Manufacturers: Enquiries, Dealers, Quotations and Service',
    subheading: 'Connect the sales office, dealers, store and service team, from the first enquiry to after-sales support, and add shop floor reports when you are ready.',
    ctas: [
      { label: 'Book a Free Demo', to: '/book-a-demo', primary: true },
      { label: 'Shop Floor Automation', to: '/solutions/manufacturing', primary: false },
    ],
    tags: ['Dealer enquiries', 'Quotations', 'Orders', 'Service requests', 'Plant reports'],
  },
  quickAnswer: {
    heading: 'What does AGENTiX build for manufacturers?',
    text: 'AGENTiX builds CRM, dealer portals and custom software for manufacturers in India. The software connects enquiries, product catalogue, quotations, orders, stock and service requests, so the sales office and dealers work from the same information. It suits makers of fittings, equipment, components and consumer goods who sell through dealers or a sales team. Prices, credit limits and production priority stay with your managers.',
    more: 'For production entry, quality checks and machine maintenance, see [shop floor automation for factories](/solutions/manufacturing).',
  },
  solutions: {
    eyebrow: 'What We Set Up',
    heading: 'Which manufacturing office tasks can be automated?',
    items: [
      { name: 'Enquiries and Quotations', image: '/images/sales-agent.webp',
        desc: 'Enquiries from dealers, exhibitions, WhatsApp and the website reach one CRM. The salesperson picks products from the catalogue and sends a PDF quotation.',
        points: ['One enquiry list', 'Product series and finishes', 'PDF quotation', 'Follow-up reminders'] },
      { name: 'Dealer Portal', image: '/images/crm-sync.webp',
        desc: 'Dealers log in to see products, place orders and check order status. The sales office no longer has to retype orders from WhatsApp messages.',
        points: ['Dealer login', 'Order placing', 'Order status', 'Dealer-wise price list'] },
      { name: 'Orders and Stock', image: '/images/inventory.webp',
        desc: 'Accepted quotations become orders, and the store sees what to pack. Stock falls when goods are dispatched, and short items are listed.',
        points: ['Quotation to order', 'Dispatch list', 'Stock by item', 'Short item list'] },
      { name: 'Service Requests', image: '/images/predictive-maintenance.webp',
        desc: 'A customer or dealer raises a service request, and the office assigns a technician. The visit, photos and parts used stay on the request.',
        points: ['Service ticket', 'Technician assignment', 'Visit photos', 'Service history'] },
    ],
  },
  segments: {
    eyebrow: 'Who It Suits',
    heading: 'Which manufacturers is this for?',
    items: [
      { name: 'Fittings & Hardware', desc: 'Large catalogues with series, sizes and finishes.' },
      { name: 'Machinery & Equipment', desc: 'Long enquiries, custom quotations and after-sales service.' },
      { name: 'Auto & Engineering Components', desc: 'Repeat orders, schedules and dispatch follow-up.' },
      { name: 'Textiles & Apparel', desc: 'Sample requests, order stages and buyer updates.' },
      { name: 'Food & Consumer Goods', desc: 'Distributor orders, schemes and stock by batch.' },
      { name: 'Electricals & Electronics', desc: 'Dealer orders, warranty and service requests.' },
    ],
  },
  process: {
    eyebrow: 'How We Work',
    heading: 'How does a manufacturer get started?',
    steps: [
      { no: '01', title: 'Study', text: 'We look at your enquiry sheet, quotation format and order book.' },
      { no: '02', title: 'Catalogue', text: 'Products, variants and price lists are cleaned and loaded.' },
      { no: '03', title: 'Sales first', text: 'The sales office uses enquiries and quotations.' },
      { no: '04', title: 'Dealers next', text: 'A few dealers try the portal and give feedback.' },
      { no: '05', title: 'Service', text: 'Service requests and technicians are added.' },
      { no: '06', title: 'Plant data', text: 'Production and maintenance reports can follow.' },
    ],
  },
  scope: {
    eyebrow: 'Before You Start',
    heading: 'What a manufacturer needs, and what stays with managers',
    items: [
      { title: 'What we need from you', points: ['Product list with codes and variants', 'Price lists and discount rules', 'Quotation and order formats', 'A few dealers willing to test'] },
      { title: 'What stays with your team', points: ['Discounts and credit limits', 'Technical advice on products', 'Production priority', 'Warranty decisions'] },
      { title: 'Limits to know', points: ['It is not a full ERP on day one', 'Dealers need training to stop ordering by phone', 'An untidy catalogue takes time to clean'] },
    ],
    work: 'Related work: AGENTiX is building a CRM for a bathroom-fittings manufacturer with leads, catalogue, quotations, orders, service tickets and a dealer portal. The project is in development. AGENTiX also built a live website for a brass foundry. See [the manufacturer CRM project](/case-studies/manufacturer-crm) and [all AGENTiX project write-ups](/case-studies).',
  },
  faq: {
    heading: 'Software for Manufacturers: Common Questions',
    items: [
      { q: 'What should a manufacturer automate first?', a: 'If you lose enquiries or send quotations late, begin with a CRM and quotation builder. If sales run well but production reports are late, begin with shop floor entries. One area at a time works better than everything together.' },
      { q: 'Can dealers place orders without calling us?', a: 'Yes. A dealer portal lets dealers see products, place orders and check status. Your office can still approve each order before it goes to the store.' },
      { q: 'Can AGENTiX build quotations from our product catalogue?', a: 'Yes. The salesperson chooses the product, size and finish, and the system prepares a PDF in your format. Discounts can need approval above a limit you set.' },
      { q: 'Will it work with Tally or our ERP?', a: 'Usually, if data can move through an API or regular import and export files. AGENTiX agrees which system is the final record for stock, orders and accounts before building.' },
      { q: 'How is a manufacturing CRM different from a general CRM?', a: 'A manufacturing CRM also handles product variants, dealer price lists, quotations, orders and service requests. A general CRM mainly tracks contacts, deals and calls.' },
      { q: 'How long does it take to build?', a: 'The time depends on the modules, the size of the catalogue and the integrations. AGENTiX shares a timeline with the scope and quote after the requirement discussion.' },
    ],
  },
  cta: {
    heading: 'Bring Your Catalogue and One Quotation',
    body: 'We will show how that quotation could be made, sent and followed up in a system built for your products.',
    ctas: [
      { label: 'Book a Free Demo', to: '/book-a-demo', primary: true },
      { label: 'Contact AGENTiX', to: '/contact', primary: false },
    ],
  },
}
