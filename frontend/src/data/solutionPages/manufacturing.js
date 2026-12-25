// Manufacturing Automation detail page. Angle: the shop floor (planning, quality, maintenance).
// The office side (dealers, quotations, service) is /industries/manufacturing.
// Honest scope only: no result figures, clients or prices.

export default {
  slug: 'manufacturing',
  meta: {
    title: 'Manufacturing Automation for Factories in India | AGENTiX',
    description: 'Production planning, maintenance alerts, quality checks and plant reports with AI and custom software. By AGENTiX, Dwarka, Delhi. Free demo.',
  },
  hero: {
    heading: 'Manufacturing automation for quality and maintenance',
    body: 'Move production entries, quality checks and machine complaints from registers to one system. See today’s position today.',
    ctas: [
      { label: 'Book a free demo', to: '/book-a-demo', primary: true },
      { label: 'Dealer and order software', to: '/industries/manufacturing', primary: false },
    ],
  },
  quickAnswer: {
    heading: 'What does manufacturing automation mean for a small or mid-size factory?',
    text: 'Manufacturing automation here means software for the shop floor: production entries, quality checks, maintenance tickets and plant reports in one place. It suits Indian factories that still run on registers, whiteboards and Excel. AGENTiX builds this software around your lines and shifts. It does not replace machine controls, and supervisors still make the production decisions.',
    more: 'For enquiries, quotations, dealers and service requests, see [software for manufacturers and their dealers](/industries/manufacturing).',
  },
  capabilities: {
    heading: 'Which shop floor tasks can move to software?',
    items: [
      { name: 'Production entry', desc: 'Supervisors enter output, rejection and stoppage reasons on a phone or tablet at the end of a job or shift. The plant report is ready without a separate Excel sheet.',
        points: ['Output by line and shift', 'Rejection count', 'Stoppage reasons', 'Phone and tablet screens'] },
      { name: 'Production planning', desc: 'Planners see orders, material and machine availability together and prepare the plan. The software points out clashes, and the planner decides the order of jobs.',
        points: ['Order-wise plan', 'Material shortage list', 'Machine clash warning', 'Planner controls priority'] },
      { name: 'Quality checks', desc: 'Inspectors follow a digital checklist with limits for each measurement and attach photos. Items outside the limit are marked and sent to the quality head.',
        points: ['Checklist by product', 'Limits for each reading', 'Photo record', 'Rejection reasons'] },
      { name: 'Maintenance', desc: 'Operators raise a machine complaint from a phone, and the maintenance team gets a ticket. Planned servicing is reminded by date or running hours.',
        points: ['Breakdown tickets', 'Service calendar', 'Spare parts used', 'Machine history'] },
      { name: 'Material tracking', desc: 'The store issues material against a job, and stock reduces. The buyer sees which items will fall short for the planned jobs.',
        points: ['Issue against job', 'Bill of materials', 'Shortage list', 'Scrap entry'] },
      { name: 'Plant reports', desc: 'The owner gets a daily summary of output, rejection, stoppages and pending maintenance. OEE can be calculated when run time, speed and quality are recorded.',
        points: ['Daily WhatsApp summary', 'Line and shift comparison', 'Top stoppage reasons', 'OEE from your entries'] },
    ],
  },
  signature: {
    type: 'monitor',
    heading: 'What would a plant dashboard show?',
    body: 'An example of how line status, OEE and maintenance flags can appear on one screen.',
    note: 'Sample data for illustration only. These are not figures from a real factory.',
    label: 'Plant dashboard (sample)',
    status: 'Sample data',
    lines: [
      { name: 'Line A, assembly', oee: 72, status: 'Running' },
      { name: 'Line B, packaging', oee: 64, status: 'Maintenance due', detail: 'Planned service is due this week' },
      { name: 'Line C, finishing', oee: 70, status: 'Running' },
      { name: 'CNC machine 7', oee: 45, status: 'Alert', detail: 'Operator raised a vibration complaint' },
    ],
    footer: 'Sample view. Yours would show your own lines, shifts and entries.',
  },
  process: {
    line: true,
    heading: 'How does a factory move from registers to software?',
    steps: [
      { title: 'Plant visit or call', text: 'We go through your registers, reports and shift routine.' },
      { title: 'First module', text: 'You choose one area, such as production entry or maintenance.' },
      { title: 'Screens', text: 'Supervisors try the screens and tell us what is slow.' },
      { title: 'One line', text: 'One line uses the software next to the old register.' },
      { title: 'All lines', text: 'Other lines join after the entries are reliable.' },
      { title: 'Sensors, if needed', text: 'Machine data is considered later, where it answers a real question.' },
    ],
  },
  integrations: {
    heading: 'What can shop floor software connect to?',
    body: 'These are examples. Machine and ERP connections depend on the model, controller and access, so we check them before giving a quote.',
    tools: ['Tally', 'ERP via API or export', 'Barcode scanners', 'Weighing scales', 'Machine data gateways', 'WhatsApp Business API', 'Email', 'Excel / Google Sheets'],
  },
  compare: {
    heading: 'Shop floor software or registers?',
    cols: ['Task', 'With software', 'Registers and Excel'],
    rows: [
      { cap: 'Production report', ai: 'Built from shift entries', traditional: 'Typed the next day' },
      { cap: 'Machine complaint', ai: 'Ticket with time and owner', traditional: 'Told verbally' },
      { cap: 'Quality record', ai: 'Searchable, with photos', traditional: 'Paper file' },
      { cap: 'Material shortage', ai: 'Seen against the plan', traditional: 'Found when the job starts' },
      { cap: 'Stoppage reasons', ai: 'Counted by type', traditional: 'Hard to add up' },
    ],
  },
  scope: {
    heading: 'What shop floor software needs, and where it stops',
    items: [
      { title: 'What it needs from you', points: ['Supervisors who will enter data every shift', 'Product, machine and material lists', 'Agreed reasons for rejection and stoppage', 'Internet or local network on the floor'] },
      { title: 'What stays with a person', points: ['Production priority', 'Final quality decisions', 'Maintenance and safety work', 'Machine settings'] },
      { title: 'Limits to know', points: ['Failure prediction needs sensors and a history of failures', 'Camera inspection needs testing on your own parts', 'This is not a safety system or a machine controller'] },
    ],
  },
  faq: {
    heading: 'Manufacturing automation: common questions',
    items: [
      { q: 'Do we need new machines or sensors for manufacturing automation?', a: 'No. A factory can begin with phone or tablet entries by supervisors. Sensors are useful later, when you want automatic run-time or vibration data from particular machines.' },
      { q: 'Can AI predict machine breakdowns?', a: 'It can help in some cases, but it needs sensor readings and a record of past failures for that machine. Without that data, a planned service calendar and quick breakdown tickets are more useful.' },
      { q: 'Can cameras check product quality?', a: 'Camera inspection can work for visible, repeatable defects under steady lighting. AGENTiX would test it on your own good and bad parts first, and an inspector should confirm rejections.' },
      { q: 'What is OEE and can the software calculate it?', a: 'OEE, or overall equipment effectiveness, is availability multiplied by performance multiplied by quality. The software can calculate it if your team records run time, ideal speed and good output.' },
      { q: 'Will shop floor software work with our ERP or Tally?', a: 'Usually, if the ERP has an API or can import and export files. AGENTiX checks this in the requirement discussion and agrees which system holds the final record.' },
      { q: 'What if the operators are not comfortable with software?', a: 'AGENTiX keeps the entry screens short, with large buttons, and can show them in Hindi or English. One line tries the screens first, so problems are fixed before other lines start.' },
    ],
  },
  cta: {
    heading: 'Start with one line or one register',
    body: 'Send us a photo of the register you want to replace. We will show how it can work on a phone.',
    ctas: [
      { label: 'Book a free demo', to: '/book-a-demo', primary: true },
      { label: 'Contact AGENTiX', to: '/contact', primary: false },
    ],
  },
}
