// AI Studio page content. No output, cost, lead or campaign result figures without proof;
// the "e.g." lines describe the kind of piece, not a client result.

export const meta = {
  title: 'AI Content Studio for Business Posts | AGENTiX',
  description: 'Create business posts, captions and marketing copy faster with the AGENTiX AI content studio. Review and edit before you publish.',
}

export const hero = {
  heading: 'AI content studio: AI drafts, you approve',
  body: 'Posts, videos, emails and ad copy in your brand tone. A person checks each piece before it is published or scheduled.',
}

// Three formats shown as pictures; the full list is `create`.
export const shown = {
  heading: 'What a week of content can look like',
  body: 'One idea becomes a post, a WhatsApp message and a short video, each made for its channel.',
}

export const create = {
  heading: 'Content formats we prepare',
  body: 'Open one to see what is included and an example.',
  items: [
    { name: 'AI Videos', desc: 'Explainer videos, reels and product demos. AI helps with the script, voice and captions, and a person approves the final cut.', eg: 'A 30-second product launch reel for Instagram.' },
    { name: 'Social Posts', desc: 'Posts, carousels and stories for Instagram, LinkedIn and Facebook, planned in a calendar you can edit.', eg: 'A LinkedIn post that explains one common customer question.' },
    { name: 'Email Campaigns', desc: 'Welcome series, newsletters and follow-up emails, written for people who agreed to hear from you.', eg: 'A short welcome series for new enquiries.' },
    { name: 'Ad Creatives', desc: 'Copy and creative briefs for Google and Meta ads, with a few versions to test.', eg: 'Five versions of one lead-form ad.' },
    { name: 'Blog Articles', desc: 'Articles that answer real customer questions. AI prepares the research notes and draft, and an editor checks the facts.', eg: 'An article on how to choose a CRM for a property team.' },
    { name: 'WhatsApp Campaigns', desc: 'Approved templates and follow-ups through the WhatsApp Business API, sent only to people who agreed.', eg: 'A Diwali offer message with an opt-out line.' },
    { name: 'Landing Pages', desc: 'A page for one campaign, with clear copy and an enquiry form connected to your CRM.', eg: 'A page for one course batch with a counselling form.' },
    { name: 'SMS / RCS Campaigns', desc: 'Short messages for reminders and updates, following DLT and consent rules.', eg: 'A reminder for an unfinished order.' },
    { name: 'Product Descriptions', desc: 'Product titles and descriptions in one consistent style, checked against your product data.', eg: 'Descriptions for a new product range on Shopify.' },
    { name: 'YouTube Shorts & Scripts', desc: 'Scripts, titles, descriptions and thumbnails for short videos, with a review step before upload.', eg: 'A weekly tip video in Hindi or English.' },
    { name: 'Push Notifications', desc: 'Short browser and app messages for people who allowed notifications.', eg: 'A back-in-stock message.' },
    { name: 'Podcast & Audio Content', desc: 'Show notes, transcripts and short clips prepared from your recordings.', eg: 'One episode turned into a blog draft and three clips.' },
    { name: 'Case Studies & Reports', desc: 'Drafts of project stories and reports, built only from facts and figures you can support.', eg: 'A two-page project summary as PDF and web page.' },
  ],
}

export const channels = {
  heading: 'Which channels does AI Studio cover?',
  body: 'AI Studio is a content service from AGENTiX, New Delhi. It prepares content for seven channels: Instagram, Facebook, LinkedIn, YouTube, Google Ads, WhatsApp and email. AI drafts and resizes the content for each channel. Your team or ours reviews it, and you decide what is published and how much is spent on ads.',
  bullets: ['Content calendar you can edit', 'Copy and creatives for each channel', 'Approval before publishing', 'Ad budget decided by you', 'Regular performance report'],
  platforms: [
    { name: 'Instagram', role: 'Reels + Stories' },
    { name: 'Facebook', role: 'Ads + Posts' },
    { name: 'LinkedIn', role: 'Content + Outreach' },
    { name: 'YouTube', role: 'Videos + SEO' },
    { name: 'Google Ads', role: 'Campaigns + Bidding' },
    { name: 'WhatsApp', role: 'Broadcasts + Drips' },
    { name: 'Email', role: 'Sequences + Newsletters' },
  ],
}

export const pricing = {
  heading: 'Choose Your AI Studio Package',
  body: 'The price depends on your package and requirement. You get a quote in a free consultation.',
  packages: [
    { name: 'Starter', price: 'Quote in free consultation', period: '', popular: false,
      features: ['8 videos per month', '30-day social calendar (3 platforms)', '2 email campaigns per month', 'Basic ad campaign management', 'Monthly performance report'] },
    { name: 'Growth', price: 'Quote in free consultation', period: '', popular: true,
      features: ['20 videos per month', 'Daily content across 5 platforms', 'Weekly email sequences', 'Full Google & Meta ad management', 'Lead generation landing pages', 'A/B testing on all ads', 'Weekly analytics report'] },
    { name: 'Dominator', price: 'Quote in free consultation', period: '', popular: false,
      features: ['30+ videos per month', 'Full omnichannel marketing automation', 'Lead generation system included', 'AI voice agent for lead follow-up', 'Real-time analytics dashboard', 'Dedicated AI marketing manager', 'Unlimited platforms'] },
  ],
  cta: { label: 'Get Started', to: '/contact' },
}

// The approve-before-publish step.
export const approval = {
  heading: 'Nothing goes out without a yes',
  steps: [
    { title: 'Draft', text: 'AI prepares the piece from your topic and brand notes.' },
    { title: 'Check', text: 'A person edits it and checks the facts.' },
    { title: 'Publish', text: 'It is published or scheduled after approval.' },
  ],
}

export const finalCta = {
  heading: 'See how it would work for your brand',
  body: 'Bring two or three topics to a free call. We will show you how a draft moves from idea to approval.',
}
