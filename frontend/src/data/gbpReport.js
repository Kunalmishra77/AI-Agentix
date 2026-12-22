// Free Google Business Profile report page (DEV-CONTENT C11). The tool itself runs in the
// product app. FAQ answers about profile access / data read are [OWNER TO CONFIRM], so no FAQ yet.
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
    { h2: 'What the report checks', bullets: ['Missing business information, such as hours, phone or website', 'Photos on your profile', 'Recent posts', 'Reviews', 'Your business category choices'] },
    { h2: 'Who it is for', text: 'Shops, clinics, gyms, agencies and local service businesses that want more customers to find them on Google Maps and Search.' },
    { h2: 'How to get your free report', text: 'Open the AGENTiX app, enter your business and follow the steps on screen to get the report.' },
    { h2: 'What to do after you get the report', text: 'Start with the items marked as missing: complete your business details, add real photos of your shop or office, and post an update. If you want help, book a free consultation with our team in Dwarka.' },
  ],
  breadcrumb: [{ name: 'Home', path: '/' }, { name: 'Free Google Business Profile Report', path: GBP_PATH }],
}
