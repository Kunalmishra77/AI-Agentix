import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, m as motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowLeft, Pause, Play } from 'lucide-react'
import Section from '../common/Section'
import Placeholder from '../common/Placeholder'
import Reveal from '../common/Reveal'
import { caseStudies } from '../../data/home'
import { cn } from '../../lib/cn'

export default function CaseStudies() {
  const items = caseStudies.items
  const [active, setActive] = useState(0)
  // AGX-022: auto-advance pauses on hover / keyboard focus, has a visible pause
  // button, and never runs for visitors who prefer reduced motion.
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const reduceMotion = useReducedMotion()
  const [stopped, setStopped] = useState(false)
  const autoplay = !reduceMotion && !stopped
  const c = items[active]

  useEffect(() => {
    if (!autoplay || hovered || focused) return
    const id = setInterval(() => setActive((i) => (i + 1) % items.length), 6000)
    return () => clearInterval(id)
  }, [autoplay, hovered, focused, items.length])

  const go = (dir) => setActive((i) => (i + dir + items.length) % items.length)

  return (
    <Section tone="dark">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <Reveal>
          <span className="mb-5 block h-1 w-10 rounded-full bg-accent" aria-hidden />
          <h2 className="text-h2 max-w-2xl text-white">{caseStudies.eyebrow}</h2>
          <p className="mt-3 max-w-2xl text-lg font-semibold text-white/75 md:text-xl">{caseStudies.heading}</p>
        </Reveal>
        <Link to="/case-studies" className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-white hover:text-accent">
          View all case studies
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <div
        className="mt-12 grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
        role="region"
        aria-roledescription="carousel"
        aria-label="Case studies"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false) }}
      >
        {/* image */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="group relative overflow-hidden rounded-2xl"
          >
            {c.image ? (
              <div className="relative aspect-[4/3]">
                <img src={c.image} alt={`${c.client} — ${c.industry}`} loading="lazy" decoding="async" width="960" height="720" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
              </div>
            ) : (
              <Placeholder
                label={`case-study-image: ${c.client}`}
                dark
                ratio="4/3"
                className="transition-transform duration-500 group-hover:scale-105"
              />
            )}
            <span className="absolute bottom-4 right-4 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-heading shadow">
              {c.industry}
            </span>
          </motion.div>
        </AnimatePresence>

        {/* content */}
        <div>
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              aria-live={autoplay ? 'off' : 'polite'}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.4 }}
            >
              <h3 className="text-2xl font-bold text-white md:text-3xl">{c.client}</h3>
              <div className="mt-5 space-y-3">
                <p className="text-sm leading-relaxed text-ink-muted">
                  <span className="font-semibold text-white/90">Challenge: </span>{c.challenge}
                </p>
                <p className="text-sm leading-relaxed text-ink-muted">
                  <span className="font-semibold text-white/90">Solution: </span>{c.solution}
                </p>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
                {c.stats.map((s) => (
                  <div key={s.k} className="min-w-0">
                    <div className="text-xl font-extrabold text-accent sm:text-2xl md:text-3xl">{s.v}</div>
                    <div className="mt-1 text-xs leading-tight text-ink-muted">{s.k}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* controls */}
          <div className="mt-8 flex items-center gap-4">
            <div className="flex gap-2">
              {!reduceMotion && (
                <button
                  type="button"
                  onClick={() => setStopped((v) => !v)}
                  aria-label={stopped ? 'Play case study slideshow' : 'Pause case study slideshow'}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-accent hover:bg-accent"
                >
                  {stopped ? <Play className="h-4 w-4" aria-hidden /> : <Pause className="h-4 w-4" aria-hidden />}
                </button>
              )}
              <button onClick={() => go(-1)} aria-label="Previous case study" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-accent hover:bg-accent">
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button onClick={() => go(1)} aria-label="Next case study" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-accent hover:bg-accent">
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <div className="flex flex-wrap">
              {items.map((x, i) => (
                <button
                  key={x.client}
                  onClick={() => setActive(i)}
                  aria-label={`Show case study ${i + 1}: ${x.client}`}
                  aria-current={i === active ? 'true' : undefined}
                  className="group flex h-10 min-w-[24px] items-center justify-center px-1"
                >
                  <span className={cn('block h-2 rounded-full transition-all', i === active ? 'w-7 bg-accent' : 'w-2 bg-white/25 group-hover:bg-white/45')} />
                </button>
              ))}
            </div>
            <span className="ml-auto text-xs font-medium text-ink-muted">
              {String(active + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>
    </Section>
  )
}
