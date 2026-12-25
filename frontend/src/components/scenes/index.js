/**
 * SCENE KIT: product screens drawn in HTML/CSS/SVG. They replace the stock photos.
 *
 *   import { SceneStage, FlowScene, ChatScene, LeadCard, CallScene } from '../scenes'
 *
 *   <SceneStage tone="dark">
 *     <FlowScene label="A WhatsApp enquiry is saved as a lead, then the AI agent calls to confirm the visit"
 *       items={[<ChatScene />, <LeadCard active />, <CallScene />]} />
 *   </SceneStage>
 *
 * Every scene fills the width it is given (good from 280 to 900px; put a max-width on the wrapper) and scales its own type.
 * Every scene takes: tone 'dark'|'light' (default: from SceneStage/FlowScene, else dark), className,
 *   label (what a screen reader hears; always write one for your page), active (orange edge, at most one per view),
 *   note (footer text, not in ChatScene), sample ('Sample data' mark; keep it, FlowScene shows it once for all its cards).
 * All inner text is hidden from assistive tech and search snippets: say the important things in real page text.
 * Icon names: whatsapp instagram call website lead calendar invoice chart document list campaign pipeline, or any lucide icon component.
 * Chip kinds: hot (orange) ok (green) warn (amber) info (blue) muted.
 *
 * ChatScene       customer, status, day, messages [{ from: 'customer'|'agent', text, time }], typing 'agent'|'customer', handover { to, note }
 *   <ChatScene customer="Neha Verma" typing="agent" messages={[{ from: 'customer', text: 'Root canal ka kitna lagega?', time: '6:02' }]} />
 * LeadCard        title, name, heat 'hot'|'warm'|'cold', need, source 'whatsapp'|'call'|'instagram'|'website', fields [{ label, value }], next
 *   <LeadCard name="Neha Verma" heat="warm" need="Root canal" fields={[{ label: 'Prefers', value: 'Evening' }]} next="Visit, Mon 6 pm" />
 * PipelineScene   title, icon, end, columns [{ title, count, cards: [{ name, need, source, moved }] }]; one card with moved: true, not in the first column
 *   <PipelineScene title="Admissions" columns={[{ title: 'Enquiry', cards: [{ name: 'Aarav', need: 'Class 6', source: 'call' }] }, { title: 'Visit', cards: [{ name: 'Isha', need: 'Class 9', source: 'whatsapp', moved: true }] }]} />
 * CallScene       title, sub, time, lines [{ who: 'ai' or a short first name, text }] (2 to 4), played 0..1, result
 *   <CallScene sub="Calling Aarav Jain" lines={[{ who: 'ai', text: 'Namaste, demo class kal 5 baje theek hai?' }, { who: 'Aarav', text: 'Haan ji.' }]} result="Demo class booked" />
 * CalendarScene   title, sub, days [['Mon', 4], ...] (up to 7), day (selected index), slots [{ time, by, booked }] (multiples of 3), chip, free
 *   <CalendarScene title="Dr Mehta" slots={[{ time: '5:00', by: 'Dev S.' }, { time: '5:30', by: 'Neha V.', booked: true }, { time: '6:00' }]} />
 * InvoiceScene    number, customer, items [{ name, qty, rate }], gst 18, igst false, status 'due'|'overdue'|'paid', due, reminder (null hides), reminderTime
 *   <InvoiceScene items={[{ name: 'Steel rod 12 mm', qty: 40, rate: 620 }]} status="overdue" due="Was due 2 January" />     (tax and total are worked out)
 * DashboardScene  title, sub, figures [{ value, label }] (4 is best), chart { title, data: [['Mon', 31], ...] } or null; last bar is today: keep it equal to its figure
 *   <DashboardScene figures={[{ value: '18', label: 'Orders today' }, { value: '₹42,300', label: 'Collected' }]} chart={null} />
 * InstagramScene  handle, caption, post (short text drawn as the post picture; leave out for the kurta), commenter, comment, reply, messages (as ChatScene, no time)
 *   <InstagramScene handle="your.gym" post="New year batch" caption="Comment JOIN for timings." comment="JOIN" messages={[{ from: 'agent', text: 'Hi! Morning or evening batch?' }]} />
 * CampaignScene   title, sub, status, message, button, sent, delivered, read, replied (percentages are worked out)
 *   <CampaignScene title="Renewal reminder" message="Your membership ends on 15 January." button="Renew now" sent={200} delivered={194} read={150} replied={31} />
 * RecordScene     title, sub, icon, end, columns [{ key, label, width, align, wide }], rows, highlight (row index, -1 for none)
 *                 cell = text | { text, sub, avatar } | { chip, text }; wide: true hides the column below 520px; width = '1.5fr' or '6em'
 *   <RecordScene title="Renewals this week" sub="Members" highlight={0}
 *     columns={[{ key: 'm', label: 'Member' }, { key: 'plan', label: 'Plan', wide: true }, { key: 's', label: 'Status', width: '8em', align: 'right' }]}
 *     rows={[{ m: { text: 'Karan Joshi', sub: 'Ends 9 January', avatar: true }, plan: '6 months', s: { chip: 'hot', text: 'Reminder sent' } }]} />
 * DocumentScene   title, sub, issuer, issuerField (null = not read), kind, status, lines [{ label, value, field, read }]; a line with `field` is read into the list
 *   <DocumentScene title="Admission form" issuer="Admission form" issuerField={null} kind="Class 6" lines={[{ label: 'Student', value: 'Aarav Jain', field: 'Student' }]} />
 * FlowScene       items (2 or 3 scenes), label, caption, widths [1, 1.2] (fr, side by side only), phoneCount (show only the first n on phones)
 *                 2: side by side from 620px. 3: from 920px; 620 to 919 two up and one across; below that stacked.
 *   <FlowScene items={[<InstagramScene />, <PipelineScene />]} phoneCount={1} />
 * SceneStage      tone, rounded (false for full-bleed bands), className. Use one tone per band; children inherit it.
 *   <SceneStage tone="light"><LeadCard /></SceneStage>
 * ScreenFrame     name (file in public/images/work, no extension) or src + width + height, alt (required), caption, kind 'browser'|'phone', eager. Real screenshots only.
 *   <ScreenFrame name="voicecrm-dashboard" alt="Voice CRM dashboard with calls per day" caption="Voice CRM, demo data" />
 */
export { default as ChatScene } from './ChatScene'
export { default as LeadCard } from './LeadCard'
export { default as PipelineScene } from './PipelineScene'
export { default as CallScene } from './CallScene'
export { default as CalendarScene } from './CalendarScene'
export { default as InvoiceScene } from './InvoiceScene'
export { default as DashboardScene } from './DashboardScene'
export { default as InstagramScene } from './InstagramScene'
export { default as CampaignScene } from './CampaignScene'
export { default as RecordScene } from './RecordScene'
export { default as DocumentScene } from './DocumentScene'
export { default as FlowScene } from './FlowScene'
export { default as SceneStage } from './SceneStage'
export { default as ScreenFrame } from './ScreenFrame'
