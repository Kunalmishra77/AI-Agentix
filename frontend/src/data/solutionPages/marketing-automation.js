// Marketing Automation detail page. Honest scope only: no result figures, clients or prices.

export default {
  slug: 'marketing-automation',
  heroImage: '/images/hero-marketing-automation.webp',
  meta: {
    title: 'Marketing Automation for Businesses in India | AGENTiX',
    description: 'Plan content, run campaigns, nurture leads on WhatsApp and email, and track results in one place. By AGENTiX, Dwarka, Delhi. Book a demo.',
  },
  hero: {
    eyebrow: 'Marketing Automation',
    heading: 'Marketing Automation: Content, Campaigns and Replies in One Flow',
    body: 'Draft content faster, schedule it across channels, send approved WhatsApp campaigns and see which enquiries each campaign brought in. Your team approves what goes out.',
    ctas: [
      { label: 'Book a Free Demo', to: '/book-a-demo', primary: true },
      { label: 'See AI Studio', to: '/ai-studio', primary: false },
    ],
  },
  quickAnswer: {
    heading: 'What does marketing automation do for a small team?',
    text: 'Marketing automation is software that drafts, schedules and sends marketing messages, then records who replied. It suits small marketing teams in India that run Instagram, WhatsApp and a website with only a few people. AGENTiX builds marketing automation that links content drafts, post scheduling, WhatsApp campaigns and lead tracking, with a person approving content before it is published.',
    more: 'For single channels, see [WhatsApp marketing through the official API](/software/whatsapp-marketing) and [Instagram comment and DM automation](/software/instagram-automation).',
  },
  capabilities: {
    eyebrow: 'What We Build',
    heading: 'Which marketing tasks can be automated?',
    items: [
      { name: 'Content Drafts', image: '/images/content-engine.webp', icon: 'content',
        desc: 'AI prepares first drafts of posts, captions, emails and blog outlines from your brief, product facts and tone notes. A person edits the draft and approves it.',
        points: ['Drafts from your brief', 'Tone and do-not-say notes', 'Captions for each platform', 'Approval before publishing'] },
      { name: 'Scheduling', image: '/images/scheduling.webp', icon: 'calendar',
        desc: 'Approved posts sit on one calendar and go out to the social accounts you connect. The team can move a post to another day without opening each platform.',
        points: ['One content calendar', 'Platform-wise formats', 'Status of each post', 'Failed posts flagged'] },
      { name: 'WhatsApp Campaigns', image: '/images/marketing-campaigns.webp', icon: 'campaign',
        desc: 'Campaigns use WhatsApp templates approved by Meta and go only to customers who agreed to hear from you. Replies land in the CRM next to the customer’s record.',
        points: ['Opted-in contacts only', 'Template writing help', 'Customer groups', 'Replies in the CRM'] },
      { name: 'Lead Nurturing', image: '/images/lead-scoring.webp', icon: 'nurture',
        desc: 'People who asked but did not buy receive useful follow-ups on a schedule you set. The sequence stops when the person replies, buys or opts out.',
        points: ['Follow-ups by interest', 'Stops on reply or opt-out', 'WhatsApp and email', 'Handover to sales'] },
      { name: 'Campaign Reports', image: '/images/analytics-bi.webp', icon: 'analytics',
        desc: 'Reports connect each enquiry to the source that brought it, such as an ad, a post or a campaign. You see enquiries and sales by source, not only likes and clicks.',
        points: ['Enquiries by source', 'Sales recorded in the CRM', 'Campaign comparison', 'Weekly summary'] },
    ],
  },
  signature: {
    type: 'calculator',
    eyebrow: 'Content Workload Calculator',
    heading: 'How many hours does your content take each month?',
    body: 'Enter your own numbers to see the size of the work today, before deciding what to automate.',
    note: 'This is arithmetic on the numbers you enter. It is not an estimate of savings.',
    inputs: [
      { key: 'pieces', label: 'Content pieces per month', min: 2, max: 100, step: 1, default: 16 },
      { key: 'draft', label: 'Hours to draft one piece', min: 1, max: 12, step: 1, default: 3, unit: 'hrs' },
      { key: 'publish', label: 'Hours to format and publish one piece', min: 1, max: 6, step: 1, default: 1, unit: 'hrs' },
    ],
    outputs: [
      { key: 'drafting', label: 'Drafting time / month', unit: 'hrs', compute: (v) => v.pieces * v.draft },
      { key: 'publishing', label: 'Formatting and publishing time / month', unit: 'hrs', compute: (v) => v.pieces * v.publish },
      { key: 'total', label: 'Total content time / month', unit: 'hrs', compute: (v) => v.pieces * (v.draft + v.publish) },
    ],
  },
  process: {
    eyebrow: 'The Workflow',
    heading: 'How does an automated campaign run?',
    steps: [
      { no: '01', title: 'Brief', text: 'Your team writes the goal, audience, offer and facts to use.' },
      { no: '02', title: 'Draft', text: 'AI prepares copy and captions from the brief.' },
      { no: '03', title: 'Approve', text: 'A person checks facts, prices and tone, then approves.' },
      { no: '04', title: 'Publish', text: 'Posts and WhatsApp templates go out on the planned date.' },
      { no: '05', title: 'Capture', text: 'Comments, DMs and replies become leads in the CRM.' },
      { no: '06', title: 'Review', text: 'The report shows enquiries and sales by source.' },
    ],
  },
  integrations: {
    eyebrow: 'Connections',
    heading: 'Which channels can be connected?',
    body: 'These are examples. Social and ad platforms set their own access rules, so we check each account before giving a quote.',
    tools: ['WhatsApp Business API', 'Instagram', 'Facebook', 'YouTube', 'Meta Ads', 'Google Ads', 'Google Business Profile', 'Website CMS'],
  },
  compare: {
    eyebrow: 'Side by Side',
    heading: 'Automated marketing or everything by hand?',
    cols: ['Task', 'With automation', 'By hand'],
    rows: [
      { cap: 'First draft', ai: 'Prepared from a brief, edited by you', traditional: 'Starts from a blank page' },
      { cap: 'Publishing', ai: 'One calendar for connected accounts', traditional: 'Separate login for each platform' },
      { cap: 'WhatsApp offers', ai: 'Approved templates to opted-in contacts', traditional: 'Manual messages from a phone' },
      { cap: 'Replies', ai: 'Saved in the CRM', traditional: 'Spread over DMs and phones' },
      { cap: 'Final say on content', ai: 'Your team', traditional: 'Your team' },
    ],
  },
  scope: {
    eyebrow: 'Before You Start',
    heading: 'What marketing automation needs, and where it stops',
    items: [
      { title: 'What it needs from you', points: ['Brand tone notes and product facts', 'Access to your business accounts', 'A contact list with permission to message', 'One person who approves content'] },
      { title: 'What stays with a person', points: ['Offers, prices and claims', 'Brand decisions and campaign ideas', 'Replies to complaints', 'Final approval of every template'] },
      { title: 'What we do not do', points: ['Send messages to bought or scraped lists', 'Buy followers or send mass cold DMs', 'Promise rankings, traffic or sales'] },
    ],
    work: 'Related work: SocialFlow, an AGENTiX product for Instagram, Facebook and Telegram automation, is live. SocialPush, an AGENTiX tool that publishes one post to several networks, is in development. See [the SocialFlow project](/case-studies/socialflow-instagram-automation) and [the SocialPush project](/case-studies/socialpush-publishing).',
  },
  faq: {
    heading: 'Marketing Automation: Common Questions',
    items: [
      { q: 'Which marketing tasks should a small business automate first?', a: 'Start with replies and follow-up, because an enquiry that nobody answers is already lost. Then automate scheduling. Content drafting comes after your brand tone and product facts are written down.' },
      { q: 'Can we approve content before it is published?', a: 'Yes. AGENTiX sets an approval step in the workflow, so a named person checks each post or template before it goes out. You decide which items need approval.' },
      { q: 'Can we send WhatsApp offers to all our contacts?', a: 'Only to contacts who agreed to receive messages from you. Marketing messages must use templates approved by Meta, and Meta charges for them. AGENTiX does not send to bought or scraped lists.' },
      { q: 'Will AI-written content sound like our brand?', a: 'AI drafts follow the tone notes, sample posts and product facts you give. The first drafts usually need edits, so keep a person in the loop who knows the brand.' },
      { q: 'Does marketing automation replace a marketing person?', a: 'No. It reduces drafting, copying and posting work. Someone still has to choose the offer, check the facts and decide what the brand should say.' },
      { q: 'How much does marketing automation cost?', a: 'The cost depends on the channels, the number of accounts and the workflow. AGENTiX gives a quote after a free consultation. Ad spend and Meta message charges are separate.' },
    ],
  },
  cta: {
    heading: 'Plan Your First Automated Campaign',
    body: 'Bring one campaign you run by hand today. We will show which steps can be automated and which should stay with your team.',
    ctas: [
      { label: 'Book a Free Demo', to: '/book-a-demo', primary: true },
      { label: 'Contact AGENTiX', to: '/contact', primary: false },
    ],
  },
}
