import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Phone, Plus } from 'lucide-react'
import { SiWhatsapp } from 'react-icons/si'
import Seo from '../components/common/Seo'
import Section from '../components/common/Section'
import SectionHeading from '../components/common/SectionHeading'
import BookingCard from '../components/landing/BookingCard'
import FlowDemo from '../components/landing/FlowDemo'
import { SceneStage, ChatScene, ScreenFrame } from '../components/scenes'
import { meta, hero, flow, call, work, faqs, finalCta } from '../data/landing'
import { leadership } from '../data/leadership'
import { contactInfo, whatsappLink } from '../data/site'
import { loadAds, track } from '../lib/analytics'
import { cn } from '../lib/cn'

const WA_TEXT = 'Hi AGENTiX, I saw your ad and want to know how AI can automate my business.'
const ON_DARK = 'border border-white/25 text-white hover:border-white/70 focus-visible:ring-offset-night'

function useLpBody() {
  useEffect(() => {
    document.body.classList.add('agx-lp')
    loadAds()
    // in-page links (#book, #faq …) scroll smoothly without adding history entries
    const onClick = (e) => {
      const a = e.target.closest && e.target.closest('a[href^="#"]')
      if (!a || a.getAttribute('href').length < 2 || e.defaultPrevented || e.metaKey || e.ctrlKey) return
      const el = document.getElementById(a.getAttribute('href').slice(1))
      if (!el) return
      e.preventDefault()
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
      if (a.getAttribute('href') === '#book') track('lp_cta_click', { cta: (a.textContent || '').trim().slice(0, 40) })
    }
    document.addEventListener('click', onClick)
    return () => { document.removeEventListener('click', onClick); document.body.classList.remove('agx-lp') }
  }, [])
}

// True while a booking card is on screen: the "Book a free demo" shortcuts step aside then,
// so they never repeat the card's own button or cover its slots.
function useCardOnScreen() {
  const [on, setOn] = useState(true)
  useEffect(() => {
    const cards = ['book', 'book-2'].map((id) => document.getElementById(id)).filter(Boolean)
    const seen = new Map()
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => seen.set(e.target, e.isIntersecting))
      setOn([...seen.values()].some(Boolean))
    }, { rootMargin: '-80px 0px -72px 0px' })
    cards.forEach((c) => io.observe(c))
    return () => io.disconnect()
  }, [])
  return on
}

function LpHeader({ cardOnScreen }) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 4)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header data-tone="dark" className={cn('absolute inset-x-0 top-0 z-50 lg:fixed', scrolled && 'lg:bg-night')}>
      <div className="container-x flex h-16 items-center justify-between gap-4 lg:h-[72px]">
        <Link to="/" aria-label="AGENTiX home" className="shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"><img src="/agentix-logo-white.png" alt="AGENTiX" width="300" height="125" className="h-10 w-auto lg:h-11" /></Link>
        <div className="flex items-center gap-6">
          <a href={contactInfo.phoneHref} aria-label={`Call ${contactInfo.phone}`} className="-mr-2 inline-flex min-h-[44px] items-center gap-2 rounded px-2 text-[15px] font-semibold tabular-nums text-white hover:text-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:mr-0">
            <Phone className="h-4 w-4" aria-hidden /> {contactInfo.phone}
          </a>
          <a href="#book" className={cn('btn-primary hidden focus-visible:ring-offset-night', !cardOnScreen && 'lg:inline-flex')}>Book a free demo</a>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <SceneStage tone="dark" rounded={false} className="!p-0">
      <section className="container-x grid gap-7 pb-12 pt-[88px] md:gap-10 md:pb-16 md:pt-[104px] lg:grid-cols-[minmax(0,1fr)_minmax(0,400px)] lg:gap-14 lg:pb-20 lg:pt-[120px] xl:grid-cols-[minmax(0,1fr)_minmax(0,540px)] xl:gap-20 3xl:grid-cols-[minmax(0,1fr)_minmax(0,620px)] 3xl:pb-28 3xl:pt-[168px]">
        <div>
          <h1 className="max-w-[11em] text-display text-white lg:text-hero">{hero.h1}</h1>
          <p className="mt-4 max-w-[34em] text-copy text-white/75 md:text-lead lg:mt-6">{hero.lead}</p>
          {/* the site's orange line: a message on the left leads to the calendar on the right */}
          <div className="mt-9 hidden items-center lg:flex">
            <ChatScene className="max-w-[400px] shrink-0 lg:max-xl:!max-w-none" customer="Neha Verma" messages={hero.chat} label="Sample WhatsApp chat: a clinic asks for a demo and the AI agent offers to book a time" />
            <span className="relative -mr-20 hidden h-20 min-w-0 flex-1 -translate-y-1/2 xl:block 3xl:h-[180px]" aria-hidden>
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
                <path d="M0 100C55 100 45 0 100 0" fill="none" stroke="#F26522" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              </svg>
              <span className="absolute -right-[5px] -top-[5px] z-10 h-2.5 w-2.5 rounded-full bg-accent ring-[3px] ring-white" />
            </span>
          </div>
        </div>
        <div>
          <BookingCard id="book" />
          <a href={whatsappLink(WA_TEXT)} target="_blank" rel="noopener noreferrer" className={cn('btn mt-4 w-full lg:hidden', ON_DARK)}>
            <SiWhatsapp className="h-5 w-5" aria-hidden /> Message on WhatsApp
          </a>
        </div>
      </section>
    </SceneStage>
  )
}

function Flow() {
  return (
    <Section id="demo" tone="alt" className="scroll-mt-16">
      <SectionHeading heading={flow.heading} sub={flow.sub} />
      <div className="mt-6 lg:mt-8"><FlowDemo /></div>
      <p className="mt-6 text-copy text-heading lg:text-center">{flow.outro}</p>
    </Section>
  )
}

function Call() {
  const people = leadership.members.filter((m) => m.image)
  return (
    <Section>
      <SectionHeading heading={call.heading} />
      <ol className="relative mt-8 grid gap-7 lg:mt-12 lg:grid-cols-3 lg:gap-10">
        {call.steps.map((s, i) => (
          <li key={s.t} className="relative pl-8 lg:pl-0 lg:pt-9">
            {i < call.steps.length - 1 && <span aria-hidden className="absolute -bottom-7 left-[5px] top-2 w-0.5 bg-accent lg:-right-10 lg:bottom-auto lg:left-0 lg:top-[5px] lg:h-0.5 lg:w-auto" />}
            <span aria-hidden className="absolute left-0 top-2 h-3 w-3 rounded-full bg-accent ring-4 ring-white lg:top-0" />
            <h3 className="text-h3">{s.t}</h3>
            <p className="mt-1.5 max-w-[26em] text-copy">{s.d}</p>
          </li>
        ))}
      </ol>
      <div className="mt-12 border-t border-line pt-8 xl:mt-16 xl:grid xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] xl:items-center xl:gap-10">
        <h3 className="text-h3 xl:max-w-[12em]">{call.founders}</h3>
        <ul className="mt-6 grid gap-5 sm:grid-cols-3 xl:mt-0">
          {people.map((p) => (
            <li key={p.name} className="flex items-center gap-4">
              <img src={p.image} alt={p.name} width="480" height="480" loading="lazy" decoding="async" className="h-16 w-16 shrink-0 rounded-full object-cover xl:h-20 xl:w-20" />
              <div className="min-w-0">
                <p className="font-semibold text-heading">{p.name}</p>
                <p className="text-caption">{p.role}</p>
                <p className="text-caption">{p.qualification}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

function Work() {
  return (
    <Section id="results" tone="alt" className="overflow-hidden">
      <SectionHeading heading={work.heading} sub={work.sub} />
      {/* phone: swipe row, the next screen always peeks in; from lg: the phone stands between two desktops */}
      <ul tabIndex={0} aria-label="Projects" className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 items-start gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:mt-12 lg:grid lg:items-end lg:grid-cols-[minmax(0,1fr)_minmax(0,250px)_minmax(0,1fr)] lg:gap-12 lg:overflow-visible lg:px-0 lg:pb-0 3xl:grid-cols-[minmax(0,1fr)_minmax(0,320px)_minmax(0,1fr)]">
        {work.items.map((w) => (
          <li key={w.shot} className={cn('shrink-0 snap-start lg:w-auto', w.shot === 'gym-crm-today' ? 'w-[calc(100vw-48px)] max-w-[340px] lg:max-w-none' : 'w-[calc(100vw-48px)] max-w-[460px] lg:max-w-none')}>
            <ScreenFrame name={w.shot} alt={w.alt} className={w.shot === 'gym-crm-today' ? '!max-w-[272px] lg:!max-w-[320px]' : undefined} />
            <h3 className="mt-5 flex flex-wrap items-baseline justify-between gap-x-3 text-h4">{w.name} <span className="font-body text-caption font-semibold text-body">{w.status}</span></h3>
            <p className="mt-1 min-h-[3em] text-caption">{w.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

function Faq() {
  return (
    <Section id="faq" className="scroll-mt-16" containerClassName="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-10">
      <SectionHeading heading="Before you book" />
      <div className="divide-y divide-line border-y border-line">
        {faqs.map((f, i) => (
          <details key={f.q} open={i === 0} className="group">
            <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-h4 text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent [&::-webkit-details-marker]:hidden">
              <h3 className="font-body text-h4">{f.q}</h3>
              <Plus className="h-5 w-5 shrink-0 text-body transition-transform duration-200 group-open:rotate-45" aria-hidden />
            </summary>
            <p className="max-w-[44em] pb-6 text-copy">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}

function FinalCta() {
  return (
    <section data-tone="dark" className="bg-night pb-12 pt-14 md:py-20 lg:py-24">
      <div className="container-x grid gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,400px)] lg:grid-rows-[1fr_1fr] lg:gap-x-14 lg:gap-y-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,540px)] xl:gap-x-20 3xl:grid-cols-[minmax(0,1fr)_minmax(0,620px)]">
        <h2 className="max-w-[10em] text-display text-white lg:self-end">{finalCta.heading}</h2>
        <div className="order-last lg:order-none lg:col-start-1 lg:row-start-2">
          <p className="max-w-[30em] text-copy text-white/75 md:text-lead">{finalCta.body}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={whatsappLink(WA_TEXT)} target="_blank" rel="noopener noreferrer" className={cn('btn flex-1 whitespace-nowrap sm:flex-none', ON_DARK)}><SiWhatsapp className="h-5 w-5" aria-hidden /> Message on WhatsApp</a>
            <a href={contactInfo.phoneHref} className={cn('btn flex-1 whitespace-nowrap tabular-nums sm:flex-none', ON_DARK)}><Phone className="h-4 w-4" aria-hidden /> {contactInfo.phone}</a>
          </div>
        </div>
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1"><BookingCard id="book-2" /></div>
      </div>
    </section>
  )
}

function LpFooter() {
  const link = 'inline-flex min-h-[44px] items-center text-white/75 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'
  return (
    <footer data-tone="dark" className="bg-night pb-24 text-caption text-white/75 md:pb-8">
      <div className="container-x">
        <div className="flex flex-col gap-4 border-t border-white/10 pt-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-[40em]">{contactInfo.address}<br /><a href={`mailto:${contactInfo.email}`} className={link}>{contactInfo.email}</a></p>
          <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-6">
            <Link to="/privacy" className={link}>Privacy Policy</Link>
            <Link to="/terms" className={link}>Terms</Link>
            <Link to="/" className={link}>Main website</Link>
            <span>© {new Date().getFullYear()} AGENTiX</span>
          </nav>
        </div>
      </div>
    </footer>
  )
}

function MobileBar({ hidden }) {
  const icon = 'flex h-12 w-12 items-center justify-center rounded-[10px] border border-line text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'
  return (
    <div className={cn('fixed inset-x-0 bottom-0 z-[60] border-t border-line bg-white px-3 pt-2 transition-[transform,visibility] duration-200 lg:hidden', hidden && 'invisible translate-y-full')} style={{ paddingBottom: 'calc(0.5rem + env(safe-area-inset-bottom))' }}>
      <div className="mx-auto grid max-w-xl grid-cols-[auto_auto_1fr] gap-2">
        <a href={contactInfo.phoneHref} aria-label={`Call ${contactInfo.phone}`} className={icon}><Phone className="h-5 w-5" aria-hidden /></a>
        <a href={whatsappLink(WA_TEXT)} target="_blank" rel="noopener noreferrer" aria-label="Message on WhatsApp" className={icon}><SiWhatsapp className="h-5 w-5" aria-hidden /></a>
        <a href="#book" className="btn-primary">Book a free demo</a>
      </div>
    </div>
  )
}

export default function LandingPage() {
  useLpBody()
  const cardOnScreen = useCardOnScreen()
  return (
    <>
      <Seo title={meta.title} description={meta.description} noindex />
      <LpHeader cardOnScreen={cardOnScreen} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Flow />
        <Call />
        <Work />
        <Faq />
        <FinalCta />
      </main>
      <LpFooter />
      <MobileBar hidden={cardOnScreen} />
    </>
  )
}
