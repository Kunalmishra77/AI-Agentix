// Supply Chain Automation detail page. Honest scope only: no result figures, clients or prices.

export default {
  slug: 'supply-chain',
  heroImage: '/images/hero-supply-chain.webp',
  meta: {
    title: 'Supply Chain Automation for Businesses in India | AGENTiX',
    description: 'Demand forecasts, stock alerts, vendor follow-ups and dispatch updates with AI agents and custom software. By AGENTiX, Dwarka, Delhi.',
  },
  hero: {
    eyebrow: 'Supply Chain',
    heading: 'Supply Chain Automation for Stock, Vendors and Dispatch',
    body: 'See stock across locations, get reorder alerts, follow up vendors and send dispatch updates from one system built around how you buy, store and sell.',
    ctas: [
      { label: 'Book a Free Demo', to: '/book-a-demo', primary: true },
      { label: 'For Logistics Firms', to: '/industries/logistics', primary: false },
    ],
  },
  quickAnswer: {
    heading: 'What does supply chain automation cover?',
    text: 'Supply chain automation is software that tracks stock, raises reorder alerts, follows up vendors and sends dispatch updates. It suits distributors, manufacturers and multi-location sellers in India who manage stock in Tally and Excel. AGENTiX builds supply chain software that connects your stock, purchase and dispatch data. Forecasts support the buyer, and the buyer still approves each purchase order.',
    more: 'Transport and delivery companies have different needs. See [automation for logistics and delivery businesses](/industries/logistics).',
  },
  capabilities: {
    eyebrow: 'What We Build',
    heading: 'Which supply chain steps can be automated?',
    items: [
      { name: 'Stock Visibility', image: '/images/inventory.webp', icon: 'inventory',
        desc: 'Stock from each warehouse or shop shows on one screen by item and location. The number is as current as the last entry or sync, and the screen shows when that was.',
        points: ['Stock by item and location', 'Transfers between locations', 'Batch and expiry fields', 'Time of last update shown'] },
      { name: 'Reorder Alerts', image: '/images/workflow-automation.webp', icon: 'alert',
        desc: 'Each item has a minimum level and a supplier lead time. The system alerts the buyer when stock is close to the level and drafts a purchase order to review.',
        points: ['Minimum level per item', 'Supplier lead time', 'Draft purchase order', 'Buyer approval'] },
      { name: 'Demand Forecasts', image: '/images/forecasting.webp', icon: 'forecast',
        desc: 'The system uses your past sales to suggest expected demand by item. Buyers can adjust for a festival, a scheme or a new customer that history does not show.',
        points: ['Based on your sales history', 'Season patterns where data exists', 'Manual adjustment', 'Forecast against actual'] },
      { name: 'Vendor Follow-Up', image: '/images/business-intelligence.webp', icon: 'users',
        desc: 'Vendors get order copies and delivery reminders on WhatsApp or email. Late deliveries are listed so the buyer calls the right vendor first.',
        points: ['Order copy to the vendor', 'Delivery reminders', 'Late delivery list', 'Quote comparison sheet'] },
      { name: 'Dispatch Updates', image: '/images/logistics-fleet.webp', icon: 'truck',
        desc: 'Customers and dealers receive an update when goods are packed, dispatched or delayed. The status comes from your team or from a courier that shares its data.',
        points: ['Order status messages', 'Delay alerts', 'Proof of delivery upload', 'Fewer status calls to answer'] },
      { name: 'Reports', image: '/images/analytics-bi.webp', icon: 'analytics',
        desc: 'Reports show slow-moving items, stock-outs, pending orders and vendor delays. The owner can filter by item, location or vendor.',
        points: ['Slow-moving stock', 'Stock-out list', 'Pending purchase orders', 'Vendor delay history'] },
    ],
  },
  signature: {
    type: 'calculator',
    eyebrow: 'Reorder Point Calculator',
    heading: 'When should you reorder an item?',
    body: 'Enter the numbers for one item. The reorder point is daily sales multiplied by lead time, plus your safety stock.',
    note: 'Standard reorder point arithmetic on the numbers you enter. Uneven sales or unreliable vendors need a larger safety stock.',
    inputs: [
      { key: 'daily', label: 'Average units sold per day', min: 1, max: 1000, step: 1, default: 20 },
      { key: 'lead', label: 'Supplier lead time', min: 1, max: 90, step: 1, default: 10, unit: 'days' },
      { key: 'safety', label: 'Safety stock you want to keep', min: 0, max: 30, step: 1, default: 5, unit: 'days of sales' },
    ],
    outputs: [
      { key: 'point', label: 'Reorder when stock falls to', unit: 'units', compute: (v) => v.daily * v.lead + v.daily * v.safety },
      { key: 'lead', label: 'Units sold while you wait for delivery', unit: 'units', compute: (v) => v.daily * v.lead },
      { key: 'buffer', label: 'Safety stock', unit: 'units', compute: (v) => v.daily * v.safety },
    ],
  },
  process: {
    eyebrow: 'The Workflow',
    heading: 'How does an automated reorder cycle work?',
    steps: [
      { no: '01', title: 'Sales and stock sync', text: 'The system reads sales and stock entries from your current software.' },
      { no: '02', title: 'Level check', text: 'Each item is checked against its reorder level.' },
      { no: '03', title: 'Draft order', text: 'A draft purchase order is prepared for low items.' },
      { no: '04', title: 'Buyer approves', text: 'The buyer changes quantity or vendor and approves.' },
      { no: '05', title: 'Vendor follow-up', text: 'The vendor gets the order and delivery reminders.' },
      { no: '06', title: 'Receipt and dispatch', text: 'Stock is updated and customers are told about dispatch.' },
    ],
  },
  integrations: {
    eyebrow: 'Connections',
    heading: 'What can the supply chain system connect to?',
    body: 'These are examples. A connection needs an API or a regular export from the other system, and we check that before giving a quote.',
    tools: ['Tally', 'Zoho Inventory', 'Shopify', 'WooCommerce', 'Courier APIs', 'Barcode scanners', 'WhatsApp Business API', 'Excel / Google Sheets'],
  },
  compare: {
    eyebrow: 'Side by Side',
    heading: 'Supply chain software or Excel stock sheets?',
    cols: ['Task', 'With automation', 'Excel and calls'],
    rows: [
      { cap: 'Stock position', ai: 'One screen for all locations', traditional: 'One sheet per location' },
      { cap: 'Reorder', ai: 'Alert at your set level', traditional: 'Noticed when stock runs out' },
      { cap: 'Purchase orders', ai: 'Drafted, then approved by the buyer', traditional: 'Typed each time' },
      { cap: 'Vendor delays', ai: 'Listed with history', traditional: 'Remembered by one person' },
      { cap: 'Dispatch status', ai: 'Message to the customer', traditional: 'Customer calls to ask' },
    ],
  },
  scope: {
    eyebrow: 'Before You Start',
    heading: 'What supply chain automation needs, and where it stops',
    items: [
      { title: 'What it needs from you', points: ['A clean item list with codes', 'Past sales data for forecasts', 'Regular stock entry by your team', 'Supplier lead times'] },
      { title: 'What stays with a person', points: ['Approving purchase orders', 'Choosing and negotiating with vendors', 'Adjusting for festivals and schemes', 'Physical stock counts'] },
      { title: 'Limits to know', points: ['Forecasts are estimates and can be wrong', 'New items have no history to learn from', 'Wrong stock entries give wrong alerts', 'Vehicle GPS tracking needs a separate device'] },
    ],
    work: 'Related work: AGENTiX is building a CRM for a bathroom-fittings manufacturer that covers catalogue, quotations, orders, inventory and a dealer portal. The project is in development. See [the manufacturer CRM project](/case-studies/manufacturer-crm).',
  },
  faq: {
    heading: 'Supply Chain Automation: Common Questions',
    items: [
      { q: 'Can supply chain automation work with Tally?', a: 'Often yes. AGENTiX can exchange data with Tally through its integration options or through regular file exports. The right method depends on your Tally version and setup, so it is checked before the build.' },
      { q: 'How accurate is AI demand forecasting?', a: 'Accuracy depends on your data. Items with steady sales and a long history forecast better than new or irregular items. AGENTiX shows forecast against actual sales, so you can judge it before relying on it.' },
      { q: 'Can the system place purchase orders by itself?', a: 'It can, but AGENTiX recommends a draft that the buyer approves. A wrong stock entry or an unusual week could otherwise trigger an order you do not need.' },
      { q: 'Can we manage more than one warehouse?', a: 'Yes. Stock, reorder levels and transfers can be set separately for each warehouse or shop. Each location must enter or sync its own stock movements.' },
      { q: 'Do our vendors have to use new software?', a: 'No. Vendors can receive orders and reminders on WhatsApp or email. A vendor login can be added later if you want vendors to update delivery dates themselves.' },
      { q: 'What is the reorder point formula?', a: 'Reorder point equals average daily sales multiplied by supplier lead time in days, plus safety stock. For example, 20 units a day with a 10-day lead time and 100 units of safety stock gives a reorder point of 300 units.' },
    ],
  },
  cta: {
    heading: 'Start With Your Fast-Moving Items',
    body: 'Share how you track stock and place orders today. We will suggest a small first scope in a free consultation.',
    ctas: [
      { label: 'Book a Free Demo', to: '/book-a-demo', primary: true },
      { label: 'Contact AGENTiX', to: '/contact', primary: false },
    ],
  },
}
