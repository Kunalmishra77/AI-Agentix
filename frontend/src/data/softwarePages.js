// Software pages. Keyed by slug. Started from content file C-3; extended 25 Dec 2026 so each page answers
// the buyer sub-questions assigned to it in docs/seo/query-map.md (one page owns each question).
// Each entry exposes, for the schema/prerender code:
//   meta {title, description}, h1, quickAnswer, sections, compare?, price?, faqs [{q,a}], breadcrumb [{name,path}],
//   service {name, description} (Service JSON-LD), whatsappText (C-6), path.
//   sections [{h2, text?, bullets?, steps?, note?, after?}] - text, bullets and after accept [label](url) and **bold**.
//   faqs are plain text only (the same string feeds FAQPage JSON-LD).
// Plus link data for internal linking: related {software, industries, locations, blog} (slugs).
// No prices and no result guarantees on these pages.

const HOME = { name: 'Home', path: '/' }

export const SOFTWARE_PAGES = {
  'custom-software-development': {
    slug: 'custom-software-development',
    name: 'Custom Software Development',
    meta: {
      title: 'Custom Software Development Company in India | AGENTiX',
      description: 'Custom business software built around your workflow, as a one-time project or subscription. Free consultation. Dwarka, Delhi; serving all India.',
    },
    h1: 'Custom Software Development for Indian Businesses',
    quickAnswer: 'Custom software is built around the way one business already works, instead of asking the business to change for a ready tool. AGENTiX, a software company in Dwarka, New Delhi, designs, builds and supports CRMs, management systems, portals and web apps for businesses across India.',
    sections: [
      { h2: 'When does custom software make sense?', text: 'Custom software makes sense when your process has its own steps, approvals or reports that ready tools cannot handle, or when staff copy the same data between several tools. A ready tool is the better choice when your need is common, such as basic billing or a simple lead list. If a [WhatsApp CRM](/software/crm) already covers your need, we will tell you to start there.' },
      { h2: 'What can AGENTiX build?', bullets: ['CRMs and sales systems with your own stages, quotations and roles', 'Management systems for [hospitals and clinics](/software/hospital-management), [hotels and serviced apartments](/software/property-management) and [gyms](/software/gym-management)', 'Portals for customers, dealers, owners or staff', 'Web apps and automations that connect the tools you already use'], after: 'One project now in development is a CRM for a bathroom-fittings manufacturer, with leads, dealers, catalogue, quotations, orders, service tickets and a dealer portal. See more of [our project work](/case-studies).' },
      { h2: 'What do you need before we start?', bullets: ['The Excel sheets, registers or forms you use today', 'A list of who will use the software and what each person should see', 'The names of tools it must connect with, such as accounts, payment or WhatsApp', 'One person who can take decisions and test each stage'] },
      { h2: 'What decides the cost and the timeline?', text: 'The cost of custom software depends on the number of screens and user roles, the integrations, the old data to be moved, the reports you want and the support after launch. The timeline depends on the same points and on how quickly your team reviews each stage. AGENTiX gives a quote and a timeline after the requirement discussion.' },
      { h2: 'What does custom software not solve?', text: 'Custom software does not fix a process nobody follows. If the steps are not agreed inside your team, the software will only show the confusion on a screen. It also needs care after launch: hosting, backups, small changes and updates. Settle these points, along with code ownership and data export, in writing before the build starts.' },
    ],
    compare: {
      heading: 'Ready software or custom software?',
      cols: ['Point', 'Ready software', 'Custom software'],
      rows: [
        ['Start', 'Quick, after sign-up and setup', 'After design, build and testing'],
        ['Fit', 'You adjust to the tool', 'The tool follows your process'],
        ['Cost pattern', 'Usually a recurring fee', 'One-time project or subscription, based on scope'],
        ['Changes', 'Depends on the vendor’s plans', 'Decided by you, quoted as extra scope'],
        ['Best for', 'Common needs', 'Unusual steps, many roles or many integrations'],
      ],
    },
    processHeading: 'How a custom project runs',
    process: ['Requirement discussion', 'Scope and quote', 'Design', 'Build and testing', 'Go-live', 'Support'],
    faqs: [
      { q: 'Is it a one-time cost or a subscription?', a: 'You can choose either. AGENTiX builds custom software as a one-time project or on a subscription model, depending on your requirement.' },
      { q: 'Can we start small and add features later?', a: 'Yes. Many teams start with the one part that causes the most trouble and add the rest in later stages. Each stage gets its own scope and quote.' },
      { q: 'Can you move our data from Excel or old software?', a: 'Usually yes, if the data can be exported. We look at a sample during the requirement discussion and include the import in the scope.' },
      { q: 'Who owns the code and the data?', a: 'Ask for this in writing before any custom build, with any vendor. Code ownership, hosting access and data export should be stated in the quote or agreement.' },
      { q: 'Do you support the software after launch?', a: 'Yes, the support scope is agreed with each client.' },
      { q: 'Can it connect with tools we already use?', a: 'Often yes. We check the integrations during the requirement discussion.' },
    ],
    service: { name: 'Custom Software Development', description: 'Custom business software built around your workflow, as a one-time project or subscription.' },
    whatsappText: 'Hi AGENTiX, I want to discuss custom software for my business.',
    related: { software: ['crm', 'whatsapp-ai-agent'], industries: ['manufacturing', 'logistics', 'education'], locations: ['dwarka', 'west-delhi'], blog: ['how-to-choose-ai-automation-company-delhi', 'stop-losing-leads-crm-ai-software'] },
  },

  crm: {
    slug: 'crm',
    name: 'WhatsApp CRM',
    meta: {
      title: 'WhatsApp CRM & Lead Management Software India | AGENTiX',
      description: 'A CRM that keeps WhatsApp leads, follow-ups and reminders in one place instead of Excel and phones. For Indian sales teams. Book a free demo with AGENTiX.',
    },
    h1: 'WhatsApp CRM and Lead Management Software',
    quickAnswer: 'A WhatsApp CRM keeps every lead, chat, follow-up and reminder in one system instead of Excel sheets and personal phones. Your team sees who to call next, what was said last and which leads are hot, warm or cold.',
    sections: [
      { h2: 'The mess it replaces', text: 'Leads arrive in Excel sheets, personal phone contacts, ad portals and WhatsApp chats. When they sit in different places, follow-ups get missed and nobody knows who spoke to a customer last. The CRM puts every lead in one list that the whole team can see.' },
      { h2: 'Pipeline stages and hot, warm and cold tags', text: 'Each lead moves through the stages you choose, such as New, Contacted, Visit booked and Won. Tag leads Hot, Warm or Cold so your team calls the right people first.' },
      { h2: 'Follow-up reminders', text: 'Every lead gets a next follow-up date. The CRM reminds the person who owns the lead, and follow-up messages can go out on WhatsApp using approved templates.' },
      { h2: 'WhatsApp inside the CRM', text: 'The chat with a lead sits next to their details, so anyone in the team can read what was said last before they call.' },
      { h2: 'Leads from Meta, Google and Shopify in one place', text: 'Leads from Meta ads, Google and Shopify can come straight into the CRM, so nobody has to copy them by hand from one screen to another.' },
      { h2: 'Reports your owner reads', text: 'Simple reports show new leads, follow-ups due today, and leads won or lost, by source and by team member.' },
      { h2: 'What does a WhatsApp CRM not do?', text: 'A WhatsApp CRM does not reply to customers by itself, and it does not guarantee more sales. It shows your team who to contact and what was said; your team still has to follow up. For automatic replies, add a [WhatsApp AI agent](/software/whatsapp-ai-agent). For offers to many customers at once, see [WhatsApp marketing](/software/whatsapp-marketing).' },
      { h2: 'Can you keep your existing WhatsApp number?', text: 'Often, yes. Meta lets a business connect a number that already runs on the WhatsApp Business app to its business platform and keep using the app for one-to-one chats. Some app features change, for example broadcast lists become read-only. The details are in [Meta’s onboarding guide](https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/onboarding-business-app-users/) (checked 25 December 2026). We check your number before setup.' },
      { h2: 'What do you need before setup?', bullets: ['Your lead list in Excel or Google Sheets, even if it is untidy', 'The stages a lead passes through, from first enquiry to won or lost', 'The phone number your customers message', 'A list of team members and who should see which leads', 'Access to your Meta, Google or Shopify account if leads should come in from there'] },
      { h2: 'Who it suits', text: 'Sales teams that get enquiries every day on WhatsApp, calls and ads: [real estate](/industries/real-estate), [coaching and education](/industries/education), clinics, showrooms and service businesses. If you get only a few enquiries a week, a spreadsheet and a phone may be enough.' },
      { h2: 'How we set it up', steps: ['We import your existing Excel or Google Sheet', 'We map your sales stages and tags', 'We train your team on their own logins', 'We review how it is going with you in week 1'] },
    ],
    compare: {
      heading: 'Excel, a general CRM, a WhatsApp-first CRM or a custom build?',
      cols: ['Option', 'Good for', 'Not good for', 'Effort to start'],
      rows: [
        ['Excel or Google Sheets', 'One person with a handful of leads', 'Teams, reminders and chat history', 'Low'],
        ['General CRM', 'Sales teams that mostly work on email and calls', 'Chats that start on WhatsApp, without add-ons', 'Medium'],
        ['WhatsApp-first CRM', 'Teams whose enquiries arrive on WhatsApp', 'Very complex, multi-department processes', 'Low to medium'],
        ['Custom build', 'A unique process or many integrations', 'A quick start or a small budget', 'High'],
      ],
    },
    priceHeading: 'What decides the cost of a WhatsApp CRM?',
    price: 'The cost of a WhatsApp CRM depends on the number of users, the lead sources to connect, the data to import and any custom stages or reports. Meta’s message charges are separate; our guide to [WhatsApp Business API pricing in India](/blog/whatsapp-business-api-pricing-india) explains them. AGENTiX gives you a quote in a free consultation.',
    faqs: [
      { q: 'What is a CRM for small business?', a: 'It is software that stores your customers and leads, tracks every conversation and reminds your team to follow up.' },
      { q: 'Why a WhatsApp CRM?', a: 'Most Indian customers enquire on WhatsApp. A WhatsApp CRM keeps those chats and the follow-up in one place.' },
      { q: 'Can I import my Excel sheet?', a: 'Yes. We import your leads and map them to your stages.' },
      { q: 'Can it take leads from Meta ads and Google?', a: 'Yes. Leads from Meta, Google and Shopify can come into the CRM.' },
      { q: 'Can my whole team use it?', a: 'Yes, with their own logins. The number of users depends on your package.' },
      { q: 'Do we have to stop using WhatsApp on the phone?', a: 'Not always. Meta allows some businesses to use the WhatsApp Business app and the business platform on the same number. We check whether this suits your number before setup.' },
      { q: 'What happens to a lead when a team member leaves?', a: 'The lead, its chat and its follow-up date stay in the CRM, so another person can take over. This is the main reason to move leads out of personal phones.' },
      { q: 'Do you offer a demo?', a: 'Yes, a free demo. Book it at ai-agentix.com/book-a-demo.' },
    ],
    service: { name: 'WhatsApp CRM and Lead Management Software', description: 'A CRM that keeps WhatsApp leads, chats, follow-ups and reminders in one place for Indian sales teams.' },
    whatsappText: 'Hi AGENTiX, I want to know more about your WhatsApp CRM.',
    related: { software: ['whatsapp-ai-agent', 'whatsapp-marketing'], industries: ['real-estate', 'education', 'retail-ecommerce'], locations: ['dwarka', 'west-delhi'], blog: ['best-whatsapp-crm-india', 'whatsapp-crm-chatbot-or-ai-agent', 'stop-losing-leads-crm-ai-software'] },
  },

  'whatsapp-ai-agent': {
    slug: 'whatsapp-ai-agent',
    name: 'WhatsApp AI Agent',
    meta: {
      title: 'WhatsApp AI Agent for Business in India | AGENTiX',
      description: 'An AI agent that answers WhatsApp enquiries, collects details and hands serious leads to your team. Hindi and English. Book a free demo with AGENTiX.',
    },
    h1: 'WhatsApp AI Agent for Business in India',
    quickAnswer: 'A WhatsApp AI agent replies to customer messages on your business WhatsApp number, asks the questions you would ask, saves the answers in your CRM and passes serious enquiries to your team. It can be set up for Hindi and English.',
    sections: [
      { h2: 'What it does', bullets: ['Replies to common questions such as timings, fees, location and availability', 'Collects name, need and budget before your team calls', 'Books appointment slots through calendar bookings', 'Sends follow-up reminders using approved WhatsApp templates', 'Hands over to a person at any time; your team sees the full chat'] },
      { h2: 'How does a WhatsApp AI agent work?', text: 'A WhatsApp AI agent reads each incoming message, matches it with the business information you gave it, and replies in the same chat. It asks the questions you set, such as name, need and budget, and saves the answers in your [CRM](/software/crm). When a question is outside its information, or the customer asks for a person, it passes the chat to your team.' },
      { h2: 'What it does not do', text: 'It does not replace a salesperson in a complicated negotiation. It can message only customers who messaged you or agreed to receive messages, as WhatsApp requires. It is built for your business questions, not as a general chatbot.' },
      { h2: 'What you need to start', bullets: ['A business phone number for WhatsApp', 'Your most common questions, with the correct answers', 'Your timings, services, fees or price ranges, and what the agent must not promise', 'The point at which a person should take over', 'One person in your team to review chats in the first week'] },
      { h2: 'What if the agent gives a wrong answer?', text: 'An AI agent can make mistakes, so it should answer only from information you have approved. Keep fees, medical, legal and refund questions either fixed or with a person. Read the chats daily in the first week, correct the answers and add missing questions. Your team can take over any chat, and the full conversation stays visible to them.' },
      { h2: 'Which WhatsApp rules apply to automated replies?', note: true, text: 'WhatsApp allows businesses to use automation when replying within 24 hours of a customer’s last message, and asks for a clear way to reach a person. Outside those 24 hours, a business can send only approved message templates. These points are in the [WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/) (last updated 1 January 2026).' },
      { h2: 'Who it suits', text: '[Clinics](/industries/healthcare), [coaching centres](/industries/education), [real estate teams](/industries/real-estate), [gyms](/software/gym-management) and service businesses with many repeated enquiries. If you get a handful of enquiries a week, a spreadsheet and a phone may be enough.' },
    ],
    compare: {
      heading: 'WhatsApp Business app, chatbot or AI agent?',
      cols: ['Point', 'WhatsApp Business app', 'Menu chatbot', 'WhatsApp AI agent'],
      rows: [
        ['Who replies', 'A person, plus simple away messages', 'Fixed buttons and menus', 'The agent, with a person for hard questions'],
        ['Typed questions', 'Answered by your team', 'Often not understood', 'Answered from your business information'],
        ['Saves details to a CRM', 'By hand', 'If connected', 'Yes, when connected to your CRM'],
        ['Good for', 'A few chats a day', 'A short list of fixed questions', 'Many varied questions, also after hours'],
      ],
    },
    priceHeading: 'What decides the cost of a WhatsApp AI agent?',
    price: 'The cost of a WhatsApp AI agent depends on the number of chats, the number of question flows, and the integrations such as CRM or calendar. Meta’s message charges are separate; see [WhatsApp Business API pricing in India](/blog/whatsapp-business-api-pricing-india). AGENTiX gives you a quote in a free consultation.',
    faqs: [
      { q: 'What is the difference between a WhatsApp chatbot and a WhatsApp AI agent?', a: 'A basic chatbot follows fixed buttons and menus. An AI agent understands free-text questions, answers from your business information and decides when to pass the chat to a person.' },
      { q: 'Do I need the WhatsApp Business API?', a: 'For automated replies and campaigns at scale, yes. We help you set up the official WhatsApp Business API on your number.' },
      { q: 'Can customers still talk to a person?', a: 'Yes. Your team can take over any chat, and the agent can pass the chat when it is unsure.' },
      { q: 'Does it work in Hindi and Hinglish?', a: 'It can be set up for Hindi and English. Ask for a demo with your own sample questions.' },
      { q: 'Can it book appointments?', a: 'Yes. The agent can book slots through a connected calendar and send reminders using approved WhatsApp templates.' },
      { q: 'Will customers know they are talking to an AI agent?', a: 'We suggest saying so in the first message and offering a person when asked. Customers are more patient when they know who is replying.' },
      { q: 'How long does setup take?', a: 'It depends on your questions, number of flows and integrations. We give a time estimate after the free consultation.' },
      { q: 'What happens to the chat data?', a: 'Chats and lead details are stored in your account and stay yours.' },
    ],
    service: { name: 'WhatsApp AI Agent', description: 'AI agent that answers WhatsApp enquiries in Hindi and English, collects details and hands serious leads to your team.' },
    whatsappText: 'Hi AGENTiX, I want to know more about your WhatsApp AI agent.',
    related: { software: ['crm', 'ai-voice-agent'], industries: ['healthcare', 'education', 'real-estate'], locations: ['dwarka', 'west-delhi'], blog: ['whatsapp-crm-chatbot-or-ai-agent', 'whatsapp-business-api-pricing-india', 'how-to-choose-ai-automation-company-delhi'] },
  },

  'ai-voice-agent': {
    slug: 'ai-voice-agent',
    name: 'AI Voice Agent',
    meta: {
      title: 'AI Voice Agent & AI Receptionist, India | AGENTiX',
      description: 'AI voice agent and AI receptionist that answers and makes calls in Hindi and English, books appointments and passes leads to your team. Free demo.',
    },
    h1: 'AI Voice Agent and AI Receptionist for Business Calls in India',
    quickAnswer: 'An AI voice agent answers or makes phone calls in Hindi and English, asks a few set questions, books appointments or collects lead details and passes the call or a summary to your team. It is best for repeated, simple calls, not for sensitive or complicated ones.',
    sections: [
      { h2: 'What it does for incoming calls (AI receptionist)', text: 'When your team is busy or the office is closed, the agent answers, greets the caller, asks the questions you set, books an appointment or notes the details, and sends your team a summary.' },
      { h2: 'How does an AI voice agent work?', text: 'An AI voice agent turns the caller’s speech into text, works out what the caller wants, and speaks a reply based on the script and business information you approved. During the call it can check a calendar or note details. After the call it sends your team a summary, so someone can follow up in the [CRM](/software/crm).' },
      { h2: 'New leads: it calls them quickly', text: 'When a new enquiry comes in from your website or ads, the agent can call the lead soon after, ask a few questions and hand the details to your team. Keep a record of when and how the person enquired, because calling rules depend on it. The rules are explained below.' },
      { h2: 'Appointment booking', text: 'The agent can offer open slots from your calendar, book one for the caller and confirm it, so your front desk does not have to call back.' },
      { h2: 'What happens when the caller is confused', text: 'If the caller asks something the agent cannot handle, it transfers the call to your team or takes a message for a callback. A person can take over at any time.' },
      { h2: 'What does an AI voice agent not do?', text: 'An AI voice agent does not handle complaints, emergencies, medical advice, price negotiation or any call where a mistake is costly. These should go to a person. It can also mishear callers on a noisy line or with a weak signal, so it should repeat back important details such as date, time and phone number. It should not call bought or scraped lists.' },
      { h2: 'What do you need before setup?', bullets: ['The purpose of the call: answer, book, remind or qualify', 'The questions the agent should ask and the answers it may give', 'A phone number and telecom provider for the calls; we discuss this in the consultation', 'Your calendar, if it should book slots', 'A person who receives transferred calls and summaries', 'For outgoing calls, a record of each person’s enquiry or consent'] },
      { h2: 'Languages', text: 'It can be set up for Hindi and English. We confirm the languages for your use case during the demo.' },
      { h2: 'Which TRAI rules apply to automated calls in India?', note: true, text: 'TRAI, India’s telecom regulator, sets separate rules for calls that software starts without a person dialling, including calls with an artificial voice. A business must declare these calls to its telecom provider in advance.', bullets: [
        '**Declaration:** the business must also give the numbers it will use. TRAI says automated calls made without this declaration will be treated as unsolicited commercial communication ([TRAI, 18 September 2026](https://www.trai.gov.in/sites/default/files/2026-09/PR_No119of2026.pdf)).',
        '**Promotional calls:** the 140 number series is for promotional calls, which are checked against the customer’s DND preferences before delivery ([TRAI, 13 November 2026](https://www.trai.gov.in/sites/default/files/2026-11/PR_No158of2026.pdf)).',
        '**Service calls:** the 1600 series is for service and transactional calls from banking, financial services, insurance and government. The 1601 series, added on 10 August 2026, is for utilities, logistics and delivery (same TRAI note).',
        '**Calls after an enquiry:** commercial communication based on a customer’s enquiry is limited to seven days from that enquiry, which must be written or digital and kept as a record (TRAI, 18 September 2026).',
      ], after: 'This is general information, not legal advice. Confirm with your telecom provider or legal adviser how the rules apply to your calls. Our guide to [AI voice agent cost and rules in India](/blog/ai-voice-agent-cost-rules-india) covers this in more detail.' },
      { h2: 'What decides the cost of an AI voice agent?', text: 'The cost of an AI voice agent depends on call minutes, the number of call flows, the languages, the phone line and the systems it connects with, such as a calendar or CRM. Calling is billed on usage. AGENTiX gives you a quote in a free consultation.' },
    ],
    compare: {
      heading: 'Receptionist, IVR menu or AI voice agent?',
      cols: ['Point', 'Receptionist', 'IVR menu', 'AI voice agent'],
      rows: [
        ['How callers use it', 'Talk normally', 'Press keys', 'Talk normally'],
        ['After office hours', 'Needs a shift', 'Yes, menu only', 'Yes'],
        ['Books appointments', 'Yes', 'Usually no', 'Yes, with a connected calendar'],
        ['Sensitive calls', 'Best choice', 'Not suitable', 'Should transfer to a person'],
        ['Good for', 'Mixed and complex calls', 'Routing calls to departments', 'Repeated, simple calls'],
      ],
    },
    faqs: [
      { q: 'What is an AI receptionist?', a: 'Software that answers your business calls, asks set questions, books appointments and sends your team a summary.' },
      { q: 'Does it speak Hindi?', a: 'It can be set up for Hindi and English.' },
      { q: 'Can it call new leads?', a: 'Yes. It can call a new lead soon after the enquiry comes in and hand details to your team. TRAI rules on automated calls and customer enquiries apply, so keep a record of each enquiry.' },
      { q: 'Can it work with my existing phone number?', a: 'It depends on your telecom provider and the type of number. We check this in the consultation before you commit to anything.' },
      { q: 'Should I choose a voice agent or a WhatsApp agent?', a: 'Choose the channel your customers already use. If most enquiries are calls, start with voice. If most are messages, start with a WhatsApp AI agent. Both can pass details to the same CRM.' },
      { q: 'Can a person take over a call?', a: 'Yes. The agent can transfer to your team when needed.' },
      { q: 'Can I hear a demo?', a: 'Yes. Book a free demo at ai-agentix.com/book-a-demo.' },
    ],
    service: { name: 'AI Voice Agent and AI Receptionist', description: 'AI voice agent that answers and makes calls in Hindi and English, books appointments and passes leads to your team.' },
    whatsappText: 'Hi AGENTiX, I want to know more about your AI voice agent.',
    related: { software: ['whatsapp-ai-agent', 'crm'], industries: ['healthcare', 'real-estate', 'hospitality'], locations: ['dwarka', 'west-delhi'], blog: ['ai-voice-agent-cost-rules-india', 'whatsapp-crm-chatbot-or-ai-agent', 'how-to-choose-ai-automation-company-delhi'] },
  },

  'instagram-automation': {
    slug: 'instagram-automation',
    name: 'Instagram Automation',
    meta: {
      title: 'Instagram DM & Comment Automation for Business | AGENTiX',
      description: 'Reply to Instagram comments and DMs automatically and send every enquiry to your CRM. Set up by AGENTiX, Dwarka, Delhi. Book a free demo.',
    },
    h1: 'Instagram DM and Comment Automation for Business',
    quickAnswer: "Instagram automation for business means replying to comments and DMs with set answers, collecting the customer's details and sending the lead to your CRM or WhatsApp. It works inside Instagram's rules and uses Meta's tools.",
    sections: [
      { h2: 'Who it is for', text: 'Businesses that get enquiries from Reels, posts and ads on Instagram, and lose some of them because nobody replies in time.' },
      { h2: 'What it does', bullets: ['Replies when someone comments a keyword on your post or Reel', 'Sends the details they asked for in a DM', 'Asks for and saves their phone number', 'Pushes the lead to your CRM', 'Hands the chat to a person in your team'] },
      { h2: 'What it does not do', text: 'No fake followers and no mass cold DMs. It replies to people who commented on your posts or messaged you.' },
      { h2: 'What are Instagram’s limits on automatic replies?', note: true, text: 'Instagram allows one private message in reply to a comment, sent within 7 days of the comment. The conversation can continue only if the person answers, and then within a 24-hour window. Meta also asks for a way to reach a human agent. These limits are in Meta’s guides to [private replies](https://developers.facebook.com/documentation/business-messaging/instagram-messaging/features/private-replies) and [Instagram messaging](https://developers.facebook.com/documentation/business-messaging/instagram-messaging/overview) (checked 25 December 2026).' },
      { h2: 'What do you need before setup?', bullets: ['An Instagram professional account (business or creator), not a personal one', 'Admin access to the account and to any Facebook Page linked with it', 'The questions people ask most in comments and DMs', 'The link, price list or details you want to send', 'A person who takes over the chat when needed'] },
      { h2: 'How setup works', steps: ['We understand what people ask you on Instagram', 'We set the keywords, replies and questions with you', 'We connect your CRM or WhatsApp', 'We test it with you before it goes live'] },
    ],
    compare: {
      heading: 'Manual replies, saved replies or Instagram automation?',
      cols: ['Point', 'Manual replies', 'Saved replies in the app', 'Instagram automation'],
      rows: [
        ['Who sends it', 'Your team', 'Your team, with ready text', 'The system, with your approved text'],
        ['Comment to DM', 'One by one', 'One by one', 'Automatic for the keywords you set'],
        ['Lead saved to CRM', 'By hand', 'By hand', 'Automatic when connected'],
        ['Good for', 'A few comments a day', 'The same question many times', 'Reels, posts and ads that bring many comments'],
      ],
    },
    priceHeading: 'What decides the cost of Instagram automation?',
    price: 'The cost of Instagram automation depends on the number of accounts, keywords and reply flows, and on whether leads go to a [CRM](/software/crm) or a [WhatsApp AI agent](/software/whatsapp-ai-agent). AGENTiX gives you a quote in a free consultation.',
    faqs: [
      { q: 'What is Instagram DM automation?', a: "Automatic replies to messages and comments, plus capturing the customer's details." },
      { q: 'Is it safe for my account?', a: "We use Meta's tools and follow Instagram's rules. We do not use fake followers or mass cold DMs." },
      { q: 'Do I have to share my Instagram password?', a: 'Connect the account through Meta’s own login and permission screen. Do not give your password to any automation vendor.' },
      { q: 'Can it message people who never contacted me?', a: 'No. It replies to people who commented on your posts or messaged you. Cold DMs to strangers are not part of this service.' },
      { q: 'Can leads go to my CRM?', a: 'Yes. The name, question and phone number the customer shares can be saved in your CRM as a new lead.' },
      { q: 'Can a person reply too?', a: 'Yes. Your team can take over any chat.' },
      { q: 'How do I start?', a: 'Book a free demo at ai-agentix.com/book-a-demo.' },
    ],
    service: { name: 'Instagram DM and Comment Automation', description: 'Replies to Instagram comments and DMs, collects customer details and sends each enquiry to your CRM or WhatsApp.' },
    whatsappText: 'Hi AGENTiX, I want to know more about Instagram automation.',
    related: { software: ['crm', 'whatsapp-ai-agent'], industries: ['retail-ecommerce', 'education', 'real-estate'], locations: ['dwarka', 'west-delhi'], blog: ['stop-losing-leads-crm-ai-software', 'whatsapp-crm-chatbot-or-ai-agent'] },
  },

  'whatsapp-marketing': {
    slug: 'whatsapp-marketing',
    name: 'WhatsApp Marketing',
    meta: {
      title: 'WhatsApp Marketing Software (Official API), India | AGENTiX',
      description: 'Send approved WhatsApp templates to opted-in customers through the official API, with replies landing in your CRM. By AGENTiX, Dwarka, Delhi.',
    },
    h1: 'WhatsApp Marketing Through the Official API',
    quickAnswer: 'WhatsApp marketing sends Meta-approved message templates (offers, reminders, updates) to customers who agreed to hear from you, and tracks replies in your CRM. Meta charges per marketing message, so a good list matters more than a big list.',
    sections: [
      { h2: 'Do customers need to opt in first?', note: true, text: 'Yes. WhatsApp requires a business to have the customer’s opt-in permission before sending follow-up or promotional messages, and to respect every request to stop. The opt-in should say clearly that the person will receive messages and name your business. You can collect it on a form, at checkout or in a chat.', after: 'Sources: [WhatsApp Business Messaging Policy](https://whatsappbusiness.com/policy/) (last updated 1 January 2026) and [Meta’s opt-in guide](https://developers.facebook.com/docs/whatsapp/overview/getting-opt-in) (checked 25 December 2026). Meta also asks businesses to follow local law. This is general information, not legal advice.' },
      { h2: 'How does template approval work?', text: 'A template is a pre-written message that Meta can review, approve, pause or reject. A business needs an approved template to start a conversation, or to message a customer more than 24 hours after their last message. Clear wording, a real sample and one purpose per template help. We help you write templates, but Meta takes the decision.' },
      { h2: 'Will every customer receive the message?', text: 'No. WhatsApp may limit how many marketing messages one person receives from all businesses together, based on how that person engages with them. A message can therefore stay undelivered even when your number and template are fine ([Meta’s per-user limits](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/marketing-templates/per-user-limits), checked 25 December 2026). Smaller, relevant lists usually make more sense than repeat sends.' },
      { h2: 'What do you need before setup?', bullets: ['A customer list with a record of how each person agreed to messages', 'A phone number for the WhatsApp Business Platform', 'Your business details for Meta’s account setup', 'The offers, reminders or updates you want to send', 'A person or an [AI agent](/software/whatsapp-ai-agent) to answer the replies'] },
      { h2: 'What decides the cost?', text: 'Two costs apply: Meta’s charges and our package. Meta charges per delivered message, and the rate depends on the message category and the customer’s country ([Meta pricing](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing), checked 25 December 2026). Our guide to [WhatsApp Business API pricing in India](/blog/whatsapp-business-api-pricing-india) explains the categories. AGENTiX quotes its package in a free consultation.' },
      { h2: 'Replies in the CRM', text: 'When a customer replies to a campaign, the chat lands in your CRM, so your team can follow up from the same place.' },
      { h2: 'What we do not do', text: 'We do not send bulk messages to bought or scraped lists. We do not promise delivery, reply or sales figures, and we do not use unofficial tools that send from a normal WhatsApp account.' },
    ],
    compare: {
      heading: 'Broadcast list or official WhatsApp API campaign?',
      cols: ['Point', 'Broadcast list in the app', 'Official API campaign'],
      rows: [
        ['Sent from', 'A phone', 'Software connected to WhatsApp’s business platform'],
        ['Message approval', 'No template review', 'Approved templates'],
        ['Replies', 'On the phone', 'In the CRM, visible to the team'],
        ['Good for', 'A small list one person knows', 'Opted-in lists, campaigns and reminders'],
      ],
    },
    faqs: [
      { q: 'What is WhatsApp bulk marketing?', a: 'Sending the same approved message to many customers at once through the official WhatsApp Business API, instead of one by one from a phone.' },
      { q: 'Do I need customer permission?', a: 'Yes. WhatsApp requires that customers agree to receive your messages.' },
      { q: 'What are templates?', a: 'Pre-written messages that Meta reviews and approves before you can send them, such as an offer, a reminder or an update.' },
      { q: 'How are messages charged?', a: 'Meta charges per delivered message, and the rate depends on the message category and the customer’s country. Our own package price depends on your requirement.' },
      { q: 'Can my WhatsApp number get blocked?', a: 'Yes, WhatsApp can restrict a business that breaks its policy or gets poor feedback from customers. Send only to people who opted in, keep messages relevant and honour every request to stop.' },
      { q: 'How can customers stop the messages?', a: 'Give a simple way to stop, such as a reply word or a button, and remove the person from the list. WhatsApp requires businesses to respect opt-out requests.' },
      { q: 'Where do replies go?', a: 'Into your CRM, so your team can reply and follow up.' },
    ],
    service: { name: 'WhatsApp Marketing (Official API)', description: 'Approved WhatsApp template campaigns to opted-in customers through the official API, with replies tracked in your CRM.' },
    whatsappText: 'Hi AGENTiX, I want to know more about WhatsApp marketing.',
    related: { software: ['crm', 'whatsapp-ai-agent'], industries: ['retail-ecommerce', 'education', 'healthcare'], locations: ['dwarka', 'west-delhi'], blog: ['whatsapp-business-api-pricing-india', 'best-whatsapp-crm-india', 'whatsapp-crm-chatbot-or-ai-agent'] },
  },

  'hospital-management': {
    slug: 'hospital-management',
    name: 'Hospital Management Software',
    meta: {
      title: 'Hospital & Clinic Management Software | AGENTiX',
      description: 'We build hospital and clinic software for OPD, patient records, appointments, pharmacy and billing. Serving all India.',
    },
    h1: 'Hospital and Clinic Management Software',
    quickAnswer: 'Hospital management software connects registration, appointments, OPD, patient records, pharmacy and billing, so each desk works from the same patient record. AGENTiX builds it around how your hospital or clinic works, from a single-doctor clinic to a multi-department hospital.',
    sections: [
      { h2: 'Which modules can a hospital system include?', bullets: ['**Front desk:** registration, appointments and the OPD queue', '**Clinical:** vitals, consultation notes and prescriptions', '**Pharmacy:** medicines issued against a prescription', '**Billing:** charges, receipts and pending payments', '**Reports:** patients seen, collections and pending items, by department or doctor', '**Patient messages:** appointment reminders on WhatsApp, if included in the scope'], after: 'AGENTiX has built a working prototype of an OPD system that follows a patient from registration to pharmacy, with a visit tracker in English and Hindi. Ask to see it in a demo.' },
      { h2: 'What does a small clinic need, and what can wait?', text: 'A small clinic usually needs appointments, a patient record, prescriptions and billing first. Pharmacy stock, department-wise reports and multiple role logins matter more as the number of doctors and desks grows. Starting with fewer modules is easier for staff to learn. If missed calls and messages are the main problem, begin with a [WhatsApp AI agent](/software/whatsapp-ai-agent) for appointments.' },
      { h2: 'Can it connect with ABHA and ABDM?', text: 'ABDM integration is a separate piece of work, not a default feature. India’s Ayushman Bharat Digital Mission lists its own steps for software: creating and verifying ABHA numbers, linking health records, exchanging records with consent, and registering facilities and professionals ([ABDM developer documentation](https://docs.abdm.gov.in/docs/hiecm/v3/getting-started/build-with-ai), checked 25 December 2026). Tell us at the start if you need it, so it is scoped properly.' },
      { h2: 'What do you need before setup?', bullets: ['A list of departments, desks and doctors', 'The forms, registers and bill formats you use now', 'Your service and medicine price list', 'Who may see, edit or delete each type of record', 'Old patient data in Excel or another export, if it should be moved'] },
      { h2: 'What does hospital software not do?', text: 'Hospital management software does not diagnose, prescribe or replace a doctor’s judgement. It keeps records, queues and bills in order. It also does not work well if only one desk uses it: reception, doctors, pharmacy and billing all need training and a clear rule on when to enter data.' },
    ],
    compare: {
      heading: 'Registers, clinic software or a custom hospital system?',
      cols: ['Option', 'Good for', 'Not good for'],
      rows: [
        ['Registers and Excel', 'A single doctor with few patients a day', 'Searching old records, sharing between desks'],
        ['Ready clinic software', 'Standard appointments, prescriptions and billing', 'Unusual workflows or many departments'],
        ['Custom hospital system', 'Your own departments, roles, formats and reports', 'A very small clinic that needs to start at once'],
      ],
    },
    priceHeading: 'What decides the cost of hospital management software?',
    price: 'The cost of hospital management software depends on the number of modules, departments, users and branches, the old data to be moved, and integrations such as lab machines, payment or ABDM. AGENTiX gives you a quote after understanding your workflow in a free consultation.',
    faqs: [
      { q: 'Is it for small clinics too?', a: 'Yes, scope is adjusted to your size.' },
      { q: 'Can patients get reminders?', a: 'Reminders can be included in the scope.' },
      { q: 'How is patient data protected?', a: 'Access controls and data terms are agreed before the build. Decide who can see, edit and export records, where data is hosted and how backups are taken.' },
      { q: 'What is the difference between an EMR and hospital management software?', a: 'An EMR holds the patient’s medical record, such as notes and prescriptions. Hospital management software is wider: it also covers registration, queues, pharmacy, billing and reports. Many hospital systems include an EMR.' },
      { q: 'Can doctors use it on a phone or tablet?', a: 'It can be designed for phones and tablets. Tell us which devices each desk uses so the screens are built for them.' },
    ],
    service: { name: 'Hospital and Clinic Management Software', description: 'Software connecting registration, appointments, OPD, patient records, pharmacy and billing for hospitals and clinics.' },
    whatsappText: 'Hi AGENTiX, I want to know about hospital management software.',
    related: { software: ['custom-software-development', 'whatsapp-ai-agent'], industries: ['healthcare'], locations: ['dwarka', 'west-delhi'], blog: ['how-to-choose-ai-automation-company-delhi'] },
  },

  'property-management': {
    slug: 'property-management',
    name: 'Property & Hotel Management Software',
    meta: {
      title: 'Property & Hotel Management Software | AGENTiX',
      description: 'Reservations, billing, housekeeping and owner access for serviced apartments and hospitality businesses. Book a demo.',
    },
    h1: 'Property and Hotel Management Software',
    quickAnswer: 'A property management system (PMS) is the software a hotel or serviced apartment uses to run reservations, check-in, billing and housekeeping from one place. AGENTiX builds property management software for serviced apartments, hotels and operators in India, including a separate view for property owners.',
    sections: [
      { h2: 'What can hotel and property software include?', bullets: ['**Reservations:** bookings and room availability on one calendar', '**Front desk:** check-in, check-out and guest details', '**Billing:** guest folios and GST invoices', '**Housekeeping and maintenance:** room status and staff tasks', '**Booking channels:** online travel sites, where a connection is available', '**Owner portal:** each owner sees only their own property'], after: 'These modules are not only on paper. AGENTiX has a live multi-property platform for a serviced-apartment group that covers reservations, billing, housekeeping, payroll, booking channels and an owner portal. See [our project work](/case-studies).' },
      { h2: 'How are serviced apartments different from hotels?', text: 'Serviced apartments often have longer stays, units owned by different people and monthly settlements with owners. A hotel system built for one-night stays may not handle this well. Software for serviced apartments should support long-stay billing, unit-wise income and expenses, and a login where each owner sees only their own units. Tell us your stay pattern first, because it changes the design.' },
      { h2: 'What do you need before setup?', bullets: ['A list of properties, room or unit types and rates', 'Your invoice format, GST details and cancellation rules', 'The booking sites and payment methods you use', 'Staff roles, such as front desk, housekeeping and accounts', 'Owner sharing terms, if you manage units for others'] },
      { h2: 'What does property software not do?', text: 'Property software does not bring bookings by itself. It keeps rooms, bills and tasks in order so fewer things are missed. Connections to booking sites also depend on what each site allows, so we check them before promising anything. To answer guest questions on WhatsApp, add a [WhatsApp AI agent](/software/whatsapp-ai-agent); read more on our [hospitality page](/industries/hospitality).' },
    ],
    compare: {
      heading: 'Excel, a ready hotel PMS or custom property software?',
      cols: ['Option', 'Good for', 'Not good for'],
      rows: [
        ['Excel and registers', 'A few rooms with one person in charge', 'Several booking sources or shared access'],
        ['Ready hotel PMS', 'Standard hotels with short stays', 'Owner settlements and unusual billing'],
        ['Custom property software', 'Multiple properties, long stays, owner portals', 'A single small property that must start at once'],
      ],
    },
    priceHeading: 'What decides the cost of property management software?',
    price: 'The cost of property management software depends on the number of properties and units, the modules, the booking channels to connect, and whether owners need their own login. AGENTiX gives you a quote after understanding your operations in a free consultation.',
    faqs: [
      { q: 'Can multiple properties be managed?', a: 'Yes, it can be set up for multiple properties.' },
      { q: 'Can owners get their own view?', a: 'An owner portal can be included.' },
      { q: 'Can it be customised?', a: 'Yes. Screens, roles, invoice formats and reports can be changed according to your operations.' },
      { q: 'What is a channel manager?', a: 'A channel manager updates room availability and rates across booking websites, so the same room is not sold twice. It can be part of a property management system or a separate tool connected to it.' },
      { q: 'Is this for housing societies or rent collection?', a: 'This page is about hotels, serviced apartments and property operators. For a housing society or a rent collection process, ask us about custom software.' },
    ],
    service: { name: 'Property and Hotel Management Software', description: 'Reservations, billing, housekeeping, staff tasks and owner access for serviced apartments and hospitality businesses.' },
    whatsappText: 'Hi AGENTiX, I want to know about property management software.',
    related: { software: ['crm', 'custom-software-development'], industries: ['hospitality', 'real-estate'], locations: ['dwarka'], blog: ['how-to-choose-ai-automation-company-delhi'] },
  },

  'gym-management': {
    slug: 'gym-management',
    name: 'Gym Management Software',
    meta: {
      title: 'Gym Management Software & CRM | AGENTiX',
      description: 'Memberships, renewals, WhatsApp reminders, check-ins and leads in one gym management system. Book a free demo.',
    },
    h1: 'Gym Management Software',
    quickAnswer: 'Gym management software keeps members, fees, renewals, check-ins and new enquiries in one system, so the front desk can see who is due today. AGENTiX builds gym software for Indian gyms that works on a phone and sends renewal reminders on WhatsApp.',
    sections: [
      { h2: 'What can gym software do every day?', bullets: ['Show memberships that end today, this week or are already overdue', 'Record payments and renewals', 'Send renewal reminders on WhatsApp with approved templates', 'Track check-ins, so you can see who has stopped coming', 'Follow up new enquiries and trial visits until they join or say no'], after: 'AGENTiX has a live gym CRM running at a neighbourhood gym. It is Hindi-first, made for a phone, renews a membership in three taps, sends WhatsApp reminders and has a face-recognition check-in kiosk. See [our project work](/case-studies).' },
      { h2: 'Which check-in method should a gym choose?', text: 'A gym can record check-ins by a front-desk entry, a QR code, a card, a fingerprint device or a face-recognition kiosk. Front-desk entry costs the least but depends on staff. Devices save time at busy hours but need hardware and support. Fingerprints and face data are personal, so ask members for consent and keep another check-in option for those who refuse.' },
      { h2: 'What do you need before setup?', bullets: ['Your member list with phone numbers, plan and expiry date', 'Plans, fees, discounts and freeze rules', 'How you take payments today, such as cash, UPI or card', 'Any biometric device you already own, with its model number', 'Members’ permission to receive WhatsApp messages'] },
      { h2: 'What does gym software not do?', text: 'Gym software does not make members renew. It tells you in time who is due and who has stopped coming, and your team still has to talk to them. It also cannot correct a wrong expiry date, so clean your member list before it is imported. To answer fee and timing questions automatically, add a [WhatsApp AI agent](/software/whatsapp-ai-agent).' },
    ],
    compare: {
      heading: 'Register, Excel or gym management software?',
      cols: ['Point', 'Register', 'Excel', 'Gym software'],
      rows: [
        ['Finding who is due', 'Page by page', 'By filter, if updated', 'Shown daily'],
        ['Renewal reminders', 'By phone, from memory', 'By hand', 'On WhatsApp, automatic'],
        ['Check-ins', 'Signature', 'Rarely tracked', 'Recorded per member'],
        ['New enquiries', 'Often on loose paper', 'Separate sheet', 'In the same system'],
      ],
    },
    priceHeading: 'What decides the cost of gym management software?',
    price: 'The cost of gym management software depends on the number of branches and staff logins, the check-in method and its hardware, and any custom reports. WhatsApp message charges from Meta are separate. AGENTiX gives you a quote in a free consultation.',
    faqs: [
      { q: 'Can it track new enquiries?', a: 'Yes, leads can be managed in the same system.' },
      { q: 'Is it easy to use on a phone?', a: 'It can be designed for mobile-first use.' },
      { q: 'Can it be customised for my gym?', a: 'Yes. Plans, reminder timings, staff roles and reports can be set up for your gym.' },
      { q: 'Can it manage more than one branch?', a: 'It can be set up for multiple branches. Tell us whether members may use all branches, because this affects plans and check-ins.' },
      { q: 'Can I import my member list from Excel?', a: 'Yes, if it has names, phone numbers, plans and expiry dates. We check the list with you before the import.' },
      { q: 'Can the screens be in Hindi?', a: 'Yes. The gym CRM we built for a neighbourhood gym is Hindi-first. Hindi and English can both be planned.' },
    ],
    service: { name: 'Gym Management Software', description: 'Members, renewals, payments, check-ins, WhatsApp reminders and lead follow-up in one system.' },
    whatsappText: 'Hi AGENTiX, I want to know about gym management software.',
    related: { software: ['crm', 'whatsapp-ai-agent'], industries: [], locations: ['west-delhi', 'dwarka'], blog: ['stop-losing-leads-crm-ai-software'] },
  },
}

// Add the shared breadcrumb + path to each entry.
for (const p of Object.values(SOFTWARE_PAGES)) {
  p.path = `/software/${p.slug}`
  p.breadcrumb = [HOME, { name: p.name, path: p.path }]
}

export const SOFTWARE_LIST = Object.values(SOFTWARE_PAGES)
export const getSoftwarePage = (slug) => (Object.prototype.hasOwnProperty.call(SOFTWARE_PAGES, slug) ? SOFTWARE_PAGES[slug] : undefined)

// /software hub page.
export const softwareIndex = {
  path: '/software',
  meta: {
    title: 'Software for Your Business | AGENTiX',
    description: 'CRM, WhatsApp and voice AI agents, and custom software for hospitals, hotels, gyms and more. Subscription or one-time projects from Dwarka, Delhi.',
  },
  h1: 'Software and AI Agents Built Around Your Business',
  intro: 'Choose a ready subscription or a custom build. Each page below explains what the software does and how to get started.',
  // "Which AGENTiX software fits which problem?" table. need = plain text, slug = software page.
  chooser: {
    heading: 'Which software solves which problem?',
    text: 'AGENTiX sells two kinds of software: ready products for enquiries and follow-ups, set up on a subscription, and management systems built around one business. Start with the problem that costs you the most customers or time, not with the longest feature list.',
    cols: ['Your problem', 'Where to start'],
    rows: [
      { need: 'Leads sit in Excel, phones and chats, and follow-ups get missed', slug: 'crm' },
      { need: 'The same WhatsApp questions arrive all day and after hours', slug: 'whatsapp-ai-agent' },
      { need: 'Calls are missed when the team is busy or the office is closed', slug: 'ai-voice-agent' },
      { need: 'Comments and DMs on Instagram do not get a reply in time', slug: 'instagram-automation' },
      { need: 'You want to send offers or reminders to customers who agreed', slug: 'whatsapp-marketing' },
      { need: 'OPD, records, pharmacy and billing do not talk to each other', slug: 'hospital-management' },
      { need: 'Bookings, housekeeping and owner accounts are in separate places', slug: 'property-management' },
      { need: 'Membership renewals and check-ins are tracked by hand', slug: 'gym-management' },
      { need: 'No ready tool matches your process', slug: 'custom-software-development' },
    ],
    after: 'Not sure what to buy first? Read [WhatsApp CRM, chatbot or AI agent](/blog/whatsapp-crm-chatbot-or-ai-agent) or [how to choose an AI automation company in Delhi](/blog/how-to-choose-ai-automation-company-delhi).',
  },
  breadcrumb: [HOME, { name: 'Software', path: '/software' }],
}
