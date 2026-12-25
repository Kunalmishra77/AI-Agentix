import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { SiWhatsapp, SiInstagram } from 'react-icons/si'
import { Phone, UserRound, CalendarDays, ReceiptText, BarChart3, FileText, ListChecks, Megaphone, Globe, Check, Columns3 } from 'lucide-react'
import { clsx } from 'clsx'
import './scenes.css'

/** SceneStage sets tone; FlowScene also switches off the children's own motion, label and sample note. */
export const SceneContext = createContext({ tone: undefined, nested: false })

const useIsoLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect
const firstPath = typeof window === 'undefined' ? '' : window.location.pathname

/** undefined = finished picture (SSR, no JS, reduced motion), then 'armed' until in view, 'run' once, then undefined again. */
export function usePlay(enabled = true) {
  const ref = useRef(null)
  const [state, setState] = useState()
  useIsoLayout(() => {
    const el = ref.current
    if (!enabled || !el || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    // Prerendered page, already on screen: the visitor has seen it finished, so do not blank it.
    const r = el.getBoundingClientRect()
    const seen = document.getElementById('root')?.dataset.ssr === '1' && window.location.pathname === firstPath && r.top < window.innerHeight
    if (seen) return undefined
    setState('armed')
    let done
    const io = new IntersectionObserver((es) => {
      if (!es.some((e) => e.isIntersecting)) return
      setState('run')
      io.disconnect()
      done = setTimeout(() => setState(undefined), 5000) // back to the plain finished picture, nothing left animating
    }, { threshold: 0.25 })
    io.observe(el)
    return () => { io.disconnect(); clearTimeout(done) }
  }, [enabled])
  return [ref, state]
}

export function useTone(tone) {
  const ctx = useContext(SceneContext)
  return tone || ctx.tone || 'dark'
}

/** Outer shell of every scene: one picture for assistive tech, its mock text hidden and kept out of search snippets. */
export function Scene({ tone, className, label, play = true, active, children }) {
  const { nested } = useContext(SceneContext)
  const [ref, state] = usePlay(play && !nested)
  const a11y = nested ? {} : { role: 'img', 'aria-label': label }
  return (
    <div ref={ref} className={clsx('sc', className)} data-tone={useTone(tone)} data-play={state} data-nosnippet="" {...a11y}>
      <div className="sc-in" aria-hidden="true">
        <div className="sc-card" data-active={active ? '' : undefined}>{children}</div>
      </div>
    </div>
  )
}

const ICONS = {
  whatsapp: SiWhatsapp, instagram: SiInstagram, call: Phone, website: Globe, lead: UserRound, calendar: CalendarDays,
  invoice: ReceiptText, chart: BarChart3, document: FileText, list: ListChecks, campaign: Megaphone, pipeline: Columns3,
}
/** Small app icon. `icon` is a name from ICONS or any lucide/react-icons component. */
export function Icon({ icon = 'list', small, brand }) {
  const I = typeof icon === 'string' ? ICONS[icon] || ListChecks : icon
  const k = brand ? 'brand' : typeof icon === 'string' ? icon : undefined
  return <span className="sc-ic" data-k={k} data-sm={small ? '' : undefined}><I /></span>
}

export const initials = (name = '') => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()
export const Avatar = ({ name }) => <span className="sc-av">{initials(name)}</span>

/** kind: hot (orange) | ok (green) | info (blue) | warn (amber) | muted */
export const Chip = ({ kind = 'muted', children }) => <span className="sc-chip" data-k={kind}>{children}</span>
export const Tick = () => <span className="sc-tickmark"><Check strokeWidth={3} /></span>

export function Head({ icon, avatar, brand, title, sub, end }) {
  return (
    <div className="sc-head">
      {avatar ? <Avatar name={avatar} /> : icon && <Icon icon={icon} brand={brand} />}
      <span className="sc-fill">
        <span className="sc-title">{title}</span>
        {sub && <span className="sc-s sc-m">{sub}</span>}
      </span>
      {end && (typeof end === 'string' ? <span className="sc-end">{end}</span> : end)}
    </div>
  )
}

export function Foot({ note, sample = 'Sample data' }) {
  const { nested } = useContext(SceneContext)
  const s = nested ? null : sample
  if (!note && !s) return null
  return <div className="sc-foot">{note && <span>{note}</span>}{s && <span data-sample="">{s}</span>}</div>
}

/** Rupees with Indian grouping; paise only when there are any. Same output on server and client. */
export function inr(n) {
  const [r, p] = (Math.round(Math.abs(n) * 100) / 100).toFixed(2).split('.')
  const g = r.length > 3 ? r.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + r.slice(-3) : r
  return `${n < 0 ? '-' : ''}₹${g}${p === '00' ? '' : '.' + p}`
}
export const num = (n) => inr(n).replace('₹', '')
