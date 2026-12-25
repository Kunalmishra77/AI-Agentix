// Free Google Business Profile report page (DEV-CONTENT C11). The tool itself runs in the
// product app. What the tool reads, whether it needs profile access and what it stores are [OWNER TO CONFIRM]:
// the copy below describes Google Business Profiles in general and makes no claim about those points. The hero
// picture is an example checklist, not a screenshot of the report.
// Blocks (def, m0, set, start, limits) work as in softwarePages.js / softwareVisuals.js.
const plain = (t) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
const chip = (kind, text) => ({ chip: kind, text })

export const GBP_PATH = '/free-google-business-profile-report'
export const gbpReport = {
  path: GBP_PATH,
  meta: {
    title: 'Free Google Business Profile Report Tool | AGENTiX',
    description: 'Check your Google Business Profile for missing details, photos and posts with a free report from AGENTiX. Simple steps for Indian local businesses.',
  },
  h1: 'Free Google Business Profile report',
  lead: 'Find out what is missing from your listing on Google Maps and Search, before your customers do.',
  quickAnswer: 'A Google Business Profile report checks your listing for missing information, photos, posts, reviews and category choices, so you can fix what stops customers from finding you on Google Maps and Search.',
  appUrl: 'https://app.aiagentixdev.com',
  visual: {
    hero: { k: 'record', max: 620, title: 'Your Kirana Store', sub: 'Example checklist', icon: 'list', highlight: 2, end: '3 to fix',
      columns: [{ key: 'a', label: 'On your profile', width: '1.7fr' }, { key: 's', label: 'Status', width: '7em', align: 'right' }],
      rows: [
        { a: { text: 'Address, phone, website', sub: 'Matches your signboard' }, s: chip('ok', 'Complete') },
        { a: { text: 'Business category', sub: 'Grocery store' }, s: chip('ok', 'Complete') },
        { a: { text: 'Opening hours', sub: 'Sunday is not set' }, s: chip('hot', 'Missing') },
        { a: { text: 'Photos', sub: 'Last one added in 2024' }, s: chip('warn', 'Old') },
        { a: { text: 'Reviews', sub: '4 without a reply' }, s: chip('warn', 'Reply') },
      ], label: 'Example checklist for a shop’s Google profile: hours missing, photos old, reviews without a reply. Sample data' },
    order: [['def'], ['start', 'alt'], ['set']],
    after: [['limits', 'alt']],
  },
  start: { stepsTitle: 'Three steps to your report', steps: ['Open the AGENTiX app', 'Enter your business', 'Follow the steps on screen to get the report'] },
  set: {
    title: 'What is worth checking?', text: 'The app shows the exact items in your own report. In general, these areas matter.',
    items: [
      ['Business information', 'Address, hours, phone and website'],
      ['The business category', 'The type of business Google shows you as'],
      ['Photos', 'Of the shop, office or work'],
      ['Reviews', 'And your replies to them'],
      ['Posts', 'Recent posts and updates'],
    ],
  },
  ranking: {
    heading: 'What decides local ranking on Google?',
    factors: [
      ['Relevance', 'How well the profile matches the search.'],
      ['Distance', 'How far the business is from the person searching.'],
      ['Prominence', 'How well known the business is.'],
    ],
    text: 'Google advises complete and accurate information, replies to reviews, and photos. It also says nobody can request or pay for a better local ranking ([Google Business Profile Help](https://support.google.com/business/answer/7091?hl=en), checked 25 December 2026).',
  },
  limits: { q: 'What can a profile report not do?', line: 'It does not change your listing, and it cannot promise a higher position on Google Maps.', text: 'It shows what to look at; you or your team make the changes in your Google account. More people finding you also means more calls and messages, so decide who will answer them. A [WhatsApp CRM](/software/crm) keeps those enquiries in one list.' },
  faqs: [
    { q: 'Is the Google Business Profile report free?', a: 'Yes, the report is free.' },
    { q: 'Who is it for?', a: 'Shops, clinics, gyms, agencies and local service businesses that want more customers to find them on Google Maps and Search.' },
    { q: 'What should I do after I get the report?', rich: 'Start with the items marked as missing: complete your business details, add real photos of your shop or office, and post an update. If you want help, [book a free consultation](/book-a-demo) with our team in [Dwarka](/locations/dwarka).' },
    { q: 'What should I fix first?', a: 'Fix wrong information first, such as hours, phone number and address, because it sends customers away. Then check the category, add recent photos and reply to reviews.' },
    { q: 'Will the report improve my Google Maps ranking?', a: 'Not by itself. The report points to gaps. Google decides rankings, and no tool or agency can guarantee a position.' },
    { q: 'How often should I check my profile?', a: 'Check it whenever your hours, phone number, address or services change, and look through it once every month or two for new reviews and old photos.' },
  ].map((f) => (f.a ? f : { ...f, a: plain(f.rich) })),
  breadcrumb: [{ name: 'Home', path: '/' }, { name: 'Free Google Business Profile Report', path: GBP_PATH }],
}
