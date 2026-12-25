import Section from '../common/Section'
import { Actions } from '../solution-detail/parts'

/** Closing line across the page, with the way to act on one ruled row under it. */
export default function IndustryCta({ cta, tone = 'alt' }) {
  return (
    <Section tone={tone}>
      <h2 className="max-w-[18ch] text-display sm:max-w-none">{cta.heading}</h2>
      <div className="mt-6 flex flex-col gap-6 border-t border-heading/15 pt-6 lg:mt-10 lg:flex-row lg:items-center lg:justify-between lg:pt-8">
        <p className="max-w-2xl text-lead text-body">{cta.body}</p>
        <Actions ctas={cta.ctas} className="shrink-0" />
      </div>
    </Section>
  )
}
