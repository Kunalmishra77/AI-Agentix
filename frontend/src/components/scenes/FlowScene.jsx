import { Children, Fragment, useMemo } from 'react'
import { clsx } from 'clsx'
import { SceneContext, usePlay, useTone } from './core'

function Link({ i, extra }) {
  const [ref, state] = usePlay()
  const up = i % 2 === 1
  return (
    <span ref={ref} className="sc-link" style={{ '--i': i }} data-extra={extra} data-up={up ? '' : undefined} data-play={state}>
      <span className="draw">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d={up ? 'M0 100C60 100 40 0 100 0' : 'M0 0C60 0 40 100 100 100'} /></svg>
        <i className="ln" />
        <i className="dot" />
      </span>
    </span>
  )
}

/** Two or three scenes joined by the orange line. Side by side when there is room, two up and one across on tablets, stacked on phones. */
export default function FlowScene({ items = [], tone, className, label, caption = 'Sample data', widths, phoneCount }) {
  const t = useTone(tone)
  const ctx = useMemo(() => ({ tone: t, nested: true }), [t])
  const nodes = Children.toArray(items).slice(0, 3)
  const cols = nodes.map((_, i) => `${i ? 'clamp(40px, 6cqw, 88px) ' : ''}minmax(0, ${widths?.[i] || 1}fr)`).join(' ')
  const extra = (i) => (phoneCount && i >= phoneCount ? '' : undefined)
  return (
    <SceneContext.Provider value={ctx}>
      <div className={clsx('sc-flow', className)} data-tone={t} data-nosnippet="" role="img" aria-label={label || 'How one enquiry moves through the system, step by step, sample data'}>
        <div className="sc-flowg" aria-hidden="true" data-n={nodes.length} data-trim={phoneCount ? '' : undefined} style={{ '--cols': cols }}>
          {nodes.map((n, i) => (
            <Fragment key={i}>
              {i > 0 && <Link i={i - 1} extra={extra(i)} />}
              <div className="sc-node" data-extra={extra(i)}>{n}</div>
            </Fragment>
          ))}
        </div>
        {caption && <div className="sc-cap" aria-hidden="true">{caption}</div>}
      </div>
    </SceneContext.Provider>
  )
}
