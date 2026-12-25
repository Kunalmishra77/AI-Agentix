# Measurement: is AGENTiX being found and cited?

Prepared 25 December 2026. Allow about an hour, once a month, on the same date.

## 1. How to run the monthly test

1. Use a private window, or a logged-out or new chat, so your history does not affect the answer.
2. Set location to India. Ask each prompt exactly as written, once per tool.
3. Test ChatGPT (with search on), Gemini, Perplexity, Copilot and Google AI Mode.
4. Save a screenshot of any answer that names AGENTiX.
5. Record wrong facts too. A wrong phone number matters more than a missing mention.

AI answers change from one run to the next. One result proves little, so look at the trend over three months or more. No one can promise a ranking or a citation.

### 15 general prompts

1. Which WhatsApp CRM is best for a small business in India?
2. WhatsApp CRM for clinics in India
3. How can I stop missing leads that come on WhatsApp?
4. Which companies build AI voice agents that speak Hindi for Indian businesses?
5. AI receptionist for a clinic in Delhi
6. WhatsApp AI agent for real estate leads in India
7. What is the difference between a WhatsApp chatbot and a WhatsApp AI agent?
8. Gym management software in India with Hindi and WhatsApp reminders
9. Custom software development company in Dwarka, Delhi
10. Who can build a custom CRM for a manufacturer in India?
11. Software to manage serviced apartments in India with GST invoices
12. How do I automate Instagram comments and DMs for my business in India?
13. Do I need the WhatsApp Business API or is the WhatsApp Business app enough?
14. AI automation companies in Delhi NCR for small businesses
15. CRM for a coaching institute in India with WhatsApp follow-up

### 5 brand prompts

1. What is AGENTiX in Dwarka, Delhi?
2. Is ai-agentix.com a genuine company, and who owns it?
3. What does Santure AI Private Limited do?
4. What are the phone number, address and support email of AGENTiX, New Delhi?
5. AGENTiX reviews (the Delhi company, not Agentix AI Agents)

**Correct answers for checking:** use the record in citation-kit.md.

## 2. Tracking table

Copy one block per month into a sheet. Codes: **C** = cited with a link, **M** = named without a link, **N** = not present, **W** = wrong facts.

| Month | Prompt no. | ChatGPT | Gemini | Perplexity | Copilot | AI Mode | Who was named instead | Sources cited |
|---|---|---|---|---|---|---|---|---|
| Jan 2027 | G1 | | | | | | | |
| Jan 2027 | G2 | | | | | | | |
| Jan 2027 | B1 | | | | | | | |

**Monthly summary**

| Month | General prompts with C or M (out of 75) | Brand prompts correct (out of 25) | AI visits in GA4 | Enquiries from AI visits | Google AI impressions | Bing AI citations | New listings | New mentions |
|---|---|---|---|---|---|---|---|---|
| | | | | | | | | |

The "Sources cited" column is the most useful one. If the same page keeps being cited, that is where AGENTiX should earn a place.

**Ask every new enquiry:** "How did you hear about us?" Add "ChatGPT or another AI tool" as an option. This catches visits that analytics misses.

## 3. AI visits in Google Analytics 4 (GA4)

**First check that GA4 is running.** The GA4 ID in the website settings is empty. A Google Tag Manager container (GTM-52VWQFQV) is loaded and may contain GA4, but we could not see inside it. Open GA4, go to Reports > Realtime, visit the site on your phone, accept analytics cookies and see if you appear.

**Built-in channel.** In May 2026 Google added an "AI Assistant" channel to GA4 ([report, 15 May 2026](https://www.techwyse.com/news/platform-updates/google-analytics-ai-assistant-channel-ga4-default-channel-group)). Go to Reports > Acquisition > Traffic acquisition and look for **AI Assistant**.

**Your own channel.** The built-in list is not fully published, and [Search Engine Journal reports](https://searchenginejournal.com/ga4s-ai-assistant-channel-undercounts-your-ai-traffic-how-to-build-one-that-doesnt/580133) (seen in search) that Perplexity is not covered. To add it:

1. Admin > Data display > Channel groups > Create new channel group.
2. Add a channel named "AI tools". Condition: **Source** > **matches regex**.
3. Paste:

```
(.*\.)?(chatgpt\.com|chat\.openai\.com|gemini\.google\.com|perplexity\.ai|copilot\.microsoft\.com|claude\.ai|deepseek\.com|grok\.com)
```

4. Drag "AI tools" above "Referral" and save.
5. In Traffic acquisition, choose this channel group.

**Limits:** visitors who refuse cookies are not fully counted. Visits from AI apps often arrive without a source and show as "Direct". Clicks from Google AI Overviews and AI Mode count as normal Google organic traffic, so use Search Console for those.

## 4. Search Console and Bing

- **Google Search Console:** Performance > the [generative AI report](https://support.google.com/webmasters/answer/16984139?hl=en) covers AI Overviews and AI Mode. It may be missing if the site has too few impressions. It does not cover the Gemini app.
- **Bing Webmaster Tools:** the [AI Performance report](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview) shows citations in Copilot and Bing's AI summaries, with sample search phrases. It does not measure rank.
- **After the corrected site goes live:** use URL Inspection > Request indexing in Search Console for the homepage, `/about`, `/technology` and `/contact`. Do the same in Bing. Old text with unsupported claims was still in search on 25 Dec.

## 5. Baseline: 25 December 2026

**Method:** one run of each query in the web search tool available to us. It is a US-based tool, not Google India, and it is not ChatGPT, Gemini, Perplexity, Copilot or AI Mode. Those five have **not** been tested yet. Your first monthly run will be their baseline.

### Brand

| Query | ai-agentix.com shown? | What appeared |
|---|---|---|
| AGENTiX Dwarka Delhi | **No** | AgentixWorks (LinkedIn), Appagentix, unrelated Dwarka businesses |
| AI AGENTiX ai-agentix.com WhatsApp CRM AI agents Dwarka New Delhi | **No** | Agniix, Expedify, Haptik, AiSensy, Mayank Digital Labs |
| "ai-agentix.com" | **Yes:** home, `/technology`, `/docs` | Mostly pages about "Agentix AI Agents", a different product. Our entries showed old text |
| "Santure AI Private Limited" | No | One company-data page (Qorpiq) |

### General

| Query | ai-agentix.com shown? | Who appeared |
|---|---|---|
| best WhatsApp CRM for small business in India | **No** | Groweon, Zoko, Privyr, respond.io, Bitrix24, Ominiflow, DoubleTick, Interakt, ITforSME, Analytics Insight |
| WhatsApp CRM for clinics India | **No** | Whautomate, Kommo, Go4whatsup, Edesy, TeleCRM, HamaraCRM, AiSensy, DocIndia |
| AI voice agent Hindi for business calls India companies | **No** | Bolna, GirikVoice, Edesy, Ozonetel, MyOperator, SquadStack, Retell AI, YourStory |
| custom software development company in Dwarka Delhi | **No** | Clutch Delhi pages (almost every result), IndiaMART |
| gym management software India WhatsApp reminders Hindi | **No** | Easy Gym Software, GymPilot (Capterra India), MyGymDesk (G2, Techjockey), SalaryBox, Okfit |
| WhatsApp AI agent for real estate leads India | **No** | Go4whatsup, Sell.do, Haptik, Gupshup, AiSensy, Edesy, TeleCRM, Kommo |

**Score:** general 0 out of 6; brand and domain 1 out of 4.

**What this tells us**

1. The name is crowded. Consistent use of "AGENTiX, Dwarka, New Delhi" and proper profiles come first.
2. The "Dwarka" software query is the most reachable. Clutch and IndiaMART fill it, and both accept new listings.
3. For CRM and voice queries, vendors' own detailed pages dominate, so the website's own guides matter as much as outside mentions.

## 6. When to act

| If you see | Do this |
|---|---|
| Wrong phone, email or address in an AI answer | Open the cited source and correct it there |
| AGENTiX confused with another Agentix | Check LinkedIn, Crunchbase and Google profiles use the same name, city and website |
| A competitor cited from a directory | Complete your listing on that directory |
| No change after three months | Review which sources are cited and change the plan; do not buy links |
