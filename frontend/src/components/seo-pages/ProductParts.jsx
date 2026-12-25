import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { SiWhatsapp } from 'react-icons/si'
import Section from '../common/Section'
import Scene from './Scene'
import { RichText, CompareTable } from './PageParts'
import { brand, contactInfo } from '../../data/site'
import { cn } from '../../lib/cn'

// Both buttons share one row on a phone.
const PHONE = 'max-sm:flex-1 max-sm:whitespace-nowrap max-sm:px-3 max-sm:text-sm'

/** The two actions, same names and order everywhere. */
export function Actions({ wa, slug, dark }) {
  return (
    <>
      <Link to={brand.book.to} className={cn('btn-primary', PHONE)}>{brand.book.label}</Link>
      <a href={wa} target="_blank" rel="noopener noreferrer" data-wa-software={slug} className={cn(dark ? 'btn border border-white/25 text-white hover:border-white' : 'btn-outline', PHONE)}>
        <SiWhatsapp className="h-4 w-4" aria-hidden /> Message on WhatsApp
      </a>
    </>
  )
}

const H2 = ({ dark, className, children }) => <h2 className={cn('text-h2', dark ? 'text-white' : 'text-heading', className)}>{children}</h2>
const P = ({ dark, className, children }) => <p className={cn('text-copy', dark ? 'text-ink-muted' : 'text-body', className)}><RichText text={children} /></p>

/** Two or three small facts beside a picture: bold term, one line. */
function Points({ items, dark }) {
  if (!items) return null
  return (
    <dl className={cn('mt-6 divide-y border-y', dark ? 'divide-white/10 border-white/10' : 'divide-line border-line')}>
      {items.map(([t, d]) => (
        <div key={t} className="py-3.5">
          <dt className={cn('text-base font-semibold', dark ? 'text-white' : 'text-heading')}>{t}</dt>
          <dd className={cn('mt-0.5 text-base', dark ? 'text-ink-muted' : 'text-body')}><RichText text={d} /></dd>
        </div>
      ))}
    </dl>
  )
}

/**
 * A feature shown, not listed. Layouts:
 *   side: words beside one large scene (flip puts the scene first; span = columns for the scene, 6 to 8)
 *   over: heading and line in one row, a scene or flow across the whole page below
 *   pair: two captioned scenes of different width: items [{ title, text, scene }], span = columns for the first
 */
function Moment({ m, dark }) {
  const tone = dark ? 'dark' : 'light'
  if (m.layout === 'pair') {
    const first = m.span || 7
    return (
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-x-12">
        {m.items.map((it, i) => (
          <div key={it.title} className={cn('flex min-w-0 flex-col', SPAN[i ? 12 - first : first])}>
            <h2 className={cn('text-h3', dark ? 'text-white' : 'text-heading')}>{it.title}</h2>
            <P dark={dark} className="mt-2 max-w-[52ch]">{it.text}</P>
            <Scene spec={{ tone, ...it.scene }} className="mt-6 lg:mt-8" />
          </div>
        ))}
      </div>
    )
  }
  if (m.layout === 'over') {
    return (
      <>
        <div className="grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-12">
          <H2 dark={dark} className="max-w-[20ch] lg:col-span-7">{m.title}</H2>
          <P dark={dark} className="max-w-[52ch] lg:col-span-5">{m.text}</P>
        </div>
        <Scene spec={{ tone, ...m.scene }} className="mt-8 lg:mt-12" />
      </>
    )
  }
  const span = m.span || 7
  return (
    <div className="grid gap-9 lg:grid-cols-12 lg:items-center lg:gap-12 xl:gap-16">
      <div className={cn('min-w-0', SPAN[12 - span], m.flip && 'lg:order-2')}>
        <H2 dark={dark}>{m.title}</H2>
        <P dark={dark} className="mt-4">{m.text}</P>
        <Points items={m.points} dark={dark} />
      </div>
      <div className={cn('min-w-0', SPAN[span])}><Scene spec={{ tone, ...m.scene }} className="mx-auto w-full" /></div>
    </div>
  )
}
const SPAN = { 4: 'lg:col-span-4', 5: 'lg:col-span-5', 6: 'lg:col-span-6', 7: 'lg:col-span-7', 8: 'lg:col-span-8' }

/** The quick answer as the opening passage. `proof` { text, label, to } = one honest line about real work, on the right. */
function Definition({ text, proof }) {
  return (
    <div className="grid gap-7 lg:grid-cols-12 lg:gap-12">
      <p className={cn('text-h3 font-medium text-heading [text-wrap:pretty] max-sm:text-lead max-sm:font-medium', proof ? 'lg:col-span-8' : 'lg:col-span-10')}>{text}</p>
      {proof && (
        <p className="text-base text-body lg:col-span-4 lg:border-l lg:border-line lg:pl-8">
          {proof.text}{' '}
          <Link to={proof.to} className="whitespace-nowrap font-medium text-heading underline decoration-accent/50 underline-offset-4 hover:decoration-accent">{proof.label}</Link>
        </p>
      )}
    </div>
  )
}

/** The small stuff: a compact two-column list. */
function SetList({ set, dark }) {
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-4">
        <H2 dark={dark}>{set.title}</H2>
        {set.text && <P dark={dark} className="mt-4">{set.text}</P>}
      </div>
      <dl className="grid gap-x-10 border-t border-line sm:grid-cols-2 lg:col-span-8">
        {set.items.map(([t, d]) => (
          <div key={t} className="border-b border-line py-4">
            <dt className="text-copy font-semibold text-heading"><RichText text={t} /></dt>
            <dd className="mt-0.5 text-base text-body"><RichText text={d} /></dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

/** What it does not do: the question stays small, the honest answer is the large type. */
function Limits({ limits, dark }) {
  return (
    <div className="grid gap-5 lg:grid-cols-12 lg:gap-12">
      <h2 className={cn('text-h4 lg:col-span-4 lg:pt-2', dark ? 'text-ink-muted' : 'text-body')}>{limits.q}</h2>
      <div className="lg:col-span-8">
        <p className={cn('font-display text-h2', dark ? 'text-white' : 'text-heading')}>{limits.line}</p>
        <P dark={dark} className="mt-5 max-w-[62ch]">{limits.text}</P>
      </div>
    </div>
  )
}

/** What happens after you say yes: one quiet line, vertical on phones. */
function Start({ start }) {
  const { steps, stepsTitle } = start
  return (
    <>
      <h2 className="text-h2 text-heading">{stepsTitle}</h2>
      <ol className="mt-7 md:mt-12 md:grid md:grid-cols-[repeat(var(--n),minmax(0,1fr))]" style={{ '--n': steps.length }}>
        {steps.map((s, i) => (
          <li key={s} className={cn('relative pb-5 pl-7 last:pb-0 md:border-t md:border-line md:pb-0 md:pl-0 md:pr-6 md:pt-7',
            'before:absolute before:left-0 before:top-[7px] before:z-[1] before:h-2.5 before:w-2.5 before:rounded-full before:bg-heading md:before:-top-[5px]',
            'after:absolute after:left-[4.5px] after:top-2 after:h-full after:w-px after:bg-line last:after:hidden md:after:hidden',
            i === steps.length - 1 && 'before:bg-accent')}>
            <span className="block text-copy font-medium text-heading">{s}</span>
          </li>
        ))}
      </ol>
    </>
  )
}

/** One detail row of a dark or light panel. */
const Row = ({ label, children }) => (
  <div className="grid gap-1 border-t border-white/10 py-4 first:border-t-0 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
    <dt className="text-base text-ink-muted">{label}</dt>
    <dd className="text-copy text-white">{children}</dd>
  </div>
)

/** Address, hours and what to do before coming: the hero picture of the office page. */
export function VisitCard() {
  const c = contactInfo
  return (
    <div className="rounded-card border border-white/15 bg-ink-800 px-6 py-3 shadow-float sm:px-8 sm:py-4">
      <dl>
        <Row label="Address">T-1, Pankaj Arcade, 3rd Floor, Plot No.&nbsp;16, Sector&nbsp;5, Dwarka, New&nbsp;Delhi&nbsp;110075</Row>
        <Row label="Landmark">Near Kendriya Vidyalaya, Sector&nbsp;5</Row>
        <Row label="Hours">Monday to Saturday, 10&nbsp;AM to 7&nbsp;PM</Row>
        <Row label="Before you come">Please call <a href={c.phoneHref} className="whitespace-nowrap font-semibold tabular-nums underline decoration-accent underline-offset-4">{c.phone}</a> so the right person is free.</Row>
      </dl>
    </div>
  )
}

/** Google map that loads only when it is about to be seen (the embed is heavy on phones). */
export function LazyMap({ title, src, className }) {
  const ref = useRef(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (!('IntersectionObserver' in window)) { setOn(true); return undefined }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { setOn(true); io.disconnect() } }, { rootMargin: '150px' })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={cn('overflow-hidden rounded-card border border-line bg-surface-2', className)}>
      {!on && <p className="flex h-full items-center justify-center gap-2 text-base text-body"><MapPin className="h-5 w-5" aria-hidden /> Pankaj Arcade, Sector 5, Dwarka</p>}
      {on && <iframe title={title} src={src} className="h-full w-full" referrerPolicy="no-referrer-when-downgrade" />}
    </div>
  )
}

/** Closing line with the two actions, sitting on top of the related links. */
export function Closing({ heading, text = 'The demo is free. The price depends on your package and requirement, and you get a quote in the free consultation.', tone = 'alt', children }) {
  return (
    <Section tone={tone} className="pb-0 pt-12 md:pb-0 md:pt-20 2xl:pb-0">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
        <div className="lg:col-span-7">
          <h2 className="max-w-[18ch] text-h2 text-heading">{heading}</h2>
          <p className="mt-3 max-w-xl text-copy text-body">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">{children}</div>
      </div>
    </Section>
  )
}

/**
 * The page body from data. `order` = [[block, tone], ...]; block: def | set | limits | start | compare | m0..m3.
 * Neighbours of the same tone share one space between them.
 */
export function ProductBody({ data, visual, order = visual.order }) {
  return order.map(([key, tone = 'white'], i, all) => {
    const dark = tone === 'night'
    const joined = i > 0 && (all[i - 1][1] || 'white') === tone
    const body = {
      def: () => <Definition text={data.quickAnswer} proof={visual.proof} />,
      set: () => <SetList set={data.set} dark={dark} />,
      limits: () => <Limits limits={data.limits} dark={dark} />,
      start: () => <Start start={data.start} />,
      compare: () => <CompareTable compare={data.compare} />,
    }[key] || (() => <Moment m={visual.moments[+key.slice(1)]} dark={dark} />)
    return (
      <Section key={key} id={key === 'compare' ? 'compare' : undefined} tone={tone} className={cn('py-12 md:py-20 2xl:py-28', key === 'def' && 'py-10 md:py-20 2xl:py-24', joined && 'pt-0 md:pt-0 2xl:pt-0')}>
        {body()}
      </Section>
    )
  })
}
