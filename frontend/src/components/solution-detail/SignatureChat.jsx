import { useState } from 'react'
import { Check, RotateCcw } from 'lucide-react'
import Section from '../common/Section'
import { ChatScene, SceneStage } from '../scenes'

/** Scripted handover: the chat plays once in view and again on Replay. signature = { heading, body, note, customer, messages, handover, outcomes } */
export default function SignatureChat({ signature: s }) {
  const [run, setRun] = useState(0)
  return (
    <Section tone="night" full className="!py-0">
      <SceneStage rounded={false} className="!px-0 !py-16 md:!py-24">
        <div className="container-x grid items-center gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-h2 text-white">{s.heading}</h2>
            <p className="mt-4 text-lead text-white/75">{s.body}</p>
            <ul className="mt-8 border-t border-white/15">
              {s.outcomes.map((o) => (
                <li key={o} className="flex items-center gap-3 border-b border-white/15 py-3.5 text-copy text-white"><Check className="h-5 w-5 shrink-0 text-accent" aria-hidden />{o}</li>
              ))}
            </ul>
            <button type="button" onClick={() => setRun((n) => n + 1)} className="btn mt-6 border border-white/25 text-white hover:border-white/60 hover:bg-white/5">
              <RotateCcw className="h-4 w-4" aria-hidden /> Play the chat again
            </button>
          </div>
          <div className="lg:col-span-7">
            <div className="mx-auto max-w-[620px] lg:mr-0 2xl:max-w-[720px]"><ChatScene key={run} customer={s.customer} messages={s.messages} handover={s.handover} label={s.label} /></div>
            <p className="mt-4 text-caption text-white/65 lg:text-right">{s.note}</p>
          </div>
        </div>
      </SceneStage>
    </Section>
  )
}
