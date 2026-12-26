import { clsx } from 'clsx'
import { u, useSteps } from './engine'
import { screens } from './registry'
import useMounted from '../../lib/useMounted'
import './screens.css'

/** A redrawn, animated product screen. `name` matches the old screenshot file name; `alt` is what a screen reader hears.
    `defer`: the drawing is decorative (aria-hidden, nosnippet), so the server HTML carries only the sized box and the
    label and the drawing fills in right after hydration. Use it only where that was measured not to shift the page
    (header menu, home Work row) - it keeps the home HTML under 150 KB. */
export default function LiveScreen({ name, alt, caption, className, style, still, bare, defer }) {
  const def = screens[name]
  const [ref, step] = useSteps(def?.steps ?? 1, def?.ms, def?.hold, still)
  const mounted = useMounted() || !defer
  if (!def) return null
  const { kind = 'app', brand, accent, title, nav, active, Body } = def
  return (
    <figure ref={ref} className={clsx('ls-fig', kind === 'phone' && 'ls-phone', bare && 'ls-bare', className)} style={style}>
      <div className="ls-shell" role="img" aria-label={alt || title}>
        {kind !== 'phone' && !bare && <div className="ls-bar" aria-hidden="true"><i /><i /><i /></div>}
        <div className="ls" style={{ '--ls-accent': accent }} aria-hidden="true" data-nosnippet="">
          {mounted && kind === 'app' && (
            <div className="ls-side">
              <div className="ls-brand"><b>{brand.letter}</b>{brand.name}</div>
              {nav.map(([group, items]) => (
                <div key={group}>
                  <p className="ls-group">{group}</p>
                  {items.map(([Icon, label]) => <div key={label} className={clsx('ls-nav', label === active && 'is-on')}><Icon />{label}</div>)}
                </div>
              ))}
            </div>
          )}
          {mounted && <div className="ls-main">
            {kind === 'app' && (
              <div className="ls-top">
                <b className="ls-av ls-brandmini" style={{ width: u(24), height: u(24), borderRadius: u(6), background: accent }}>{brand.letter}</b>
                <strong>{title}</strong>
              </div>
            )}
            <div className="ls-body" style={kind === 'page' ? { padding: 0, gap: 0 } : undefined}><Body step={step} /></div>
          </div>}
        </div>
      </div>
      {caption && <figcaption className="mt-3 text-caption opacity-75">{caption}</figcaption>}
    </figure>
  )
}
