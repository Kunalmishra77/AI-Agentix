// Free Google Business Profile report page (DEV-CONTENT C11). The tool itself runs in the
// product app. What the tool reads, whether it needs profile access and what it stores are [OWNER TO CONFIRM]:
// the copy below describes Google Business Profiles in general and makes no claim about those points.
export const GBP_PATH = '/free-google-business-profile-report'
export const gbpReport = {
  path: GBP_PATH,
  meta: {
    title: 'Free Google Business Profile Report Tool | AGENTiX',
    description: 'Check your Google Business Profile for missing details, photos and posts with a free report from AGENTiX. Simple steps for Indian local businesses.',
  },
  h1: 'Free Google Business Profile Report for Local Businesses',
  quickAnswer: 'A Google Business Profile report checks your listing for missing information, photos, posts, reviews and category choices, so you can fix what stops customers from finding you on Google Maps and Search.',
  appUrl: 'https://app.aiagentixdev.com',
  sections: [
    { h2: 'What is worth checking on a Google Business Profile?', text: 'A Google Business Profile check looks for gaps that make a listing less useful to customers. The app shows the exact items in your own report. In general, these areas matter:', bullets: ['Business information, such as address, hours, phone and website', 'The business category', 'Photos of the shop, office or work', 'Reviews and your replies to them', 'Recent posts and updates'] },
    { h2: 'What decides local ranking on Google?', text: 'Google says local results depend mainly on three things: relevance (how well the profile matches the search), distance (how far the business is from the person searching) and prominence (how well known the business is). Google advises complete and accurate information, replies to reviews, and photos. It also says nobody can request or pay for a better local ranking ([Google Business Profile Help](https://support.google.com/business/answer/7091?hl=en), checked 25 December 2026).' },
    { h2: 'Who it is for', text: 'Shops, clinics, gyms, agencies and local service businesses that want more customers to find them on Google Maps and Search.' },
    { h2: 'How to get your free report', text: 'Open the AGENTiX app, enter your business and follow the steps on screen to get the report.' },
    { h2: 'What to do after you get the report', text: 'Start with the items marked as missing: complete your business details, add real photos of your shop or office, and post an update. If you want help, [book a free consultation](/book-a-demo) with our team in [Dwarka](/locations/dwarka).' },
    { h2: 'What can a profile report not do?', text: 'A profile report does not change your listing and cannot promise a higher position on Google Maps. It shows what to look at; you or your team make the changes in your Google account. More people finding you also means more calls and messages, so decide who will answer them. A [WhatsApp CRM](/software/crm) keeps those enquiries in one list.' },
  ],
  // Plain text only (feeds FAQPage JSON-LD).
  faqs: [
    { q: 'Is the Google Business Profile report free?', a: 'Yes, the report is free.' },
    { q: 'Will the report improve my Google Maps ranking?', a: 'Not by itself. The report points to gaps. Google decides rankings, and no tool or agency can guarantee a position.' },
    { q: 'How often should I check my profile?', a: 'Check it whenever your hours, phone number, address or services change, and look through it once every month or two for new reviews and old photos.' },
    { q: 'What should I fix first?', a: 'Fix wrong information first, such as hours, phone number and address, because it sends customers away. Then check the category, add recent photos and reply to reviews.' },
  ],
  breadcrumb: [{ name: 'Home', path: '/' }, { name: 'Free Google Business Profile Report', path: GBP_PATH }],
}
