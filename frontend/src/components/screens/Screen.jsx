import { lazy, Suspense } from 'react'
import { clsx } from 'clsx'

// The drawings are their own download, fetched by the first page that shows one.
const LiveScreen = lazy(() => import('./LiveScreen'))
const PHONES = ['gym-crm-today', 'gym-crm-members', 'restoration-platform-survey-app']

/** LiveScreen, loaded on demand. The empty box holds about the same space so the page does not jump. */
export default function Screen(props) {
  const phone = PHONES.includes(props.name)
  return (
    <Suspense fallback={<div aria-hidden className={clsx('w-full rounded-card bg-surface-alt', phone ? 'mx-auto aspect-[1/2] max-w-[320px]' : 'aspect-[4/5] sm:aspect-[4/3]', props.className)} style={props.style} />}>
      <LiveScreen {...props} />
    </Suspense>
  )
}
