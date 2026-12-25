import { useState } from 'react'
import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge'
import WorkCover from './WorkCover'
import { SceneStage } from '../scenes'
import { hero, conceptNote, CASE_STUDY_GROUPS, CASE_STUDY_LIST } from '../../data/caseStudies'
import { cn } from '../../lib/cn'

const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4'
const MORE = CASE_STUDY_GROUPS.flatMap((g) => g.more.map((p) => ({ ...p, group: g.items[0].group })))
const ALL = [...CASE_STUDY_LIST, ...MORE]
const FILTERS = [
  { id: 'all', label: 'All', test: () => true },
  { id: 'live', label: 'Live', heading: 'Live projects', test: (p) => p.status === 'Live' },
  { id: 'dev', label: 'In development', heading: 'Projects in development', test: (p) => p.status === 'In development' },
  { id: 'proto', label: 'Prototype', heading: 'Prototypes', test: (p) => p.status === 'Prototype' },
  { id: 'own', label: 'Our own products', heading: 'Our own products', test: (p) => p.group === 'product' },
]

function Tile({ p, size = 'sm', zoom, className, coverClass, sizes, eager }) {
  const lg = size === 'lg'
  return (
    <li className={className}>
      <Link to={p.path} className={cn('group block rounded-card', !lg && 'max-sm:grid max-sm:grid-cols-[42%_1fr] max-sm:items-center max-sm:gap-4', FOCUS)}>
        <WorkCover project={p} size={size} zoom={zoom} sizes={sizes} eager={eager} className={coverClass} />
        <div className={cn(lg ? 'mt-4 sm:max-md:flex sm:items-start sm:justify-between sm:gap-8 lg:flex' : 'sm:mt-4')}>
          <div className="min-w-0">
            <h3 className={cn(lg ? 'text-h3' : 'text-h4', 'text-heading transition-colors group-hover:text-accent')}>{p.name}</h3>
            <p className={cn('text-body', lg ? 'mt-1 max-w-[46ch] text-copy' : 'mt-1 text-base max-sm:line-clamp-3 max-sm:text-caption')}>{p.line}</p>
          </div>
          <StatusBadge status={p.status} className={cn('text-body', lg ? 'mt-2 sm:mt-1.5' : 'mt-2')} />
        </div>
      </Link>
    </li>
  )
}

const HALF = '(min-width: 1024px) 50vw, 94vw'
const QUARTER = '(min-width: 1280px) 560px, (min-width: 640px) 80vw, 300px'
const small = (p) => <Tile key={p.slug} p={p} coverClass="aspect-[4/3]" sizes={QUARTER} />

/** The four lead projects take the room they deserve; the rest follow four across. */
function Clients({ items }) {
  const [a, b, c, d, ...rest] = items
  const tall = 'aspect-[4/3] lg:aspect-auto lg:h-[27rem] 2xl:h-[33rem] 3xl:h-[37rem]'
  return (
    <>
      <ul className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-12 xl:gap-x-8 xl:gap-y-14">
        <Tile p={a} size="lg" eager className="md:col-span-2 lg:col-span-8" coverClass={tall} sizes="(min-width: 1024px) 62vw, 94vw" />
        <Tile p={b} size="lg" eager className="lg:col-span-4" coverClass={tall} />
        <Tile p={c} size="lg" zoom={1.35} className="lg:col-span-5" coverClass={tall} sizes={HALF} />
        <Tile p={d} size="lg" className="md:col-span-2 lg:col-span-7" coverClass={tall} sizes={HALF} />
      </ul>
      <ul className="mt-10 grid gap-x-6 gap-y-6 sm:grid-cols-2 sm:gap-y-10 xl:mt-14 xl:grid-cols-4 xl:gap-x-8 xl:gap-y-12">{rest.map(small)}</ul>
    </>
  )
}

function Products({ items }) {
  const [a, b, ...rest] = items
  const tall = 'aspect-[4/3] lg:aspect-auto lg:h-[27rem] 2xl:h-[33rem] 3xl:h-[37rem]'
  return (
    <>
      <ul className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-12 xl:gap-x-8">
        <Tile p={a} size="lg" className="lg:col-span-7" coverClass={tall} sizes={HALF} />
        <Tile p={b} size="lg" zoom={1.35} className="lg:col-span-5" coverClass={tall} sizes={HALF} />
      </ul>
      <ul className="mt-10 grid gap-x-6 gap-y-6 sm:grid-cols-2 sm:gap-y-10 xl:mt-14 xl:grid-cols-4 xl:gap-x-8">{rest.map(small)}</ul>
    </>
  )
}

/** Projects without a page of their own: one row each. */
function Smaller({ items }) {
  return (
    <ul className="border-t border-line">
      {items.map((p) => (
        <li key={p.name} className="grid gap-x-8 gap-y-1 border-b border-line py-5 md:grid-cols-12 md:items-baseline">
          <h3 className="text-h4 text-heading md:col-span-3">{p.name}</h3>
          <p className="text-base text-body md:col-span-6">{p.text}</p>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 max-md:mt-1.5 md:col-span-3">
            <span className="text-caption text-body">{p.client}</span>
            <StatusBadge status={p.status} className="text-body" />
          </div>
        </li>
      ))}
    </ul>
  )
}

export default function WorkIndex() {
  const [on, setOn] = useState('all')
  const filter = FILTERS.find((f) => f.id === on)
  const all = on === 'all'
  const [clients, products] = CASE_STUDY_GROUPS
  const pages = CASE_STUDY_LIST.filter(filter.test)
  const more = MORE.filter(filter.test)

  return (
    <>
      <section data-tone="dark" className="bg-night text-ink-muted">
        <SceneStage rounded={false} className="!p-0">
          <div className={cn('container-x pt-[7.5rem] md:pb-56 md:pt-36', all ? 'pb-44' : 'pb-10 sm:pb-44')}>
            <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
              <h1 className="max-w-[15ch] text-display text-white lg:col-span-7">{hero.heading}</h1>
              <p className="text-lead text-white/80 lg:col-span-5">{hero.body}</p>
            </div>
            <div className="mt-9 gap-x-10 gap-y-3 md:mt-14 xl:flex xl:items-center xl:justify-between">
            <h2 className="text-h3 text-white">{all ? clients.heading : filter.heading}</h2>
            <div role="group" aria-label="Show projects by status" className="no-scrollbar -mx-5 mt-3 flex gap-1 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:px-0 xl:mt-0">
              {FILTERS.map((f) => (
                <button key={f.id} type="button" aria-pressed={on === f.id} onClick={(e) => { setOn(f.id); e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' }) }}
                  className={cn('min-h-[44px] shrink-0 whitespace-nowrap rounded-[10px] px-4 text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent', on === f.id ? 'bg-white text-heading' : 'text-white/75 hover:text-white')}>
                  {f.label} <span className={cn('ml-1 tabular-nums', on === f.id ? 'text-body-soft' : 'text-white/60')}>{ALL.filter(f.test).length}</span>
                </button>
              ))}
            </div>
            </div>
          </div>
        </SceneStage>
      </section>

      <p className="sr-only" role="status">{all ? '' : `${filter.heading}: ${pages.length + more.length}`}</p>

      {all ? (
        <>
          <section id={clients.id} data-tone="light" className="container-x relative -mt-32 scroll-mt-20 pb-16 md:-mt-40 md:pb-24">
            <Clients items={clients.items} />
            <p className="mt-12 max-w-[92ch] text-copy text-body">{hero.status} We do not claim that a client uses a prototype.</p>
          </section>
          <section id={products.id} data-tone="light" className="scroll-mt-20 bg-surface-alt py-16 md:py-24">
            <div className="container-x">
              <div className="mb-8 grid gap-3 md:mb-12 lg:grid-cols-12 lg:items-end lg:gap-10">
                <h2 className="max-w-[18ch] text-h2 text-heading lg:col-span-7">{products.heading}</h2>
                <p className="text-copy text-body lg:col-span-5">{products.intro}</p>
              </div>
              <Products items={products.items} />
            </div>
          </section>
          <section data-tone="light" className="container-x pb-4 pt-16 md:pt-24">
            <h2 className="mb-8 text-h2 text-heading">Smaller projects and tools</h2>
            <Smaller items={more} />
            <p className="mt-6 max-w-[80ch] text-base text-body">
              {conceptNote.text}{' '}
              <a href={conceptNote.href} target="_blank" rel="noopener noreferrer" className="rounded-sm font-medium text-heading underline decoration-accent/50 underline-offset-4 hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">{conceptNote.label}</a>.
            </p>
          </section>
        </>
      ) : (
        <section data-tone="light" className="container-x relative min-h-[60vh] pt-8 sm:-mt-32 sm:pt-0 md:-mt-40">
          <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3 xl:gap-x-8 xl:gap-y-12">
            {pages.map((p, i) => <Tile key={p.slug} p={p} eager={i < 3} className="[&_h3]:text-h4" coverClass="aspect-[4/3]" sizes={QUARTER} />)}
          </ul>
          {more.length > 0 && <div className="mt-14"><Smaller items={more} /></div>}
        </section>
      )}
    </>
  )
}
