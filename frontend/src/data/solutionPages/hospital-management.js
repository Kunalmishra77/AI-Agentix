// Hospital workflow page. Angle: what changes in each department.
// The commercial product page is /software/hospital-management.
// Honest scope only: no result figures, clients or prices.

export default {
  slug: 'hospital-management',
  meta: {
    title: 'Hospital Workflow Automation by Department | AGENTiX',
    description: 'Patient booking, billing, reminders and discharge steps in one hospital management system with WhatsApp updates. By AGENTiX, Dwarka, Delhi.',
  },
  hero: {
    heading: 'Hospital workflow automation, by department',
    body: 'Follow one patient from registration to discharge: front desk, doctor, lab, pharmacy and billing in one connected system.',
    ctas: [
      { label: 'Book a free demo', to: '/book-a-demo', primary: true },
      { label: 'Hospital software modules', to: '/software/hospital-management', primary: false },
    ],
  },
  quickAnswer: {
    heading: 'How does a connected hospital workflow work?',
    text: 'A connected hospital workflow passes one patient record from registration to the doctor, lab, pharmacy and billing, so no department types the same details again. It suits hospitals and clinics where paper slips move between counters. AGENTiX designs the workflow with each department and builds the software for it. Doctors keep all clinical decisions, and staff can correct any entry they are allowed to edit.',
    more: 'This page explains the workflow. For modules and scope, see [hospital and clinic management software](/software/hospital-management). For reminders and patient calls only, see [automation for healthcare providers](/industries/healthcare).',
  },
  capabilities: {
    heading: 'What changes in each hospital department?',
    items: [
      { name: 'Front desk', desc: 'Reception registers the patient once, finds old records by phone number and gives a token. Booked patients already appear on the day’s list.',
        points: ['One-time registration', 'Search by phone number', 'Token and queue list', 'Walk-in and booked patients'] },
      { name: 'Nurse & doctor', desc: 'The nurse enters vitals before the consultation. The doctor sees vitals, past visits and reports on one screen, then writes the prescription and test orders.',
        points: ['Vitals before consultation', 'Past visits on one screen', 'Prescription and test orders', 'Doctor decides the treatment'] },
      { name: 'Lab', desc: 'Test orders reach the lab without a paper slip. The lab uploads the report, and it is attached to the patient’s record for the doctor to review.',
        points: ['Order list for the lab', 'Sample status', 'Report on the patient record', 'Notice when the report is ready'] },
      { name: 'Pharmacy', desc: 'The pharmacy opens the prescription, issues medicines and stock reduces. Low stock and near-expiry items appear on a list.',
        points: ['Prescription at the counter', 'Stock by batch', 'Expiry list', 'Low stock list'] },
      { name: 'Billing', desc: 'Consultation, tests, medicines and room charges collect on one bill. Billing staff review the bill and keep the papers needed for an insurance claim together.',
        points: ['Charges from each department', 'Review before printing', 'Advance and refund entries', 'Insurance document checklist'] },
      { name: 'Discharge & follow-up', desc: 'The discharge checklist shows which departments are pending. After discharge, the patient can receive the doctor’s follow-up date and instructions on WhatsApp.',
        points: ['Department clearance list', 'Discharge summary draft for the doctor', 'Follow-up date reminder', 'Patient consent for messages'] },
    ],
  },
  signature: {
    type: 'dashboard',
    heading: 'What would the hospital administrator see?',
    body: 'An example of how today’s queue, reports, bills and discharges can appear on one screen.',
    note: 'Sample data for illustration only. These are not figures from a real hospital.',
    label: 'Hospital day view (sample)',
    status: 'Sample data',
    metrics: [
      { value: 42, label: 'OPD tokens', sub: 'Waiting and completed' },
      { value: 9, label: 'Lab reports pending', sub: 'Sorted by order time' },
      { value: 6, label: 'Bills to review', sub: 'Before printing' },
      { value: 3, label: 'Discharges in progress', sub: 'With pending department' },
    ],
    footer: 'Sample view. Yours would show your own departments and counts.',
  },
  process: {
    line: true,
    heading: 'What are the steps from arrival to follow-up?',
    steps: [
      { title: 'Registration', text: 'The patient is registered or found by phone number.' },
      { title: 'Queue and vitals', text: 'A token is given, and the nurse records vitals.' },
      { title: 'Consultation', text: 'The doctor sees the history and writes the prescription and tests.' },
      { title: 'Lab and pharmacy', text: 'Orders reach both departments without a paper slip.' },
      { title: 'Billing', text: 'Charges come together, and staff review the bill.' },
      { title: 'Follow-up', text: 'The patient gets the next visit date and instructions.' },
    ],
  },
  integrations: {
    heading: 'What can a hospital system connect to?',
    body: 'These are examples. Lab machines, existing hospital software and payment providers differ, so we check each connection before giving a quote.',
    tools: ['WhatsApp Business API', 'Payment gateway', 'Tally export', 'Existing HMIS via API', 'Lab report files', 'Barcode printers', 'Hospital website', 'AI voice agent'],
  },
  compare: {
    heading: 'Connected system or paper slips?',
    cols: ['Step', 'Connected system', 'Paper and separate software'],
    rows: [
      { cap: 'Repeat visit', ai: 'Old record found by phone number', traditional: 'New file or a search in storage' },
      { cap: 'Test order', ai: 'Appears on the lab list', traditional: 'Patient carries a slip' },
      { cap: 'Pharmacy', ai: 'Reads the typed prescription', traditional: 'Reads handwriting' },
      { cap: 'Final bill', ai: 'Charges collected as they happen', traditional: 'Collected from each counter' },
      { cap: 'Clinical decision', ai: 'Made by the doctor', traditional: 'Made by the doctor' },
    ],
  },
  scope: {
    heading: 'What a hospital workflow project needs, and where it stops',
    items: [
      { title: 'What it needs from you', points: ['One lead person from each department', 'Doctor, service and rate lists', 'Samples of your current slips and bills', 'A decision on old records to bring in'] },
      { title: 'What stays with a person', points: ['Diagnosis, treatment and prescriptions', 'Checking and signing reports', 'Insurance decisions and claims follow-up', 'Correcting patient records'] },
      { title: 'Limits to know', points: ['The software is not a medical device', 'Entries are needed at every counter', 'Accreditation and legal compliance stay with the hospital', 'A single-doctor clinic may need only booking and records'] },
    ],
    work: 'Related work: AGENTiX has built an OPD system for a multi-speciality hospital, covering registration, queue, vitals, consultation, billing and pharmacy, and it is a prototype. AGENTiX also built a hospital website with doctor search and lead tracking, which is live. See [the OPD system prototype](/case-studies/hospital-opd-system) and [the hospital website project](/case-studies/hospital-website-cms).',
    shot: { name: 'hospital-website-doctors', alt: 'Find a doctor page with speciality filters and doctor cards showing OPD timings', caption: 'Hospital website, live, shown with demo data' },
  },
  faq: {
    heading: 'Hospital workflow: common questions',
    items: [
      { q: 'Which hospital department should go digital first?', a: 'Most hospitals should begin with registration and OPD, because every other department uses that patient record. Billing or pharmacy can follow once the front desk entries are reliable.' },
      { q: 'Can departments go live one at a time?', a: 'Yes. AGENTiX can release the workflow in stages, such as OPD first and then lab, pharmacy and billing. Each department uses the new screen with support before the next one starts.' },
      { q: 'Can we keep our existing hospital software?', a: 'Sometimes. If the existing software has an API or can export data, AGENTiX can add booking, reminders or reports around it. If it cannot share data, replacing one module may be simpler.' },
      { q: 'Who can see patient records in the system?', a: 'Access is set by role. For example, the pharmacy can see prescriptions but not consultation notes. The hospital decides the roles, and data terms are agreed before the build.' },
      { q: 'What happens if the internet goes down?', a: 'A cloud system needs internet, so the hospital should keep a backup connection and a paper fallback for registration and billing. If offline working is essential, AGENTiX includes it in the scope and the quote.' },
      { q: 'Does the software make medical decisions?', a: 'No. The software stores information, passes orders and sends reminders. Doctors make all diagnosis, treatment and prescription decisions.' },
    ],
  },
  cta: {
    heading: 'Walk us through one patient visit',
    body: 'Tell us what happens at each counter today. We will mark the steps that can be connected first.',
    ctas: [
      { label: 'Book a free demo', to: '/book-a-demo', primary: true },
      { label: 'Contact AGENTiX', to: '/contact', primary: false },
    ],
  },
}
