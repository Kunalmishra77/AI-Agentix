import Section from '../common/Section'
import { Actions } from './parts'

export default function SolutionCta({ cta, tone = 'alt' }) {
  return (
    <Section tone={tone}>
      <div className="grid gap-x-12 gap-y-6 lg:grid-cols-12 lg:items-end">
        <h2 className="text-display lg:col-span-7">{cta.heading}</h2>
        <div className="lg:col-span-5">
          <p className="text-lead text-body">{cta.body}</p>
          <Actions ctas={cta.ctas} className="mt-6" />
        </div>
      </div>
    </Section>
  )
}
