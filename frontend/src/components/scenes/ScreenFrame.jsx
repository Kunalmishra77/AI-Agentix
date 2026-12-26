import { clsx } from 'clsx'
import { useTone } from './core'
import Screen from '../screens/Screen'
import { hasScreen } from '../screens/name'

// Natural sizes of public/images/work/*.webp. The gym-crm-* shots already contain their phone body.
const SIZES = {
  'agentix-conversations': [800, 578], 'agentix-crm': [800, 400], 'agentix-hims-doctor': [800, 578], 'gym-crm-members': [435, 777], 'gym-crm-today': [435, 777],
  'gym-whatsapp-crm-inbox': [800, 521], 'hair-clinic-platform-doctor-calendar': [800, 578], 'hair-clinic-platform-scan': [800, 330],
  'hospital-website-appointment': [800, 455], 'hospital-website-doctors': [800, 578], 'manufacturer-crm-dashboard': [800, 578],
  'nri-advisory-assessment': [800, 240], 'nri-advisory-portal': [800, 545], 'premium-gym-website-trial': [800, 293], 'resort-booking-book': [800, 395],
  'restoration-platform-survey-app': [610, 450], 'skincare-platform-quiz': [608, 350], 'socialflow-comment-dm': [800, 578], 'socialflow-inbox': [800, 578],
  'socialpush-calendar': [800, 530], 'voicecrm-dashboard': [800, 578], 'yt-automation-pipeline': [800, 578],
}

/** Frame for a real screenshot. `name` is the file name in public/images/work without .webp; or pass src, width and height.
    Never grows past the picture's own width, so it stays sharp. */
export default function ScreenFrame({ name, src = `/images/work/${name}.webp`, alt, width, height, kind, caption, tone = 'light', eager = false, defer, className }) {
  const [w, h] = width && height ? [width, height] : SIZES[name] || [800, 578]
  const k = kind || (h > w ? 'phone' : 'browser')
  const tn = useTone(tone)
  // A redrawn screen replaces the screenshot wherever one exists for this name.
  if (hasScreen(name)) return <Screen name={name} alt={alt} caption={caption} defer={defer} className={clsx('sc-live', className)} />
  return (
    <figure className={clsx('sc-frame', className)} data-tone={tn} data-k={k} style={{ maxWidth: w }}>
      <div className="sc-shell">
        {k === 'browser' && <div className="sc-tab" aria-hidden="true"><i /><i /><i /></div>}
        <img src={src} alt={alt} width={w} height={h} loading={eager ? 'eager' : 'lazy'} decoding="async" />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
