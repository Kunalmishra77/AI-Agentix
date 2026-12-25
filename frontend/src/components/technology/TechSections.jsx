import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Section from '../common/Section'
import Scene from '../seo-pages/Scene'
import PlatformMarquee from '../home/PlatformMarquee'
import { SceneStage } from '../scenes'
import { RichText } from '../seo-pages/PageParts'
import { splitFirst } from '../solution-detail/parts'
import { quickAnswer, agents, stack, integrations, security } from '../../data/technology'
import { agentIndex } from '../../data/agents'
import { AGENT_VISUALS } from '../../data/agentVisuals'
import { cn } from '../../lib/cn'

const PAD = 'scroll-mt-20 py-12 md:py-20 2xl:py-28'

/** One request on its way through an agent: read, checked against the owner's rules, done in a tool. */
export const HERO_FLOW = {
  k: 'flow', phoneCount: 2, label: 'A customer asks for a visit on WhatsApp, the agent checks the business rules, then books the slot in the calendar',
  items: [
    { k: 'chat', customer: 'Arjun Rao', status: 'The agent reads the request', messages: [
      { from: 'customer', text: 'AC service Saturday ko ho sakti hai?', time: '11:40' },
      { from: 'agent', text: 'Ji haan. 11 baje ya 12:30, kaunsa time theek rahega?', time: '11:40' },
      { from: 'customer', text: '11 baje. Kitna lagega?', time: '11:41' },
      { from: 'agent', text: 'Service ₹1,200. 11 baje book kar diya hai.', time: '11:41' },
    ] },
    { k: 'record', active: true, title: 'Your rules', sub: 'Checked before each reply', highlight: -1,
      columns: [{ key: 'q', label: 'Rule', width: '1.6fr' }, { key: 's', label: 'Result', width: '7.4em', align: 'right' }],
      rows: [
        { q: 'Price is on the approved list', s: { chip: 'ok', text: 'Yes' } },
        { q: 'Area is covered', s: { chip: 'ok', text: 'Yes' } },
        { q: 'Slot is free', s: { chip: 'ok', text: 'Yes' } },
        { q: 'Needs a person', s: { chip: 'muted', text: 'No' } },
      ] },
    { k: 'calendar', title: 'Service visits', slots: [{ time: '10:00', by: 'Neha V.' }, { time: '11:00', by: 'Arjun R.', booked: true }, { time: '12:30' }, { time: '2:00', by: 'Imran K.' }, { time: '3:00' }, { time: '4:00' }] },
  ],
}

export function TechAnswer() {
  const [first, rest] = splitFirst(quickAnswer.text)
  return (
    <Section id="quick-answer" className={PAD}>
      <h2 className="text-h4 text-body">{quickAnswer.heading}</h2>
      <div className="mt-5 grid gap-x-12 gap-y-5 lg:grid-cols-12">
        <p className="text-h3 font-medium text-heading [text-wrap:pretty] max-sm:text-lead max-sm:font-medium lg:col-span-7">{first}</p>
        <div className="space-y-4 text-copy text-body lg:col-span-5">
          <p>{rest}</p>
          <p><RichText text={quickAnswer.more} /></p>
        </div>
      </div>
    </Section>
  )
}

/** Eight agents, eight links. On a wide screen the picture on the right follows the pointer or the keyboard. */
export function TechAgents() {
  const [active, setActive] = useState(0)
  const slug = agentIndex[active].slug
  const { hero, pick } = AGENT_VISUALS[slug]
  const scene = hero.k === 'flow' ? { ...hero.items[pick], active: false } : hero
  return (
    <Section id="agents" tone="alt" className={PAD}>
      <h2 className="text-h2">{agents.heading}</h2>
      <div className="mt-7 grid gap-10 md:mt-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
        <ul className="border-t border-line lg:col-span-6">
          {agents.items.map((a, i) => {
            const on = i === active
            return (
              <li key={a.key} className="border-b border-line">
                <Link
                  to={`/technology/${agentIndex[i].slug}`} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
                  className="group flex items-center justify-between gap-6 rounded py-3.5 focus-visible lg:py-[18px]:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span className="min-w-0">
                    <span className={cn('block text-h4 text-heading transition-colors group-hover:text-accent-strong', on && 'lg:text-accent-strong')}>{a.name}</span>
                    <span className="mt-0.5 block text-base text-body">{SHORT[a.key]}</span>
                  </span>
                  <ArrowRight className={cn('h-5 w-5 shrink-0 text-body-soft transition-colors group-hover:text-accent-strong', on && 'lg:text-accent-strong')} aria-hidden />
                </Link>
              </li>
            )
          })}
        </ul>
        <div className="hidden min-w-0 lg:col-span-6 lg:block">
          <div className="sticky top-28">
            <SceneStage className="grid min-h-[560px] place-items-center !p-8 xl:!p-10"><Scene key={slug} spec={{ ...scene, max: undefined }} className="w-full" /></SceneStage>
          </div>
        </div>
      </div>
    </Section>
  )
}
const SHORT = {
  sales: 'Qualifies new enquiries for your salespeople',
  support: 'Answers common questions, passes on complaints',
  analytics: 'Checks your numbers against your limits',
  content: 'Prepares drafts for a person to approve',
  voice: 'Answers calls in Hindi or English',
  hr: 'Matches resumes and schedules interviews',
  finance: 'Reads invoices and sends due reminders',
  document: 'Reads contracts and marks points to review',
}

/** Six plain promises about data. */
export function TechSecurity() {
  return (
    <Section id="security" tone="night" className={PAD}>
      <div className="grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-12">
        <h2 className="text-h2 text-white lg:col-span-7">{security.heading}</h2>
        <p className="text-copy text-ink-muted lg:col-span-5">{security.body}</p>
      </div>
      <dl className="mt-8 grid gap-x-12 border-t border-white/10 md:mt-12 md:grid-cols-2 lg:grid-cols-3">
        {security.items.map((s) => (
          <div key={s.title} className="border-b border-white/10 py-4 md:py-5 lg:[&:nth-last-child(-n+3)]:border-b-0 md:max-lg:[&:nth-last-child(-n+2)]:border-b-0 max-md:last:border-b-0">
            <dt className="text-h4 font-display text-white">{s.title}</dt>
            <dd className="mt-1.5 text-base text-ink-muted">{s.desc}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

/** On phones the first three rows show; a button opens the rest, which is always in the page. */
function Rows({ items }) {
  const [all, setAll] = useState(false)
  return (
    <>
      <dl className="mt-5 border-t border-line">
        {items.map((l, i) => (
          <div key={l.name} className={cn('grid grid-cols-[6.25rem_1fr] gap-3 border-b border-line py-3 sm:grid-cols-[9.5rem_1fr] sm:gap-5', i > 2 && !all && 'max-md:hidden')}>
            <dt className="text-base text-body">{l.name}</dt>
            <dd className="text-copy font-medium text-heading max-sm:text-base">{l.tools.join(', ')}</dd>
          </div>
        ))}
      </dl>
      {!all && <button type="button" onClick={() => setAll(true)} className="btn-outline mt-5 w-full md:hidden">Show all {items.length}</button>}
    </>
  )
}

/** What it is made of and what it plugs into: two typeset lists, then the names people know. */
export function TechStack() {
  return (
    <>
      <Section id="stack" className={cn(PAD, 'md:pb-14')}>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-h3">{stack.heading}</h2>
            <Rows items={stack.layers} />
          </div>
          <div id="integrations" className="scroll-mt-24">
            <h2 className="text-h3">{integrations.heading}</h2>
            <Rows items={integrations.categories} />
            <p className="mt-4 text-base text-body">{integrations.body} {integrations.more}</p>
          </div>
        </div>
      </Section>
      <div className="border-t border-line"><PlatformMarquee /></div>
    </>
  )
}
