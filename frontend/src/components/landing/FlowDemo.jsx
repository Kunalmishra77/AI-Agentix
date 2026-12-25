import { useState } from 'react'
import { demos } from '../../data/landing'
import { SceneStage, FlowScene, ChatScene, LeadCard, CallScene, CalendarScene, RecordScene } from '../scenes'
import { track } from '../../lib/analytics'
import { tabKeyHandler } from '../../lib/tabKeys'
import { cn } from '../../lib/cn'

/** "Pick your business": one sample message followed from the chat to the saved lead to the booking. */
export default function FlowDemo() {
  const [tab, setTab] = useState(0)
  const d = demos[tab]
  const choose = (i) => { setTab(i); track('lp_demo_tab', { industry: demos[i].id }) }
  const last = d.calendar ? <CalendarScene {...d.calendar} /> : d.record ? <RecordScene {...d.record} /> : <CallScene {...d.call} />

  return (
    <>
      <div role="tablist" aria-label="Choose your business" onKeyDown={tabKeyHandler(demos.length, tab, choose, 'demo')} className="grid grid-cols-4 border-b border-[#D3D9E3] sm:flex sm:gap-8">
        {demos.map((x, i) => (
          <button key={x.id} id={`demo-tab-${i}`} type="button" role="tab" aria-selected={i === tab} aria-controls="demo-panel" tabIndex={i === tab ? 0 : -1} onClick={() => choose(i)}
            className={cn('-mb-px min-h-[48px] whitespace-nowrap border-b-2 text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent sm:px-1 sm:text-base',
              i === tab ? 'border-accent text-heading' : 'border-transparent text-body hover:text-heading')}>
            {x.label}
          </button>
        ))}
      </div>
      <div id="demo-panel" role="tabpanel" aria-labelledby={`demo-tab-${tab}`} className="mt-8 lg:mt-10">
        <SceneStage tone="light" rounded={false} className="!bg-transparent !p-0">
          <FlowScene key={d.id} label={`${d.aria}, sample data`} phoneCount={2} items={[<ChatScene key="c" {...d.chat} />, <LeadCard key="l" active {...d.lead} />, last]} />
        </SceneStage>
      </div>
    </>
  )
}
