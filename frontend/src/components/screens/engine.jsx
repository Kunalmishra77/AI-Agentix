/*
 * LIVE SCREENS: product screens redrawn in HTML so they stay sharp at any size and show the product working.
 *
 * A screen definition (see groups/social.jsx for the reference):
 *   { kind: 'app' | 'page' | 'phone', steps, ms, brand: { name, letter }, accent: '#hex', title, nav: [[group, [[icon, label]]]], active, Body }
 *   Body is a component receiving { step } (0 .. steps-1). The LAST step must be a complete, meaningful picture:
 *   it is what server rendering, reduced motion and the first paint show.
 *   'app' = sidebar + header + body. 'page' = header-less full body (a website). 'phone' = phone frame, body only.
 *
 * SIZES: never use px, rem or em. 1 design unit is var(--u); write u(13) in style, or calc(var(--u)*13) in CSS.
 *   app/page: design width 760 (ratio 760x540) from 560px of real width; below that 390 (ratio 390x500), sidebar hidden;
 *             below 420px (phones) 340 (ratio 340x470), so type stays readable.
 *   phone:    design width 360 (ratio 360x720); below 300px of real width 300 (ratio 300x620).
 *   Body text 12-13 units, labels never under 10.5. Nothing may spill out: the body clips.
 *   For narrow layout use classes ls-wide (hidden when narrow), ls-narrow (shown only when narrow), ls-cols (columns that stack),
 *   ls-roomy (also hidden at the phone sizes: fewer, bigger things).
 */
import { useEffect, useRef, useState } from 'react'
import { clsx } from 'clsx'

export const u = (n) => `calc(var(--u) * ${n})`

/** Step clock. The finished picture is what a visitor meets while scrolling; after a short look it replays only the
    last part, from a mostly filled step (`from`), so a screen is never blank. Pauses off screen, loops. */
export function useSteps(count, ms = 1100, hold = 3200, still = false, from = Math.ceil((count - 1) * 0.6)) {
  const ref = useRef(null)
  const [step, setStep] = useState(count - 1)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || still || count < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const io = new IntersectionObserver(([e]) => {
      setSeen(e.isIntersecting)
    }, { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [count, still])
  useEffect(() => {
    if (!seen) return undefined
    const t = setTimeout(() => setStep((s) => (s >= count - 1 ? from : s + 1)), step === count - 1 ? hold : ms)
    return () => clearTimeout(t)
  }, [seen, step, count, ms, hold, from])
  return [ref, step]
}

/** Shows children from step `at` (optionally until step `until`), with a short rise-in. Keeps its space unless `collapse`. */
export function Appear({ step, at = 0, until = Infinity, collapse = false, className, style, children }) {
  const on = step >= at && step < until
  if (!on && collapse) return null
  return <div className={clsx('ls-appear', !on && 'is-off', className)} style={style}>{children}</div>
}

/** Text that types itself once `step` reaches `at`. */
export function Typed({ step, at = 0, text, speed = 45 }) {
  const on = step >= at
  const [n, setN] = useState(text.length)
  const was = useRef(on)
  useEffect(() => {
    if (!on) { was.current = false; setN(0); return undefined }
    if (was.current) { setN(text.length); return undefined }
    was.current = true
    let i = 0
    const t = setInterval(() => { i += 1; setN(i); if (i >= text.length) clearInterval(t) }, speed)
    return () => clearInterval(t)
  }, [on, text, speed])
  return <span className={clsx(on && n < text.length && 'ls-caret')}>{text.slice(0, n)}</span>
}

export const Card = ({ className, style, children, title }) => (
  <div className={clsx('ls-card', className)} style={style}>{title && <p className="ls-h">{title}</p>}{children}</div>
)
/** `press` true gives the button a tap ripple: use it on the step where the demo "clicks" it. */
export const Btn = ({ kind = 'solid', press, className, children }) => <span className={clsx('ls-btn', `is-${kind}`, press && 'is-press', className)}>{children}</span>
/** kind: accent ok warn hot info muted */
export const Chip = ({ kind = 'muted', className, children }) => <span className={clsx('ls-chip', `is-${kind}`, className)}>{children}</span>
export const Avatar = ({ name, color, size = 26 }) => (
  <span className="ls-av" style={{ width: u(size), height: u(size), fontSize: u(size * 0.4), background: color }}>{name.split(' ').map((w) => w[0]).slice(0, 2).join('')}</span>
)
/** Chat bubble. side 'in' (left) or 'out' (right, accent). */
export const Bubble = ({ side = 'in', time, children }) => (
  <div className={clsx('ls-bubble', `is-${side}`)}>{children}{time && <i>{time}</i>}</div>
)
export const Dots = () => <div className="ls-bubble is-in ls-dots"><b /><b /><b /></div>
export const Field = ({ label, children, focus, className }) => (
  <label className={clsx('ls-field', focus && 'is-focus', className)}>{label && <span>{label}</span>}<div>{children || '\u00a0'}</div></label>
)
export const Stat = ({ label, value, note }) => (
  <div className="ls-card ls-stat"><span>{label}</span><strong>{value}</strong>{note && <em>{note}</em>}</div>
)
