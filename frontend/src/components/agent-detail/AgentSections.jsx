import { Link } from 'react-router-dom'
import Section from '../common/Section'
import Scene from '../seo-pages/Scene'
import { RichText } from '../seo-pages/PageParts'
import { Fold } from '../solution-detail/parts'
import { cn } from '../../lib/cn'

const PAD = 'scroll-mt-20 py-12 md:py-20 2xl:py-28'
const splitFirst = (t) => { const i = t.search(/\.\s+[A-Z]/) + 1; return [t.slice(0, i), t.slice(i).trim()] }
export const lower = (name) => name.replace(/^(\w)(.*) Agent$/, (_, a, b) => `${b === 'R' ? a : a.toLowerCase()}${b} agent`)

/** Quick answer as the opening passage, then what goes in and what comes out in one row. */
export function AgentAnswer({ agent }) {
  const { heading, text, more } = agent.quickAnswer
  const [first, rest] = splitFirst(text)
  return (
    <Section id="quick-answer" className={PAD}>
      <div className="grid gap-x-12 gap-y-5 lg:grid-cols-12">
        <h2 className="text-h4 text-body lg:col-span-12">{heading}</h2>
        <p className="text-h3 font-medium text-heading [text-wrap:pretty] max-sm:text-lead max-sm:font-medium lg:col-span-7">{first}</p>
        <div className="space-y-4 text-copy text-body lg:col-span-5">
          <p><RichText text={rest} /></p>
          {more && <p><RichText text={more} /></p>}
        </div>
      </div>
      <dl className="mt-9 grid grid-cols-2 border-t border-line lg:mt-12 lg:grid-cols-4">
        {agent.spec.map((s, i) => (
          <div key={s.label} className={cn('border-line py-4 pr-4 max-lg:border-b lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0', i % 2 && 'max-lg:border-l max-lg:pl-4')}>
            <dt className="text-base text-body">{s.label}</dt>
            <dd className="mt-0.5 text-copy font-semibold text-heading">{s.value.replaceAll(' · ', ', ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

/** The agent's own path, hung on the orange line. Steps a person does are marked with a dark ring and named. */
export function AgentFlow({ agent, people }) {
  const n = agent.flow.length
  return (
    <Section id="how-it-works" tone="alt" className={PAD}>
      <h2 className="text-h2">How the {lower(agent.name)} works</h2>
      <ol className="mt-8 md:mt-12 lg:grid lg:grid-cols-[repeat(var(--n),minmax(0,1fr))]" style={{ '--n': n }}>
        {agent.flow.map((step, i) => {
          const person = people[i]
          return (
            <li key={step} className="relative pb-7 pl-9 last:pb-0 lg:pb-0 lg:pl-0 lg:pr-7 lg:pt-9">
              {i < n - 1 && <span aria-hidden className="absolute left-[7px] top-3 h-full w-0.5 bg-accent lg:left-0 lg:top-[7px] lg:h-0.5 lg:w-full" />}
              <span aria-hidden className={cn('absolute left-0 top-1.5 h-4 w-4 rounded-full lg:top-0', person ? 'border-[3px] border-heading bg-surface-alt' : 'bg-accent')} />
              <p className="text-copy font-medium text-heading">{step}</p>
              {person && <p className="mt-1 text-base text-body">{person}</p>}
            </li>
          )
        })}
      </ol>
      <p className="mt-9 max-w-2xl text-base text-body md:mt-12">You decide where a person must check before the work moves on.</p>
    </Section>
  )
}

/** What it does, beside a picture of it. */
export function AgentWork({ agent, scene, flip }) {
  return (
    <Section id="capabilities" className={PAD}>
      <div className="grid gap-9 lg:grid-cols-12 lg:gap-12 xl:gap-16">
        <div className={cn('lg:col-span-6', flip && 'lg:order-2')}>
          <h2 className="text-h2">What it does for you</h2>
          <div className="mt-6 border-t border-line lg:mt-8">
            {agent.capabilities.map((c, i) => <Fold key={c.title} title={c.title} open={i === 0}><p>{c.desc}</p></Fold>)}
          </div>
        </div>
        <div className="min-w-0 lg:col-span-6">
          <div className="lg:sticky lg:top-28 lg:pt-2"><Scene spec={{ tone: 'light', ...scene }} className="w-full" /></div>
        </div>
      </div>
    </Section>
  )
}

/** The honest part, in the largest type: what the agent leaves to people. */
export function AgentDecides({ decides }) {
  return (
    <Section id="your-team" tone="night" className={PAD}>
      <div className="grid gap-5 lg:grid-cols-12 lg:gap-12">
        <h2 className="text-h4 text-ink-muted lg:col-span-4 lg:pt-2">What a person still decides</h2>
        <div className="lg:col-span-8">
          <p className="font-display text-h2 text-white">{decides.line}</p>
          <p className="mt-5 max-w-[62ch] text-copy text-ink-muted">{decides.text}</p>
        </div>
      </div>
    </Section>
  )
}

/** Parts and connections, as plain type. */
export function AgentStack({ agent }) {
  const col = (title, items, note) => (
    <div>
      <h2 className="text-h3">{title}</h2>
      <ul className="mt-4 border-t border-line">
        {items.map((t) => <li key={t} className="border-b border-line py-3 text-copy text-heading">{t}</li>)}
      </ul>
      {note && <p className="mt-4 text-base text-body">{note}</p>}
    </div>
  )
  return (
    <Section id="stack" className={PAD}>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">{col('What it is built from', agent.tech)}</div>
        <div className="lg:col-span-6">
          <h2 className="text-h3">What it can connect to</h2>
          <p className="mt-4 border-t border-line pt-4 text-h4 font-normal leading-[1.7] text-heading">{agent.integrations.join(', ')}.</p>
          <p className="mt-4 text-base text-body">Examples of systems we can scope, not partnerships. We check your plan and access before giving a quote. Need another one? <Link to="/contact" className="rounded-sm font-medium text-heading underline decoration-accent/50 underline-offset-4 hover:decoration-accent">Ask us</Link>.</p>
        </div>
      </div>
    </Section>
  )
}

/** The other agents, as one short list of links. */
export function OtherAgents({ agents }) {
  return (
    <Section className="pb-12 pt-0 md:pb-16 md:pt-0 2xl:pb-20 2xl:pt-0">
      <nav aria-label="Other AI agents" className="border-t border-line pt-7">
        <h2 className="text-h4">Other AI agents</h2>
        <ul className="mt-2 grid grid-cols-2 gap-x-6 md:grid-cols-4">
          {agents.map((a) => (
            <li key={a.slug}><Link to={`/technology/${a.slug}`} className="inline-flex min-h-[44px] items-center rounded text-base text-body underline-offset-4 hover:text-accent-strong hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">{a.name}</Link></li>
          ))}
          <li><Link to="/technology" className="inline-flex min-h-[44px] items-center rounded text-base font-medium text-heading underline-offset-4 hover:text-accent-strong hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">All agents</Link></li>
        </ul>
      </nav>
    </Section>
  )
}
