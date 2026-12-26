import { Crop } from './WorkCover'
import { cn } from '../../lib/cn'
import Screen from '../screens/Screen'
import { hasScreen, screenName } from '../screens/name'

const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'

/** A real screen at reading size. On a phone it shows the main part of the screen; a tap opens the whole picture. */
export default function WorkShot({ image, crop, sizes, eager, dark, className }) {
  const live = screenName(image.src)
  if (hasScreen(live)) {
    return (
      <div className={className}>
        <Screen name={live} alt={image.alt} />
        <p className={cn('mt-3 text-caption', image.phone && 'text-center', dark ? 'text-white/65' : 'text-body')}>{image.caption}</p>
      </div>
    )
  }
  if (image.phone) {
    return (
      <figure className={className}>
        <img src={image.src} width={image.width} height={image.height} alt={image.alt} loading={eager ? 'eager' : 'lazy'} decoding="async" className="h-auto w-full rounded-[9%/5%] shadow-float" />
        <figcaption className={cn('mt-4 text-caption', dark ? 'text-white/65' : 'text-body')}>{image.caption}</figcaption>
      </figure>
    )
  }
  return (
    <figure className={className}>
      <a href={image.src} target="_blank" rel="noopener noreferrer" aria-label={`Open the full picture: ${image.alt}`} className={cn('block overflow-hidden rounded-[12px] border bg-white', dark ? 'border-white/15' : 'border-line', FOCUS)}>
        <Crop image={image} alt={image.alt} eager={eager} sizes={sizes} className="max-md:hidden" />
        <Crop image={image} eager={eager} sizes="180vw" crop={{ ...crop, z: Math.min(crop?.z || 1, 1.7) }} className="max-h-[21rem] md:hidden" />
      </a>
      <figcaption className={cn('mt-3 text-caption', dark ? 'text-white/65' : 'text-body')}>{image.caption}</figcaption>
    </figure>
  )
}
