import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Pause, Play } from 'lucide-react'
import { SiWhatsapp } from 'react-icons/si'
import { hero } from '../../data/home'
import { brand, whatsappLink } from '../../data/site'

// The poster paints first (LCP). After the page has loaded we attach one encode: below 1024px a
// square crop of the cards, above it the full frame. Visitors who prefer reduced motion, have Data
// Saver on or are on a 3G-or-slower connection keep the poster.
const AV1 = 'video/mp4; codecs="av01.0.04M.08"'
const slowLink = () => !!navigator.connection && (navigator.connection.saveData || /2g|3g/.test(navigator.connection.effectiveType || ''))

function pickVideo() {
  if (window.innerWidth < 1024) {
    // phones: AV1 is about 0.4 MB, the H.264 copy (for browsers without AV1) about 0.65 MB
    const av1 = document.createElement('video').canPlayType(AV1) === 'probably'
    return `/home/hero-phone-v2${av1 ? '-av1' : ''}.mp4#t=2.4`
  }
  const w = window.innerWidth * Math.min(window.devicePixelRatio || 1, 2)
  return w <= 1500 ? '/home/hero-flow-720.mp4#t=4.2' : '/home/hero-flow-1080.mp4#t=4.2'
}

const PICTURE = 'absolute inset-0 h-full w-full object-cover'

export default function Hero() {
  const [src, setSrc] = useState(null)
  const [shown, setShown] = useState(false)
  const [paused, setPaused] = useState(false)
  const video = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || slowLink()) return undefined
    let t
    const start = () => { t = setTimeout(() => setSrc(pickVideo()), 300) }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    // Crossing 1024px (a tablet turned round) swaps the encode with the layout.
    const mq = window.matchMedia('(min-width: 1024px)')
    const swap = () => setSrc((s) => s && pickVideo())
    mq.addEventListener?.('change', swap)
    return () => { clearTimeout(t); window.removeEventListener('load', start); mq.removeEventListener?.('change', swap) }
  }, [])

  const toggle = () => {
    const v = video.current
    if (!v) return
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }

  return (
    <section data-tone="dark" className="agx-hero relative overflow-hidden text-white">
      <div className="agx-hero-text container-x">
        <div className="agx-hero-copy">
          <h1 className="text-hero text-white">
            {hero.heading[0]} <span className="block">{hero.heading[1]}</span>
          </h1>
          <p className="mt-4 max-w-[36ch] text-balance text-lead text-white/80 lg:mt-6">{hero.body}</p>
          <div className="mt-6 flex gap-3 max-[359px]:gap-2 max-[359px]:[&>*]:px-3.5 lg:mt-9">
            <Link to={brand.book.to} className="btn-primary whitespace-nowrap">{brand.book.label}</Link>
            <a href={whatsappLink(hero.whatsapp)} target="_blank" rel="noopener noreferrer" className="btn whitespace-nowrap border border-white/30 text-white hover:border-white focus-visible:ring-offset-ink">
              <SiWhatsapp className="h-[18px] w-[18px] shrink-0" aria-hidden />
              <span><span className="sr-only lg:not-sr-only">Message on </span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      <div className="agx-hero-film">
        <picture>
          <source media="(max-width: 1023px)" srcSet="/home/hero-phone-poster-v1.webp" width="780" height="780" />
          <img
            src="/home/hero-flow-poster.webp"
            alt="AGENTiX on screen: a WhatsApp enquiry is answered and saved as a lead in the CRM"
            width="1600" height="900" fetchpriority="high" decoding="async" className={PICTURE}
          />
        </picture>
        {src && (
          <video
            key={src} ref={video} src={src} autoPlay muted loop playsInline preload="auto" aria-hidden tabIndex={-1}
            onPlaying={() => { setShown(true); setPaused(false) }} onPause={() => setPaused(true)}
            className={`${PICTURE} transition-opacity duration-500 ${shown ? 'opacity-100' : 'opacity-0'}`}
          />
        )}
      </div>

      {src && (
        <button type="button" onClick={toggle} aria-label={paused ? 'Play the video' : 'Pause the video'} className="agx-hero-pause">
          {paused ? <Play className="h-4 w-4" aria-hidden /> : <Pause className="h-4 w-4" aria-hidden />}
        </button>
      )}
    </section>
  )
}
