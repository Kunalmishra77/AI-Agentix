// Rates read from Meta's own INR rate card (effective 1 October 2026) on 25 December 2026.
// Meta may update rates on 1 January, 1 April, 1 July and 1 October: re-check the table then.
const META = 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing'

export default {
  slug: 'whatsapp-business-api-pricing-india',
  meta: {
    title: 'WhatsApp Business API Pricing in India (December 2026)',
    description: 'How Meta charges for marketing, utility, authentication and service messages in India, what a platform fee is, and a worked monthly example in rupees.',
  },
  h1: 'WhatsApp Business API Pricing in India: Message Charges, Platform Fees and an Example',
  breadcrumbName: 'WhatsApp Business API Pricing in India',
  cardText: 'Meta\'s India rates by message type, platform fees, and a worked monthly example.',
  author: 'AGENTiX Team',
  datePublished: '2026-12-25',
  dateModified: '2026-12-25',
  related: { software: ['whatsapp-marketing', 'whatsapp-ai-agent', 'crm'] },
  blocks: [
    { type: 'p', text: `**Quick answer:** WhatsApp Business API costs have two parts: Meta's charge for each delivered message, and your software provider's own fee. On Meta's INR rate card, a marketing message to an Indian number costs Rs 0.8631. Utility, authentication and service messages cost Rs 0.115 each. The first 1,000 service messages per number each month are free. Source: [Meta's pricing page](${META}), checked on 25 December 2026.` },
    { type: 'p', text: 'Many guides online still describe the older per-conversation pricing, or say replies are always free. Both are out of date. Meta moved to per-message pricing in July 2025, and started charging for service messages again on 1 October 2026.' },

    { type: 'h2', text: 'What does Meta charge per message in India?' },
    { type: 'p', text: `Meta charges a business for each message delivered to a customer, based on the message category and the customer's country code. Meta does not charge for messages that customers send to you, or for messages that are not delivered. The rates below are from the INR rate card linked on [Meta's pricing page](${META}), effective 1 October 2026 and checked on 25 December 2026.` },
    { type: 'table', head: ['Message category', 'Typical use', 'Rate per delivered message to India'], rows: [
      ['Marketing', 'Offers, launches, win-back messages', 'Rs 0.8631'],
      ['Utility', 'Order updates, appointment reminders', 'Rs 0.115'],
      ['Authentication', 'Login codes and OTPs', 'Rs 0.115'],
      ['Service', 'Normal replies inside the 24-hour window', 'Rs 0.115 after 1,000 free per number each month'],
    ] },
    { type: 'p', text: 'These are Meta\'s list rates. Ask your provider how tax is added to your invoice. Meta\'s rate card for 1 January 2027 shows the same four India rates in INR. A separate, higher authentication-international rate applies to some OTPs sent by businesses based outside India.' },

    { type: 'h2', text: 'What is the 24-hour customer service window?' },
    { type: 'p', text: 'The customer service window is a 24-hour period that opens when a customer messages you, and restarts with each new customer message. Inside the window your team or an AI agent can send normal replies, which Meta counts as service messages. Outside it, you can send only templates that Meta has approved.' },
    { type: 'p', text: 'This matters for automation. Replies from a third-party AI agent count as service messages. A bot that sends five short messages instead of one clear answer uses five service messages.' },

    { type: 'h2', text: 'When are WhatsApp messages free?' },
    { type: 'p', text: `Meta lists two cases where it does not charge for marketing, utility, authentication or service messages, as of 25 December 2026. The details are on [Meta's pricing page](${META}).` },
    { type: 'ul', items: [
      '**Free monthly tier:** the first 1,000 delivered service messages per business phone number each month. Unused messages do not roll over.',
      '**Click-to-WhatsApp ads:** if a customer messages you from such an ad on the Android or iOS app, and you reply within the 24-hour window, a free entry point window opens. Meta\'s developer page says it may stay open for up to 7 days. Some other pages still mention 72 hours, so check your account before you plan a budget.',
    ] },
    { type: 'p', text: 'You still pay for the advertisement itself, and for your software.' },

    { type: 'h2', text: 'What is the difference between a platform fee and a message fee?' },
    { type: 'p', text: 'A message fee is what Meta charges for delivery. A platform fee is what a software company charges for the tools around it, such as a shared inbox, chatbot, CRM and support. The API has no inbox of its own, so most small businesses need some software on top.' },
    { type: 'table', head: ['Cost', 'Who sets it', 'What to ask'], rows: [
      ['Message charges', 'Meta', 'Do you pass on Meta\'s rate, or add a markup?'],
      ['Platform subscription', 'Your software provider', 'How many users, numbers and contacts are included?'],
      ['AI usage', 'Your software provider', 'Is AI billed per message, per credit or included?'],
      ['Setup and templates', 'Your software provider', 'Is there a one-time charge, and what does it cover?'],
      ['Tax', 'Government', 'Is the quoted price before or after tax?'],
    ] },
    { type: 'p', text: 'Markups are small per message but add up. For example, Interakt lists Rs 0.958 per marketing message on its Growth plan ([Interakt pricing](https://www.interakt.shop/pricing/), checked on 25 December 2026). That is about 9.5 paise above Meta\'s list rate. A markup is not wrong. It is one way a provider charges for its service, so compare the full bill.' },

    { type: 'h2', text: 'How much would a small business pay in a month? A worked example' },
    { type: 'p', text: 'Take a coaching centre with one WhatsApp number. The message counts below are made up to show the method. At Meta\'s list rates, the message bill comes to Rs 2,094.20, before tax and platform fees.' },
    { type: 'table', head: ['Messages in the month', 'Calculation', 'Meta charge'], rows: [
      ['2,000 marketing messages', '2,000 x Rs 0.8631', 'Rs 1,726.20'],
      ['1,500 utility reminders', '1,500 x Rs 0.115', 'Rs 172.50'],
      ['300 login codes', '300 x Rs 0.115', 'Rs 34.50'],
      ['2,400 service replies', '1,000 free, then 1,400 x Rs 0.115', 'Rs 161.00'],
      ['Total', 'Before tax and platform fee', 'Rs 2,094.20'],
    ] },
    { type: 'p', text: 'Marketing messages make up about 82% of this bill. The easiest saving is a cleaner list. Remove people who never reply, and do not send every offer to everyone.' },

    { type: 'h2', text: 'What should Indian businesses check before 1 January 2027?' },
    { type: 'p', text: `Indian businesses billed directly by Meta should check their account currency now. Meta says eligible India customers must move all messaging accounts to INR by 31 December 2026. From 1 January 2027, it will stop delivering messages from their accounts that are not in INR. See "Billing localization for India" on [Meta's pricing page](${META}).` },
    { type: 'ol', items: [
      'Ask your provider whether your account is billed by them or directly by Meta.',
      'Confirm that the account currency is INR.',
      'Check that a valid payment method is saved. Without one, Meta does not deliver service messages after the free tier is used.',
      'Note Meta\'s update dates. It may change rates on the first day of January, April, July and October.',
    ] },

    { type: 'h2', text: 'How can I keep WhatsApp costs under control?' },
    { type: 'p', text: 'Send fewer, more useful messages to people who asked for them. WhatsApp\'s own rules also require this.' },
    { type: 'ul', items: [
      'Message only people who gave their number and agreed to hear from you. This is in the [WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/), checked on 25 December 2026.',
      'Keep offers out of utility templates. The category decides the charge.',
      'Write AI and staff replies as one complete message.',
      'Track replies and bookings from each campaign in a [WhatsApp CRM](/software/crm), not only the number sent.',
    ] },
  ],
  faqsHeading: 'Frequently asked questions',
  faqs: [
    { q: 'Is the WhatsApp Business API free?', a: 'No. Meta charges for delivered messages, with some free cases such as the first 1,000 service messages per number each month. Software providers usually charge a separate platform fee. The WhatsApp Business app is a different, free product for small teams.' },
    { q: 'What does one marketing message cost in India?', a: 'Rs 0.8631 per delivered message on Meta\'s INR rate card effective 1 October 2026, checked on 25 December 2026. Your provider may add a markup, and tax may be extra.' },
    { q: 'Are replies to customers free?', a: 'Not always. Since 1 October 2026, Meta gives each business phone number 1,000 free service messages a month. After that, service messages to Indian numbers cost Rs 0.115 each. Messages in a free entry point window are not charged.' },
    { q: 'Do I pay if a message is not delivered?', a: 'Meta charges only when a message is delivered. Check whether your provider follows the same rule for its own charges.' },
    { q: 'How much does AGENTiX charge for WhatsApp software?', a: 'AGENTiX does not publish a price, because the quote depends on scope, such as users, flows and integrations. Meta message charges are separate.' },
  ],
  closing: {
    heading: 'Need help estimating your bill?',
    text: 'AGENTiX sets up [WhatsApp marketing through the official API](/software/whatsapp-marketing) and [WhatsApp AI agents](/software/whatsapp-ai-agent) for businesses across India, from [Dwarka, New Delhi](/locations/dwarka). [Contact us](/contact) with your monthly message counts and we will work through the estimate with you.',
    readNext: 'Read next: [WhatsApp CRM tools for Indian businesses compared](/blog/best-whatsapp-crm-india), or [WhatsApp CRM, chatbot or AI agent: what to buy first](/blog/whatsapp-crm-chatbot-or-ai-agent).',
  },
}
