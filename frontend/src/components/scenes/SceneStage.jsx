import { useMemo } from 'react'
import { clsx } from 'clsx'
import { SceneContext } from './core'

/** Backdrop for scenes: the video's night with blue light above and warm light lower right, or plain mist.
    Scenes inside take its tone. `rounded={false}` for full-bleed bands; padding can be overridden with className. */
export default function SceneStage({ tone = 'dark', rounded = true, className, children }) {
  const ctx = useMemo(() => ({ tone, nested: false }), [tone])
  return (
    <SceneContext.Provider value={ctx}>
      <div className={clsx('sc-stage', className)} data-tone={tone} data-round={rounded ? '' : undefined}>{children}</div>
    </SceneContext.Provider>
  )
}
