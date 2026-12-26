import { cn } from '../../lib/cn'
import Screen from '../screens/Screen'
import { hasScreen, screenName } from '../screens/name'

const FULL = { x: 0, y: 0, z: 1 }

/** One screen cropped inside its box: x and y skip a share of the picture, z zooms. The box keeps its own size. */
export function Crop({ image, crop = FULL, sizes, eager, className, alt = '' }) {
  const { x, y, z } = crop
  return (
    <div className={cn('overflow-hidden', className)}>
      <img
        src={image.src} srcSet={image.srcSet} sizes={image.srcSet ? sizes : undefined} width={image.width} height={image.height} alt={alt}
        loading={eager ? 'eager' : 'lazy'} decoding="async" {...(eager ? { fetchpriority: 'high' } : {})}
        className="block h-auto max-w-none"
        style={{ width: `${z * 100}%`, marginLeft: `${-x * z * 100}%`, marginTop: `${(-y * z * 100 * image.height) / image.width}%` }}
      />
    </div>
  )
}

/** Two phone screens, the second behind and lower, both running off the bottom edge. */
function Phones({ images, eager }) {
  return (
    <div className="absolute inset-0 mx-auto max-w-[34rem]">
      {images.map((im, i) => {
        const at = cn('absolute w-[52%]', i ? 'left-[46%] top-[20%]' : 'left-[7%] top-[8%] z-10')
        return hasScreen(screenName(im.src))
          ? <Screen key={im.src} name={screenName(im.src)} still bare className={cn(at, '!m-0')} />
          : <img key={im.src} src={im.src} width={im.width} height={im.height} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" className={cn(at, 'h-auto rounded-[9%/5%] shadow-float')} />
      })}
    </div>
  )
}

/** No picture is published for this project, so the steps of the work itself are the cover. */
function Words({ words, at, small }) {
  return (
    <div className="absolute inset-0 flex flex-col justify-center gap-[2%] rounded-card px-[8%] ring-1 ring-inset ring-white/15 font-display font-semibold leading-none text-white/35 [container-type:inline-size]">
      {words.map((w, i) => <span key={w} className={cn(small ? 'text-[11cqw]' : 'text-[9cqw]', i === at && 'text-accent')}>{w}</span>)}
    </div>
  )
}

/**
 * The picture of a project on its coloured mat. Decorative: the project's name and line stand beside it as text.
 * size 'lg' shows the screen from its top left corner (`zoom` for narrow boxes), 'sm' a readable part of it.
 */
export default function WorkCover({ project, size = 'sm', zoom = 1, sizes, eager, className }) {
  const [first] = project.images
  const lg = size === 'lg'
  return (
    <div className={cn('relative overflow-hidden rounded-card', className)} style={{ backgroundColor: project.mat }} aria-hidden>
      {!first && <Words words={project.words} at={project.at} small={!lg} />}
      {first?.phone && <Phones images={project.images} eager={eager} />}
      {first && !first.phone && hasScreen(screenName(first.src)) && (
        <div className={cn('absolute bottom-0 right-0 overflow-hidden rounded-tl-[10px] bg-white shadow-float transition-transform duration-500 ease-out group-hover:-translate-x-1.5 group-hover:-translate-y-1.5', lg ? 'left-[6%] top-[9%]' : 'left-[9%] top-[11%]')}>
          <Screen name={screenName(first.src)} still bare />
        </div>
      )}
      {first && !first.phone && !hasScreen(screenName(first.src)) && (
        <Crop image={first} sizes={sizes} eager={eager} crop={lg ? { ...FULL, z: zoom } : project.crop}
          className={cn('absolute bottom-0 right-0 rounded-tl-[10px] bg-white shadow-float transition-transform duration-500 ease-out group-hover:-translate-x-1.5 group-hover:-translate-y-1.5', lg ? 'left-[6%] top-[9%]' : 'left-[9%] top-[11%]')} />
      )}
    </div>
  )
}
