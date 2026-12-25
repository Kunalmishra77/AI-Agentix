import { LeadCard, PipelineScene, CalendarScene, InvoiceScene, DashboardScene, InstagramScene, CampaignScene, DocumentScene } from '../scenes'
import { Truck, Factory, Wrench, Boxes, Banknote, UserRound, FlaskConical, Pill, Workflow, PlugZap } from 'lucide-react'
import { Chat, Call, Table, chip, two } from './sceneKit'

/* Pictures for the solution pages. hero = FlowScene props; items[i] belongs to capabilities.items[i] in the data file.
   Everything here is sample data. */
const S = '7.4em'

const sales = {
  hero: {
    label: 'A WhatsApp enquiry about a modular kitchen is saved as a lead, then the AI voice agent confirms the showroom visit',
    phoneCount: 2,
    items: [
      <Chat who="Pooja Bansal" lines={[['c', 'Modular kitchen ka rate kya hai?', '9:48 pm'], ['a', 'Namaste Pooja ji! Kitchen ka size kitna hai, aur kab tak chahiye?', '9:48 pm'], ['c', '10 x 8 feet, next month', '9:50 pm'], ['a', 'Noted. Kal 4 baje showroom aana theek rahega?', '9:50 pm']]} />,
      <LeadCard active name="Pooja Bansal" need="Modular kitchen" fields={[{ label: 'Size', value: '10 x 8 feet' }, { label: 'Owner', value: 'Sameer, West zone' }]} next="Showroom visit, 4 pm" />,
      <Call sub="Calling Pooja Bansal" time="0:31" lines={[['ai', 'Namaste Pooja ji, aaj 4 baje showroom visit confirm hai?'], ['Pooja', 'Haan, aa rahi hoon.'], ['ai', 'Sameer aapse milenge.']]} result="Visit confirmed, 4 pm" />,
    ],
  },
  items: [
    <Table title="All enquiries" sub="Today, every source in one list" icon="list" on={0} cols={[['Name', '1.4fr'], ['Needs', '1.2fr', 'wide'], ['Source', '7em'], ['Owner', '5em', 'right']]}
      rows={[[two('Pooja Bansal', '9:48 pm'), 'Modular kitchen', 'WhatsApp', 'Sameer'], [two('Arjun Rao', '7:20 pm'), 'Wardrobe', 'Meta ad', 'Neha'], [two('Kavya Menon', '5:02 pm'), 'Full interiors', 'Website form', 'Sameer'], [two('Imran Khan', '1:15 pm'), 'TV unit', 'Excel import', 'Neha'], [two('Ritu Saini', '11:40 am'), 'Modular kitchen', 'Google', 'Sameer']]} />,
    <Chat who="Arjun Rao" lines={[['c', 'Wardrobe banwana hai', '7:20'], ['a', 'Sure. How wide is the wall, and what budget do you have in mind?', '7:20'], ['c', '7 feet, around 60k', '7:21'], ['a', 'Thanks. Is this for this month or later?', '7:21'], ['c', 'This month', '7:22']]} status="Tagged hot by your rules" />,
    <Table title="Follow-ups due today" sub="Sameer" icon="calendar" on={1} cols={[['Lead', '1.5fr'], ['Last contact', '1fr', 'wide'], ['Next step', S, 'right']]}
      rows={[[two('Kavya Menon', 'Full interiors'), 'Tuesday', chip('info', 'Send quote')], [two('Ritu Saini', 'Modular kitchen'), 'Yesterday', chip('hot', 'Call at 3 pm')], [two('Dev Saxena', 'Study table'), 'Monday', chip('muted', 'Message')], [two('Anika Das', 'Wardrobe'), '2 January', chip('warn', 'Overdue')]]} />,
    <CalendarScene title="Showroom visits" slots={[{ time: '2:00', by: 'Imran K.' }, { time: '3:00' }, { time: '4:00', by: 'Pooja B.', booked: true }, { time: '5:00' }, { time: '6:00', by: 'Ritu S.' }, { time: '7:00' }]} note="Lead details go to Sameer before the visit" />,
    <PipelineScene title="Kitchen and interiors" columns={[{ title: 'New', count: 12, cards: [{ name: 'Arjun Rao', need: 'Wardrobe', source: 'instagram' }, { name: 'Dev Saxena', need: 'Study table', source: 'website' }] }, { title: 'Quoted', count: 7, cards: [{ name: 'Kavya Menon', need: 'Full interiors', source: 'website' }] }, { title: 'Won', count: 4, cards: [{ name: 'Ritu Saini', need: 'Modular kitchen', source: 'call', moved: true }] }]} />,
  ],
}

const marketing = {
  hero: {
    label: 'An approved WhatsApp campaign goes to opted-in customers and the replies become leads on the pipeline',
    widths: [1.05, 1.1], phoneCount: 1,
    items: [
      <CampaignScene title="Winter offer" message="Namaste Neha ji, winter skin care set is ready to order. Shall we send the details?" button="Send details" sent={420} delivered={405} read={318} replied={46} />,
      <PipelineScene title="Replies from the campaign" columns={[{ title: 'Replied', count: 46, cards: [{ name: 'Neha Verma', need: 'Gift set', source: 'whatsapp' }, { name: 'Isha Gill', need: 'Dry skin kit', source: 'whatsapp' }] }, { title: 'Talking', count: 18, cards: [{ name: 'Simran Kaur', need: 'Two sets', source: 'whatsapp' }] }, { title: 'Ordered', count: 9, cards: [{ name: 'Meera Nair', need: 'Winter set', source: 'whatsapp', moved: true }] }]} />,
    ],
  },
  items: [
    <DocumentScene title="Draft from your brief" sub="Instagram caption" issuer="Campaign brief" issuerField={null} kind="Written by your team" status="Waiting for approval" note="Nothing goes out before a person approves"
      lines={[{ label: 'Goal', value: 'Diwali orders', field: 'Opening line', read: 'Gifting, sorted' }, { label: 'Offer', value: 'Free gift wrap', field: 'Offer', read: 'Free gift wrap' }, { label: 'Tone', value: 'Warm, simple', field: 'Tone', read: 'Warm, simple' }, { label: 'Do not say', value: 'Cheapest', field: 'Checked for', read: 'Cheapest' }]} />,
    <Table title="Content calendar" sub="This week" icon="calendar" on={1} cols={[['Day', '4em'], ['Post', '1.6fr'], ['Where', '1fr', 'wide'], ['Status', S, 'right']]}
      rows={[['Mon', 'Gift guide Reel', 'Instagram', chip('ok', 'Published')], ['Wed', 'How we pack', 'Instagram, Facebook', chip('hot', 'To approve')], ['Fri', 'Customer questions', 'YouTube', chip('info', 'Scheduled')], ['Sat', 'Weekend timings', 'Google profile', chip('info', 'Scheduled')], ['Sun', 'Festival greeting', 'All accounts', chip('muted', 'Draft')]]} />,
    <CampaignScene title="Refill reminder" message="Namaste Isha ji, your face wash may be running low. Would you like a refill?" button="Order refill" sent={260} delivered={251} read={204} replied={38} />,
    <Table title="Asked, did not buy" sub="Follow-up sequence" icon="lead" on={0} cols={[['Person', '1.5fr'], ['Interest', '1.1fr', 'wide'], ['Sequence', '8.6em', 'right']]}
      rows={[[two('Simran Kaur', 'WhatsApp'), 'Gift set', chip('hot', 'Replied, stopped')], [two('Kabir Ali', 'Email'), 'Beard kit', chip('info', 'Message 2 of 3')], [two('Meera Nair', 'WhatsApp'), 'Winter set', chip('ok', 'Bought, stopped')], [two('Dev Saxena', 'WhatsApp'), 'Sunscreen', chip('muted', 'Opted out')]]} />,
    <DashboardScene title="Enquiries by source" sub="Last 30 days" figures={[{ value: '96', label: 'Enquiries' }, { value: '21', label: 'Sales recorded' }, { value: '5', label: 'Sources' }, { value: '2', label: 'Campaigns' }]} chart={{ title: 'Where they came from', data: [['Email', 6], ['Google', 14], ['Meta ads', 19], ['Insta', 25], ['WhatsApp', 32]] }} />,
  ],
}

const hrms = {
  hero: {
    label: 'Applications are sorted against the job criteria with reasons, and a chosen candidate picks an interview slot',
    widths: [1.25, 1], phoneCount: 1,
    items: [
      <Table title="Accounts executive" sub="Applications against your criteria" icon="lead" on={0} cols={[['Candidate', '1.4fr'], ['Reason shown', '1.7fr', 'wide'], ['HR', S, 'right']]}
        rows={[[two('Ritika Malhotra', '4 years', true), 'Tally and GST experience match', chip('hot', 'Interview')], [two('Aman Gupta', '2 years', true), 'Tally yes, GST not mentioned', chip('warn', 'To review')], [two('Farah Siddiqui', '6 years', true), 'All must-haves match', chip('info', 'Shortlisted')], [two('Nikhil Rana', 'Fresher', true), 'Below the experience you asked for', chip('warn', 'To review')]]} note="HR decides who to call" />,
      <CalendarScene title="Interviews" slots={[{ time: '10:00', by: 'Farah S.' }, { time: '11:00' }, { time: '12:00', by: 'Ritika M.', booked: true }, { time: '2:00' }, { time: '3:00', by: 'Tara J.' }, { time: '4:00' }]} chip="Picked by candidate" note="Reminders go to both sides" />,
    ],
  },
  items: [
    <DocumentScene title="Resume read" sub="Accounts executive" issuer="Ritika Malhotra" issuerField="Candidate" kind="Resume" note="HR reviews every match and every rejection" status="Reasons shown"
      lines={[{ label: 'Experience', value: '4 years', field: 'Experience' }, { label: 'Tools', value: 'Tally, Excel', field: 'Tally' , read: 'Yes' }, { label: 'GST returns', value: 'Prepared data', field: 'GST work', read: 'Yes' }, { label: 'Notice period', value: 'Not given', field: 'Missing', read: 'Notice period' }]} />,
    <Chat who="Ritika Malhotra" lines={[['a', 'Hello Ritika, you are shortlisted for Accounts executive. Please pick a slot: Sat 11, 12 or 2.', '4:10'], ['c', '12 is good', '4:26'], ['a', 'Confirmed for Saturday, 12 noon. The address is sent to you and the interviewer.', '4:26']]} status="Interview scheduling" />,
    <Table title="Joining checklist" sub="Farah Siddiqui, joins 18 January" icon="document" on={2} cols={[['Item', '1.6fr'], ['Owner', '1fr', 'wide'], ['Status', S, 'right']]}
      rows={[['PAN and Aadhaar', 'Farah', chip('ok', 'Received')], ['Bank details', 'Farah', chip('ok', 'Received')], ['Last payslip', 'Farah', chip('hot', 'Reminder sent')], ['Laptop and email', 'IT', chip('info', 'In progress')], ['Leave policy', 'Farah', chip('muted', 'To accept')]]} />,
    <Table title="Leave requests" sub="January" icon="calendar" on={0} cols={[['Employee', '1.5fr'], ['Dates', '1fr'], ['Balance', '5em', 'wide'], ['Status', S, 'right']]}
      rows={[[two('Aditya Bose', 'Casual'), '14, 15 Jan', '6 days', chip('hot', 'To approve')], [two('Tara Joshi', 'Sick'), '7 Jan', '9 days', chip('ok', 'Approved')], [two('Manav Sethi', 'Casual'), '22 Jan', '3 days', chip('ok', 'Approved')], [two('Sana Mirza', 'Earned'), '25 to 29 Jan', '14 days', chip('warn', 'With manager')]]} />,
    <Table title="Salary sheet" sub="January, before approval" icon="invoice" on={3} cols={[['Employee', '1.5fr'], ['Days', '4em', 'right'], ['Leave', '4em', 'right', 'wide'], ['Sheet', S, 'right']]}
      rows={[['Aditya Bose', '24', '2', chip('ok', 'Ready')], ['Tara Joshi', '25', '1', chip('ok', 'Ready')], ['Manav Sethi', '25', '1', chip('ok', 'Ready')], ['Sana Mirza', '21', '5', chip('hot', 'Accountant to check')]]} note="No payment before your accountant approves" />,
    <Chat who="Aditya Bose" lines={[['c', 'Meri casual leave kitni bachi hai?', '11:05'], ['a', 'Aapke paas 6 casual leave hain. 26 January holiday hai.', '11:05'], ['c', 'I want to talk about my appraisal', '11:07'], ['a', 'That needs a person. I am passing this to HR.', '11:07']]} handover={{ to: 'Nisha Arora', note: 'HR, personal matter' }} />,
  ],
}

const approvals = (
  <Table title="Approvals" sub="Purchase requests" icon="list" on={1} cols={[['Request', '1.6fr'], ['Approver', '1fr', 'wide'], ['Status', S, 'right']]}
    rows={[[two('Printer toner, 4', '₹9,200'), 'Vikram', chip('ok', 'Approved')], [two('Copper wire, 40 kg', '₹40,120'), 'Anita', chip('hot', 'Waiting for you')], [two('Site transport', '₹6,500'), 'Vikram', chip('ok', 'Approved')], [two('Safety shoes, 25', '₹31,250'), 'Anita', chip('warn', 'Since Tuesday')]]} note="Above ₹25,000 goes to Anita" />
)
const operations = {
  hero: {
    label: 'A purchase bill is read into fields and goes to the right approver by amount',
    widths: [1.2, 1], phoneCount: 1,
    items: [<DocumentScene />, approvals],
  },
  items: [
    <Table title="New site handover" sub="5 steps, one owner each" icon={Workflow} on={2} cols={[['Step', '1.6fr'], ['Owner', '1fr'], ['Due', '5em', 'wide'], ['Status', '6.4em', 'right']]}
      rows={[['Site survey', 'Karan', '4 Jan', chip('ok', 'Done')], ['Material list', 'Meera', '6 Jan', chip('ok', 'Done')], ['Purchase order', 'Anita', '9 Jan', chip('hot', 'Now')], ['Installation', 'Karan', '14 Jan', chip('muted', 'Next')], ['Client sign-off', 'Vikram', '18 Jan', chip('muted', 'Later')]]} />,
    approvals,
    <DocumentScene title="Delivery note" sub="Photo from the site" issuer="Gupta Transport" issuerField="Carrier" kind="Delivery note" status="1 field to check" note="Doubtful entries are marked for a person"
      lines={[{ label: 'LR no.', value: 'GT 5518', field: 'LR no.' }, { label: 'Date', value: '9 January', field: 'Date' }, { label: 'Packages', value: '12', field: 'Packages' }, { label: 'Received by', value: 'Blurred', field: 'Received by', read: 'Please check' }]} />,
    <Table title="Needs attention" sub="Saturday, 11:30 am" icon="list" on={0} cols={[['What happened', '1.8fr'], ['Sent to', '1fr', 'right']]}
      rows={[[two('PO 214 is 2 days late', 'Installation starts Thursday'), 'Anita'], [two('Bill is above the PO amount', 'Difference ₹1,850'), 'Accounts'], [two('Delivery note missing', 'Site 7, Rohini'), 'Karan'], [two('Rate outside the limit', 'Steel rod, 12 mm'), 'Vikram']]} />,
    <DashboardScene title="Daily summary" sub="Saturday, 9 January" figures={[{ value: '34', label: 'Tasks done' }, { value: '12', label: 'Pending' }, { value: '3', label: 'Late' }, { value: '5', label: 'To approve' }]} chart={{ title: 'Tasks done, last 6 days', data: [['Mon', 26], ['Tue', 31], ['Wed', 22], ['Thu', 29], ['Fri', 33], ['Sat', 34]] }} />,
    <Table title="Data sync" sub="Today" icon={PlugZap} on={2} cols={[['System', '1.4fr'], ['How', '1fr', 'wide'], ['Last run', S, 'right']]}
      rows={[[two('Accounting', 'Vouchers out'), 'Export file', chip('ok', '10:00 am')], [two('CRM', 'New orders in'), 'API', chip('ok', '11:15 am')], [two('Stock sheet', 'Item levels in'), 'Import file', chip('hot', 'Failed, alert sent')], [two('Email', 'Bills in'), 'Inbox', chip('ok', '11:20 am')]]} />,
  ],
}

const stock = (
  <Table title="Stock by location" sub="Updated 6:10 pm" icon={Boxes} on={1} cols={[['Item', '1.7fr'], ['Delhi', '4em', 'right'], ['Jaipur', '4em', 'right', 'wide'], ['Status', '6.8em', 'right']]}
    rows={[['LED panel 15 W', '320', '180', chip('ok', 'Enough')], ['MCB 32 A', '64', '22', chip('hot', 'Reorder')], ['Wire 1.5 sq mm', '210', '95', chip('ok', 'Enough')], ['Switch plate', '48', '60', chip('warn', 'Close')]]} />
)
const supply = {
  hero: {
    label: 'A dealer order on WhatsApp is checked against stock, and a draft purchase order goes to the buyer',
    phoneCount: 2,
    items: [
      <Chat who="Sharma Traders" lines={[['c', 'MCB 32 A 50 pcs aur LED panel 40 pcs bhej do', '6:04 pm'], ['a', 'Noted: MCB 32 A, 50. LED panel 15 W, 40. Usual address?', '6:04 pm'], ['c', 'Haan', '6:05 pm'], ['a', 'Order 1187 saved. You will get a message at dispatch.', '6:05 pm']]} status="Dealer order" />,
      stock,
      <Table active title="Draft purchase order" sub="MCB 32 A, for the buyer" icon="document" cols={[['Detail', '1fr'], ['Value', '1.2fr', 'right']]}
        rows={[['Quantity', two('200 pieces')], ['Vendor', two('Electro Supply Co')], ['Lead time', two('10 days')], ['Status', chip('hot', 'Buyer to approve')]]} />,
    ],
  },
  items: [
    stock,
    <Table title="Close to reorder level" sub="For the buyer" icon="list" on={0} cols={[['Item', '1.6fr'], ['Stock', '4em', 'right'], ['Level', '4em', 'right'], ['Lead time', '6em', 'right', 'wide']]}
      rows={[[two('MCB 32 A', 'Draft order ready'), '86', '120', '10 days'], [two('Switch plate', 'Alert on Monday'), '108', '100', '7 days'], [two('Cable tie 200 mm', 'Alert on Tuesday'), '540', '500', '4 days'], [two('Junction box', 'Enough for now'), '310', '150', '6 days']]} />,
    <DashboardScene title="LED panel 15 W" sub="Expected demand, units a week" icon="chart" figures={[{ value: '140', label: 'Expected next week' }, { value: '128', label: 'Sold this week' }, { value: '122', label: 'Forecast for this week' }, { value: '500', label: 'In stock' }]} chart={{ title: 'Units sold, with next week expected', data: [['W1', 96], ['W2', 104], ['W3', 118], ['W4', 111], ['W5', 128], ['Next', 140]] }} note="Adjust for a festival or a scheme" />,
    <Chat who="Electro Supply Co" lines={[['a', 'Purchase order 214: MCB 32 A, 200 pieces. Delivery due 19 January. Please confirm.', '10:02'], ['c', 'Confirmed', '10:40'], ['a', 'Reminder: PO 214 is due tomorrow. Is it on time?', '10:00'], ['c', '2 din late hoga', '10:15'], ['a', 'Noted. The buyer has been told.', '10:15']]} status="Vendor follow-up" day="18 January" />,
    <Table title="Dispatch" sub="Today" icon={Truck} on={1} cols={[['Order', '4em'], ['Dealer', '1.5fr'], ['Customer told', '1fr', 'wide'], ['Status', S, 'right']]}
      rows={[['1184', 'Verma Electric', '9:30 am', chip('ok', 'Delivered')], ['1185', 'Sharma Traders', '2:15 pm', chip('hot', 'Delayed')], ['1186', 'Singh Lights', '4:40 pm', chip('info', 'Dispatched')], ['1187', 'Sharma Traders', '6:05 pm', chip('muted', 'Packing')]]} />,
    <Table title="Slow-moving stock" sub="No sale in 60 days" icon="chart" on={0} cols={[['Item', '1.7fr'], ['Units', '4em', 'right'], ['Location', '1fr', 'wide'], ['Last sale', '6em', 'right']]}
      rows={[['Halogen lamp', '140', 'Delhi', '2 Oct'], ['Old switch series', '88', 'Jaipur', '19 Oct'], ['Tube fitting 4 ft', '52', 'Delhi', '24 Oct'], ['Bell push', '37', 'Jaipur', '1 Nov']]} />,
  ],
}

const finance = {
  hero: {
    label: 'A photo of a purchase bill is read into fields, a GST invoice goes to the customer and a payment reminder follows on WhatsApp',
    widths: [1.35, 1], phoneCount: 1,
    items: [<DocumentScene active />, <InvoiceScene />],
  },
  items: [
    <Table title="Bill against purchase order" sub="Shree Electricals, SE/2041" icon="invoice" on={1} cols={[['Line', '1.5fr'], ['PO', '5em', 'right'], ['Bill', '5em', 'right'], ['Check', '6.4em', 'right', 'wide']]}
      rows={[[two('Copper wire, 40 kg'), '34,000', '34,000', chip('ok', 'Match')], [two('Freight'), '0', '1,850', chip('hot', 'Mismatch')], [two('GST 18%'), '6,120', '6,453', chip('warn', 'Differs')], [two('Total'), '40,120', '42,303', chip('warn', 'Differs')]]} note="Your accountant confirms the entry" />,
    <Chat who="Karan, Sales" lines={[['c', 'Photo: petrol bill', '7:12'], ['a', 'I read ₹1,240, 9 January. What was the trip for?', '7:12'], ['c', 'Client visit, Manesar', '7:14'], ['a', 'Claim sent to Vikram for approval under Travel.', '7:14']]} status="Expense claims" />,
    <InvoiceScene number="INV-0138" customer="Verma Electric" items={[{ name: 'LED panel 15 W', qty: 40, rate: 420 }]} status="overdue" due="Was due 2 January" reminder="Second reminder sent" reminderTime="10:00 am" />,
    <Table title="Bank matching" sub="Statement, 9 January" icon={Banknote} on={2} cols={[['Bank line', '1.6fr'], ['Amount', '5.4em', 'right'], ['Suggested match', '1.1fr', 'right', 'wide']]}
      rows={[[two('NEFT Mehta Dental'), '7,198', chip('ok', 'INV-0142')], [two('UPI 4471'), '1,240', chip('ok', 'Claim, Karan')], [two('IMPS R Traders'), '18,500', chip('hot', 'No match yet')], [two('NEFT Singh Lights'), '24,780', chip('ok', 'INV-0140')]]} note="A person confirms every match" />,
    <Table title="GST data check" sub="December, before filing" icon="document" on={0} cols={[['Gap found', '1.8fr'], ['Entries', '4.4em', 'right'], ['Next', '1fr', 'right', 'wide']]}
      rows={[[two('GSTIN missing', 'Purchase register'), '3', 'Ask vendor'], [two('Rate difference', 'Sales register'), '2', 'Accountant'], [two('Invoice number repeated', 'Purchase register'), '1', 'Accountant'], [two('All other entries', 'Ready to export'), '214', 'Export']]} note="Your accountant reviews and files" />,
    <DashboardScene title="Money position" sub="Confirmed entries only" figures={[{ value: '₹8.4L', label: 'To receive' }, { value: '₹5.1L', label: 'To pay' }, { value: '₹1.9L', label: 'Overdue' }, { value: '6', label: 'To confirm' }]} chart={{ title: 'Expenses by month, ₹ thousand', data: [['Aug', 210], ['Sep', 236], ['Oct', 262], ['Nov', 228], ['Dec', 244], ['Jan', 96]] }} />,
  ],
}

const voice = {
  hero: {
    label: 'A call is answered by the AI voice agent, routed to the right team by rule, and a person takes over the WhatsApp chat',
    phoneCount: 2,
    items: [
      <Call sub="Incoming, 8:20 pm" time="0:42" lines={[['ai', 'Namaste, front desk. Main kaise madad karun?'], ['Caller', 'Kal ka appointment badalna hai.'], ['ai', 'Zaroor. Aapka naam bata dijiye.']]} result="Change request noted" />,
      <Table active title="Who gets it" sub="Your routing rules" icon="list" on={0} cols={[['Purpose', '1.4fr'], ['Goes to', '1fr', 'right']]}
        rows={[['Booking or change', two('Front desk')], ['Price or demo', two('Sales')], ['Order problem', two('Support')], ['Complaint', two('Manager')]]} />,
      <Chat who="Neha Verma" lines={[['c', 'I called about my appointment', '8:24'], ['a', 'Yes Neha ji, your change request is saved. The front desk will fix the new time with you.', '8:24']]} handover={{ to: 'Priya Nair', note: 'Front desk, call summary attached' }} />,
    ],
  },
  items: [
    <Table title="Calls while the desk was closed" sub="For 9:00 am" icon="call" on={0} cols={[['Caller', '1.4fr'], ['Wanted', '1.6fr'], ['Time', '5em', 'right', 'wide']]}
      rows={[[two('Neha Verma', 'Call back'), 'Change appointment', '8:20 pm'], [two('Imran Khan', 'Answered'), 'Sunday timings', '9:05 pm'], [two('Unknown number', 'Answered'), 'Address', '9:40 pm'], [two('Ritu Saini', 'Call back'), 'New appointment', '7:15 am']]} />,
    <LeadCard name="Arjun Rao" heat="warm" need="Annual service plan" source="call" fields={[{ label: 'Budget', value: 'Not fixed' }, { label: 'Timing', value: 'This month' }, { label: 'Owner', value: 'Sameer, Sales' }]} next="Call back, 11 am" note="Call summary attached" />,
    <Chat who="Kavya Menon" lines={[['c', 'My order has not come', '1:02'], ['a', 'Sorry about that. Please share the order number.', '1:02'], ['c', '5521', '1:03'], ['a', 'Thank you. I am sending this to support with your number and order details.', '1:03']]} handover={{ to: 'Rahul Dutta', note: 'Support, order 5521' }} />,
    <DashboardScene title="Conversations" sub="Saturday, 9 January" figures={[{ value: '58', label: 'Conversations' }, { value: '23', label: 'By call' }, { value: '9', label: 'Asked for a person' }, { value: '4', label: 'No answer yet' }]} chart={{ title: 'Conversations, last 6 days', data: [['Mon', 44], ['Tue', 51], ['Wed', 39], ['Thu', 47], ['Fri', 55], ['Sat', 58]] }} />,
  ],
}

const shift = (
  <Table title="Shift entry" sub="Line A, morning shift" icon={Factory} on={1} cols={[['Job', '1.5fr'], ['Good', '4em', 'right'], ['Rejected', '5em', 'right'], ['Stoppage', '1fr', 'right', 'wide']]}
    rows={[[two('Bracket 40 mm', 'Job 118'), '620', '14', 'None'], [two('Hinge plate', 'Job 119'), '480', '31', '25 min, tool'], [two('Clamp ring', 'Job 120'), '350', '8', '10 min, power'], [two('Bracket 60 mm', 'Job 121'), '410', '9', 'None']]} note="Entered by the supervisor on a phone" />
)
const manufacturing = {
  hero: {
    label: 'A supervisor enters output, rejection and stoppage on a phone, and the plant report builds itself from the entries',
    widths: [1.1, 1], phoneCount: 1,
    items: [shift, <DashboardScene title="Plant today" sub="Saturday, 9 January" figures={[{ value: '1,860', label: 'Good pieces' }, { value: '62', label: 'Rejected' }, { value: '35 min', label: 'Stoppage' }, { value: '2', label: 'Machine tickets' }]} chart={null} note="Built from today's shift entries" />],
  },
  items: [
    shift,
    <Table title="Production plan" sub="Monday, 11 January" icon="calendar" on={2} cols={[['Job', '1.5fr'], ['Machine', '1fr', 'wide'], ['Check', '9em', 'right']]}
      rows={[[two('Job 122', 'Bracket 40 mm'), 'Press 2', chip('ok', 'Material ready')], [two('Job 123', 'Clamp ring'), 'CNC 7', chip('ok', 'Material ready')], [two('Job 124', 'Hinge plate'), 'CNC 7', chip('hot', 'Machine clash')], [two('Job 125', 'Cover plate'), 'Press 1', chip('warn', 'Sheet short')]]} note="The planner decides the order" />,
    <Table title="Quality check" sub="Hinge plate, job 119" icon="list" on={2} cols={[['Reading', '1.4fr'], ['Limit', '1.2fr', 'wide'], ['Found', '4.4em', 'right'], ['Result', '5.6em', 'right']]}
      rows={[['Length, mm', '79.8 to 80.2', '80.1', chip('ok', 'OK')], ['Hole, mm', '5.9 to 6.1', '6.0', chip('ok', 'OK')], ['Thickness, mm', '2.9 to 3.1', '3.3', chip('hot', 'Outside')], ['Surface', 'No scratch', 'Photo', chip('ok', 'OK')]]} note="Sent to the quality head" />,
    <Table title="Machine tickets" sub="Maintenance team" icon={Wrench} on={0} cols={[['Machine', '1.6fr'], ['Raised', '5.4em', 'wide'], ['Status', '7.8em', 'right']]}
      rows={[[two('CNC Machine 7', 'Vibration'), '9:20 am', chip('hot', 'Technician sent')], [two('Press 2', 'Oil leak'), 'Friday', chip('ok', 'Closed')], [two('Compressor', 'Service by hours'), 'Planned', chip('info', 'Due Monday')], [two('Packing line', 'Belt change'), 'Planned', chip('info', 'Due 14 Jan')]]} />,
    <Table title="Material for planned jobs" sub="Store" icon={Boxes} on={1} cols={[['Material', '1.6fr'], ['Needed', '4.6em', 'right'], ['In store', '4.8em', 'right'], ['Short', '4em', 'right', 'wide']]}
      rows={[['MS sheet 3 mm, kg', '900', '1,240', '0'], ['CR sheet 1 mm, kg', '600', '420', '180'], ['Rivet 6 mm, pcs', '4,000', '9,500', '0'], ['Zinc coat, litre', '30', '42', '0']]} />,
    <DashboardScene title="Daily plant summary" sub="Sent on WhatsApp, 8 pm" figures={[{ value: '1,860', label: 'Good pieces' }, { value: '62', label: 'Rejected' }, { value: '35 min', label: 'Stoppage' }, { value: '2', label: 'Tickets open' }]} chart={{ title: 'Good pieces, last 6 days', data: [['Mon', 1720], ['Tue', 1810], ['Wed', 1540], ['Thu', 1690], ['Fri', 1790], ['Sat', 1860]] }} />,
  ],
}

const queue = <Table title="OPD queue" sub="Front desk, 10:30 am" icon="list" on={1} cols={[['Token', '3.4em'], ['Patient', '1.5fr'], ['Status', S, 'right']]}
  rows={[['11', two('Simran Kaur', 'Booked'), chip('ok', 'Done')], ['12', two('Dev Saxena', 'Walk-in'), chip('hot', 'With doctor')], ['13', two('Anika Das', 'Booked'), chip('info', 'Vitals')], ['14', two('Kabir Ali', 'Booked'), chip('warn', 'Waiting')]]} />
const hospital = {
  hero: {
    label: 'One patient record moves from the OPD queue to the lab list and then to the bill',
    phoneCount: 2,
    items: [
      queue,
      <Table active title="Lab orders" sub="From the consultation room" icon={FlaskConical} on={0} cols={[['Test', '1.4fr'], ['Status', S, 'right']]}
        rows={[[two('CBC', 'Dev Saxena'), chip('hot', 'Sample taken')], [two('Lipid profile', 'Dev Saxena'), chip('hot', 'Sample taken')], [two('X-ray chest', 'Simran Kaur'), chip('ok', 'Report ready')], [two('TSH', 'Meera Nair'), chip('info', 'Ordered')]]} />,
      <InvoiceScene number="B-2207" customer="Dev Saxena" items={[{ name: 'Consultation', qty: 1, rate: 600 }, { name: 'CBC', qty: 1, rate: 350 }, { name: 'Lipid profile', qty: 1, rate: 700 }]} gst={0} status="due" due="Staff review before printing" reminder={null} />,
    ],
  },
  items: [
    queue,
    <Table title="Dev Saxena" sub="Doctor's view, token 12" icon={UserRound} on={-1} cols={[['Record', '1fr'], ['Detail', '1.5fr', 'right']]}
      rows={[['Vitals today', two('BP 128/82, pulse 76')], ['Last visit', two('12 November')], ['Reports', two('2 attached')], ['Tests ordered', two('CBC, lipid profile')], ['Prescription', chip('info', 'Doctor is writing')]]} />,
    <Table title="Lab list" sub="Sorted by order time" icon={FlaskConical} on={0} cols={[['Test', '1.4fr'], ['Ordered', '5em', 'wide'], ['Status', S, 'right']]}
      rows={[[two('CBC', 'Dev Saxena'), '10:42 am', chip('hot', 'Sample taken')], [two('Lipid profile', 'Dev Saxena'), '10:42 am', chip('hot', 'Sample taken')], [two('X-ray chest', 'Simran Kaur'), '10:20 am', chip('ok', 'Report ready')], [two('TSH', 'Meera Nair'), '10:50 am', chip('info', 'Ordered')]]} />,
    <Table title="Pharmacy stock" sub="By batch" icon={Pill} on={1} cols={[['Medicine', '1.5fr'], ['Stock', '4em', 'right'], ['Expiry', '5.4em', 'right', 'wide'], ['Note', '6.6em', 'right']]}
      rows={[[two('Paracetamol 500', 'P2281'), '840', 'Nov 2027', chip('ok', 'Enough')], [two('Cetirizine 10', 'C0914'), '60', 'Feb 2027', chip('hot', 'Near expiry')], [two('ORS sachet', 'R3305'), '35', 'Aug 2027', chip('warn', 'Low')], [two('Amoxicillin 500', 'A1120'), '210', 'Jun 2027', chip('ok', 'Enough')]]} />,
    <InvoiceScene number="B-2207" customer="Dev Saxena" items={[{ name: 'Consultation', qty: 1, rate: 600 }, { name: 'CBC', qty: 1, rate: 350 }, { name: 'Lipid profile', qty: 1, rate: 700 }]} gst={0} status="due" due="Staff review before printing" reminder={null} />,
    <Table title="Discharge, room 204" sub="Department clearance" icon="document" on={2} cols={[['Department', '1.5fr'], ['By', '1fr', 'wide'], ['Status', S, 'right']]}
      rows={[['Doctor', 'Dr Rao', chip('ok', 'Cleared')], ['Pharmacy', 'Counter 1', chip('ok', 'Cleared')], ['Billing', 'Counter 3', chip('hot', 'Pending')], ['Discharge summary', 'Dr Rao', chip('info', 'Draft to check')], ['Follow-up message', 'Consent given', chip('muted', 'After discharge')]]} />,
  ],
}

export const SOLUTION_SCENES = {
  'sales-automation': sales, 'marketing-automation': marketing, 'hrms-hiring': hrms, operations, 'supply-chain': supply,
  'finance-accounts': finance, 'ai-voice-chat': voice, manufacturing, 'hospital-management': hospital,
}
