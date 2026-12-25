import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Section from '../common/Section'
import { SceneStage, PipelineScene, ChatScene, CallScene } from '../scenes'
import { products } from '../../data/home'
import { cn } from '../../lib/cn'

const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2'

function Title({ p, dark, big }) {
  return (
    <div>
      <h3 className={cn('flex items-start justify-between gap-4', big ? 'text-h2' : 'text-h3', dark && 'text-white')}>
        {p.label}
        <ArrowUpRight className={cn('mt-0.5 h-6 w-6 shrink-0 transition-colors group-hover:text-accent', dark ? 'text-white/50' : 'text-body-soft', big && 'lg:hidden')} aria-hidden />
      </h3>
      <p className={cn('mt-2', big ? 'text-lead' : 'text-copy', dark ? 'text-ink-muted' : 'text-body')}>{p.desc}</p>
    </div>
  )
}

/** (b) Three products shown at work, the other six as a set list. */
export default function Products() {
  const { crm, agent, voice, more, departments } = products
  return (
    <Section className="py-12 md:py-24">
      <h2 className="max-w-[18ch] text-h2">{products.heading}</h2>

      <div className="mt-8 grid gap-4 md:mt-12 md:grid-cols-12 lg:gap-5">
        <Link to={crm.to} data-tone="dark" className={cn('group block rounded-card md:col-span-12', FOCUS)}>
          <SceneStage tone="dark" className="grid gap-8 !px-5 !py-7 sm:!p-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:items-center lg:gap-14 lg:!p-14">
            <Title p={crm} dark big />
            <PipelineScene label="Sales pipeline: a WhatsApp lead moves to visit booked, sample data" />
          </SceneStage>
        </Link>

        <Link to={agent.to} data-tone="light" className={cn('group flex flex-col gap-8 rounded-card bg-surface-alt px-5 py-7 sm:p-10 md:col-span-6 lg:col-span-5', FOCUS)}>
          <Title p={agent} />
          <div className="mt-auto">
            <ChatScene
              tone="light" customer="Neha Verma" status="With Priya Nair" label="The AI agent hands a price question to a person, with the full chat, sample chat"
              messages={[
                { from: 'customer', text: 'Bridal set available hai?', time: '4:11' },
                { from: 'agent', text: 'Yes, all three designs are in stock.', time: '4:11' },
                { from: 'customer', text: 'Can you do ₹70,000 for the full set?', time: '4:12' },
                { from: 'agent', text: 'Let me get Priya from sales to help you with the price.', time: '4:12' },
              ]}
              handover={{ to: 'Priya Nair', note: 'Discount question, full chat attached' }}
            />
          </div>
        </Link>

        <Link to={voice.to} data-tone="light" className={cn('group flex flex-col gap-8 rounded-card bg-surface-alt px-5 py-7 sm:p-10 md:col-span-6 lg:col-span-7', FOCUS)}>
          <Title p={voice} />
          <div className="mt-auto">
            <CallScene
              tone="light" sub="Incoming call, reception" label="The AI voice agent answers a call and books an appointment, sample call"
              lines={[
                { who: 'ai', text: 'Namaste, clinic reception. Main kaise madad kar sakti hoon?' },
                { who: 'Aarav', text: 'Dr Mehta ka appointment chahiye, kal shaam.' },
                { who: 'ai', text: 'Kal 5:30 baje ka slot khaali hai. Book kar doon?' },
              ]}
              result="Appointment booked, 5:30 pm"
            />
          </div>
        </Link>
      </div>

      <ul className="mt-10 grid sm:grid-cols-2 sm:gap-x-10 md:mt-14 lg:grid-cols-3 lg:gap-x-14">
        {more.map((p) => (
          <li key={p.to} className="border-t border-line">
            <Link to={p.to} className={cn('group flex items-center justify-between gap-4 py-4 md:py-5', FOCUS)}>
              <span>
                <span className="block font-display text-h4 text-heading">{p.label}</span>
                <span className="mt-0.5 block text-caption text-body">{p.desc}</span>
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-body-soft transition-colors group-hover:text-accent-strong" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>

      <nav aria-label={departments.label} className="border-t border-line pt-4 lg:flex lg:items-baseline lg:gap-8">
        <p className="text-caption text-body lg:shrink-0">{departments.label}</p>
        <ul className="flex flex-wrap gap-x-6">
          {departments.links.map((l) => (
            <li key={l.to}><Link to={l.to} className={cn('inline-block rounded py-3 text-base font-medium text-heading underline decoration-line decoration-2 underline-offset-[6px] transition-colors hover:decoration-accent', FOCUS)}>{l.label}</Link></li>
          ))}
        </ul>
      </nav>
    </Section>
  )
}
