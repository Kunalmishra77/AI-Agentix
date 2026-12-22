// Logistics industry page — content verbatim from
// content-archive/pages/industries/logistics.md

export default {
  slug: 'logistics',
  heroImage: '/images/hero-ind-logistics.webp',
  meta: {
    title: 'AI & Software for Logistics in India | AGENTiX',
    description: 'Shipment updates, driver and customer messages and dispatch follow-ups on WhatsApp with AI agents. By AGENTiX, Dwarka, Delhi. Book a free demo.',
  },
  hero: {
    eyebrow: 'AI for Logistics',
    heading: 'Move Smarter with Logistics AI',
    subheading: 'Route optimization, automated customer updates, and warehouse intelligence that cut costs, improve delivery performance, and delight customers.',
    ctas: [
      { label: 'Book a Demo', to: '/contact', primary: true },
      { label: 'Supply Chain Solutions', to: '/solutions/supply-chain', primary: false },
    ],
    tags: ['Route Optimization', 'Shipment Tracking', 'Warehouse Intelligence', 'Demand Forecasting', 'Freight Rates', 'Customer Updates'],
  },
  stats: [
    { value: '18%', label: 'Fuel Cost Reduction', sub: 'via route optimization' },
    { value: '65%', label: 'WISMO Calls Reduced', sub: '“where is my order” volume' },
    { value: '99.8%', label: 'Order Accuracy', sub: 'warehouse pick accuracy' },
    { value: '22%', label: 'Warehouse Cost Savings', sub: 'operating cost reduction' },
  ],
  solutions: {
    eyebrow: 'Complete Logistics AI Platform',
    heading: 'Six modules across every dimension of logistics',
    items: [
      { name: 'Route Optimization AI', image: '/images/logistics-fleet.webp',
        desc: 'Dynamic routing engine processes real-time traffic, delivery windows, vehicle capacity, and driver schedules to generate optimal routes — reducing fuel costs by 18% and delivery time by 24%.',
        points: ['Real-time traffic routing', 'Delivery-window planning', 'Vehicle capacity balancing', '18% lower fuel cost'] },
      { name: 'Shipment Tracking Automation', image: '/images/logistics-fleet.webp',
        desc: 'Proactive customer notifications at every milestone — dispatch, in-transit, out-for-delivery, delivered. Reduces "where is my order" calls by 65% with zero manual effort.',
        points: ['Milestone notifications', 'Dispatch to delivery updates', '65% fewer WISMO calls', 'Zero manual effort'] },
      { name: 'Warehouse Intelligence', image: '/images/inventory.webp',
        desc: 'AI-driven pick path optimization, slotting recommendations, and labor scheduling cut warehouse operating costs by 22% while improving order accuracy to 99.8%.',
        points: ['Pick path optimization', 'Slotting recommendations', 'Labor scheduling', '99.8% order accuracy'] },
      { name: 'Demand Forecasting', image: '/images/forecasting.webp',
        desc: 'Machine learning analyzes historical shipment data, seasonal patterns, and market signals to forecast demand with 94% accuracy — enabling optimal fleet and inventory positioning.',
        points: ['Historical shipment analysis', 'Seasonal pattern detection', '94% forecast accuracy', 'Optimal fleet positioning'] },
      { name: 'Freight Rate Automation', image: '/images/business-intelligence.webp',
        desc: 'AI compares carrier rates in real-time, negotiates spot rates, and auto-selects the optimal carrier per shipment based on cost, transit time, and reliability scores.',
        points: ['Real-time rate comparison', 'Spot-rate negotiation', 'Optimal carrier selection', 'Reliability scoring'] },
      { name: 'Customer Communication Hub', image: '/images/chat-support.webp',
        desc: 'Automated updates across WhatsApp, SMS, and email. Handles delivery exceptions, rescheduling requests, and POD confirmations without dispatcher involvement.',
        points: ['WhatsApp, SMS & email', 'Delivery exception handling', 'Rescheduling requests', 'POD confirmations'] },
    ],
  },
  segments: {
    eyebrow: 'Built for Every Logistics Model',
    heading: 'From last-mile to cross-border freight',
    items: [
      { name: 'Last-Mile Delivery', desc: 'Route optimization and customer communication for B2C home delivery operations.' },
      { name: '3PL Operators', desc: 'Multi-client warehouse and distribution management with client-specific dashboards.' },
      { name: 'Express Freight', desc: 'Time-critical shipment management with real-time visibility and exception handling.' },
      { name: 'In-Plant Logistics', desc: 'Material movement, internal transfer, and dock scheduling automation.' },
      { name: 'Cross-Border', desc: 'Customs documentation automation and international freight coordination.' },
    ],
  },
  process: {
    eyebrow: 'AI-Driven Delivery Lifecycle',
    heading: 'Automation from order intake to proof of delivery',
    steps: [
      { no: '01', title: 'Order Intake', text: 'AI ingests orders from ERP, portal, or EDI — validates, classifies, and priorities automatically' },
      { no: '02', title: 'Load Planning', text: 'Optimal vehicle loading sequences generated considering weight, volume, and delivery sequence' },
      { no: '03', title: 'Route Generation', text: 'Dynamic routes calculated with real-time traffic, delivery windows, and fuel cost optimization' },
      { no: '04', title: 'In-Transit Updates', text: 'Customer notifications triggered at dispatch, transit, and pre-delivery milestones automatically' },
      { no: '05', title: 'Exception Handling', text: 'Failed deliveries, traffic delays, and customer changes handled automatically with rerouting' },
      { no: '06', title: 'POD & Settlement', text: 'Digital proof of delivery captured, invoices generated, and carrier payments processed automatically' },
    ],
  },
  proof: {
    eyebrow: 'Logistics Success Stories',
    heading: 'Fleets that cut costs with AI',
    items: [
      { tag: 'Swiftway Express', stat: '18% fuel cost reduction', text: 'Route optimization AI cut average delivery distance by 24% for a fleet of 380 vehicles — saving ₹6.2Cr annually in fuel alone.', meta: '₹6.2Cr/year saved' },
      { tag: 'StoreMart 3PL', stat: '65% fewer WISMO calls', text: 'Proactive WhatsApp notifications reduced inbound customer tracking calls from 800/day to under 280, saving 12 support FTEs.', meta: '12 FTEs saved' },
      { tag: 'FastFreight India', stat: '99.8% order accuracy', text: 'AI-guided pick paths and real-time barcode verification eliminated ₹1.8Cr in annual mis-ship costs and customer returns.', meta: '₹1.8Cr saved' },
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
      { h3: 'Talk to us', text: 'Our office is in [Sector 5, Dwarka, New Delhi](/locations/dwarka). Tell us how orders and updates move in your business today and we will show you what can be set up first. [Contact AGENTiX](/contact) or [book a free demo](/book-a-demo).' },
    ],
  },
  faq: {
    heading: 'Logistics AI — Questions Answered',
    items: [
      { q: 'Can customers check their order status on WhatsApp?', a: 'Yes. The WhatsApp AI agent can answer status questions from the details your team keeps updated, and it passes unusual questions to a person.' },
      { q: 'Do drivers need to install a new app?', a: 'Not for the basic setup. Drivers can keep sending updates on WhatsApp. If you need a separate driver app, we can discuss it as custom software.' },
      { q: 'Can we start with only enquiries and follow-ups?', a: 'Yes. Many businesses start with the WhatsApp CRM for enquiries and reminders, and add status replies once the team is comfortable.' },
      { q: 'How does route optimization AI handle last-minute changes?', a: 'The AI recalculates routes in real-time when new orders arrive, deliveries fail, or traffic conditions change — dispatchers see updated routes on their dashboard instantly.' },
      { q: 'Which TMS and fleet management systems do you integrate with?', a: 'We integrate with SAP TM, Oracle TMS, Manhattan Associates, BluJay, Trimble, and most telematics platforms via APIs. Custom integrations available for proprietary systems.' },
      { q: 'Can it handle both B2B and B2C delivery models?', a: 'Yes. The platform handles express B2C last-mile, bulk B2B freight, and mixed fleets with different SLA rules, documentation requirements, and notification flows.' },
      { q: 'How does the freight rate AI avoid choosing unreliable carriers?', a: 'Carrier reliability scoring uses historical on-time performance, damage rates, and customer feedback alongside rate comparisons. Reliability weights are configurable per lane.' },
      { q: 'What visibility do customers and shippers get?', a: 'A branded tracking portal provides real-time GPS visibility, ETA updates, and proof of delivery photos. Embeddable on your website or accessible via direct link.' },
    ],
  },
  cta: {
    heading: 'Optimize Your Logistics Operations',
    body: 'Join 250+ logistics companies using AGENTiX to cut costs and improve delivery performance.',
    ctas: [
      { label: 'Get Started Today', to: '/contact', primary: true },
      { label: 'Talk to Sales', to: '/contact', primary: false },
    ],
  },
}
