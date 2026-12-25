import {
  ChatScene, LeadCard, PipelineScene, CallScene, CalendarScene, InvoiceScene, DashboardScene,
  InstagramScene, CampaignScene, RecordScene, DocumentScene, FlowScene, ScreenFrame,
} from '../scenes'
import { cn } from '../../lib/cn'

const KINDS = {
  chat: ChatScene, lead: LeadCard, pipeline: PipelineScene, call: CallScene, calendar: CalendarScene, invoice: InvoiceScene, dashboard: DashboardScene,
  instagram: InstagramScene, campaign: CampaignScene, record: RecordScene, document: DocumentScene, screen: ScreenFrame,
}

/** Draws a scene from plain data: { k: 'chat' | ... | 'flow' | 'screen', ...props of that scene }. `max` limits its width in px (scenes: from 1024px up; screenshots: always). */
export default function Scene({ spec, className }) {
  if (!spec) return null
  const { k, max, ...props } = spec
  const C = KINDS[k]
  const el = k === 'flow' ? <FlowScene {...props} items={props.items.map((s, i) => <Scene key={i} spec={s} />)} /> : <C {...props} />
  if (!max && !className) return el
  return <div className={cn(className, max && (k === 'screen' ? 'max-w-[var(--mx)]' : 'lg:max-w-[var(--mx)]'))} style={max ? { '--mx': `${max}px` } : undefined}>{el}</div>
}
