import Screen from '../screens/Screen'
import { screenName } from '../screens/name'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, m as motion } from 'framer-motion'
import { Menu, X, ArrowUpRight, ArrowRight, ChevronDown } from 'lucide-react'
import { navGroups, brand, productApp, contactInfo, whatsappLink } from '../../data/site'
import useFocusTrap from '../../lib/useFocusTrap'
import { cn } from '../../lib/cn'
import Logo from './Logo'

const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'

/**
 * Site header. Transparent over a dark hero, white after scroll or while a menu is open.
 * On a page whose top is light, pass tone="light" (white from the start).
 *
 * Desktop menus are disclosure buttons: they open on mouse hover, click, tap, Enter/Space or
 * ArrowDown, and close on Escape, on leaving, or on a click elsewhere. The panels are always in the
 * HTML (visibility: hidden), so every link is a real anchor in the prerendered page.
 */
export default function SiteNav({ tone = 'dark' }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const timer = useRef(null)
  const pinned = useRef(false) // opened by click, tap or key: moving the mouse away does not close it
  const navRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    document.body.style.overflow = 'hidden'
    document.body.classList.add('agx-drawer-open') // hides the floating controls (AGX-023)
    const mq = window.matchMedia('(min-width: 1024px)')
    const onWide = () => mq.matches && setMobileOpen(false)
    mq.addEventListener?.('change', onWide)
    return () => {
      document.body.style.overflow = ''
      document.body.classList.remove('agx-drawer-open')
      mq.removeEventListener?.('change', onWide)
    }
  }, [mobileOpen])

  const later = (fn, ms) => { clearTimeout(timer.current); timer.current = setTimeout(fn, ms) }
  const close = () => { clearTimeout(timer.current); pinned.current = false; setOpen(null) }
  useEffect(() => () => clearTimeout(timer.current), [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      const item = navRef.current?.querySelector(`[data-menu="${open}"]`)
      if (item?.contains(document.activeElement)) item.querySelector('button').focus()
      close()
    }
    const onDown = (e) => { if (!navRef.current?.contains(e.target)) close() }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown) }
  }, [open])

  const hoverIn = (key) => (e) => {
    if (e.pointerType !== 'mouse') return
    if (open === key) { clearTimeout(timer.current); return }
    // a short wait, so crossing a neighbour on the way into a panel does not switch menus
    later(() => { pinned.current = false; setOpen(key) }, open ? 160 : 70)
  }
  const hoverOut = (e) => {
    if (e.pointerType !== 'mouse') return
    if (pinned.current) { clearTimeout(timer.current); return }
    later(() => setOpen(null), 220)
  }
  const toggle = (key) => {
    clearTimeout(timer.current)
    if (open === key && pinned.current) { close(); return }
    pinned.current = true
    setOpen(key)
  }
  const onButtonKey = (key) => (e) => {
    if (e.key !== 'ArrowDown') return
    e.preventDefault()
    const item = e.currentTarget.parentElement
    pinned.current = true
    setOpen(key)
    setTimeout(() => item.querySelector('[data-panel] a')?.focus(), 60)
  }

  const light = tone === 'light' || scrolled || !!open
  const itemCls = (active) => cn(
    'flex h-full items-center gap-1.5 whitespace-nowrap px-3 text-base font-medium transition-colors focus-visible:ring-inset xl:px-4',
    FOCUS,
    active ? 'text-accent-strong' : light ? 'text-heading hover:text-accent-strong' : 'text-white/90 hover:text-white',
  )

  return (
    <header
      data-tone={light ? 'light' : 'dark'}
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200',
        light ? 'border-line bg-white' : 'border-transparent bg-transparent',
      )}
    >
      <div className="container-x flex h-[72px] items-center justify-between">
        <Logo dark={!light} imgClassName="h-11" />

        <nav ref={navRef} aria-label="Main" className="hidden h-full lg:block">
          <ul className="flex h-full">
            {navGroups.map((g) => g.items ? (
              <li
                key={g.key}
                data-menu={g.key}
                className="h-full"
                onPointerEnter={hoverIn(g.key)}
                onPointerLeave={hoverOut}
                onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close() }}
              >
                <button
                  type="button"
                  aria-expanded={open === g.key}
                  aria-controls={`menu-${g.key}`}
                  onClick={() => toggle(g.key)}
                  onKeyDown={onButtonKey(g.key)}
                  className={itemCls(open === g.key)}
                >
                  {g.label}
                  <ChevronDown className={cn('h-4 w-4 opacity-60 transition-transform duration-200', open === g.key && 'rotate-180')} aria-hidden />
                </button>
                <MenuPanel group={g} open={open === g.key} onNavigate={close} />
              </li>
            ) : (
              <li key={g.key} className="h-full" onPointerEnter={(e) => e.pointerType === 'mouse' && open && later(close, 160)}>
                <Link to={g.to} className={itemCls(false)}>{g.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link to={brand.book.to} className="btn-primary hidden whitespace-nowrap lg:inline-flex">{brand.book.label}</Link>

        <button
          type="button"
          className={cn('-mr-2.5 inline-flex h-12 w-12 items-center justify-center rounded-[10px] lg:hidden', FOCUS, light ? 'text-heading' : 'text-white')}
          aria-label="Open menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen(true)}
        >
          <Menu className="h-6 w-6" aria-hidden />
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && <MobileMenu onClose={() => setMobileOpen(false)} />}
      </AnimatePresence>
    </header>
  )
}

function MenuPanel({ group, open, onNavigate }) {
  const { key, title, line, all, items, more, shot, showDesc } = group
  // The preview's drawings are a separate download: fetch them only once this menu has been opened.
  const [opened, setOpened] = useState(false)
  if (open && !opened) setOpened(true)
  return (
    <div
      id={`menu-${key}`}
      data-panel
      className={cn(
        'absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-white shadow-float transition-[opacity,visibility] duration-150',
        open ? 'visible opacity-100' : 'invisible opacity-0',
      )}
    >
      <div className={cn('container-x grid gap-x-10 py-10 xl:gap-x-12', shot ? 'grid-cols-[200px_1fr] xl:grid-cols-[210px_1fr_300px] 2xl:grid-cols-[240px_1fr_360px]' : 'grid-cols-[200px_1fr] xl:grid-cols-[260px_1fr]')}>
        <div className="flex flex-col items-start">
          <p className="font-display text-h3 text-heading">{title}</p>
          <p className="mt-2 text-caption text-body">{line}</p>
          <Link to={all.to} onClick={onNavigate} className={cn('mt-5 inline-flex items-center gap-1.5 rounded text-base font-semibold text-heading underline decoration-line decoration-2 underline-offset-[6px] transition-colors hover:decoration-accent', FOCUS)}>
            {all.label} <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>

        {more ? (
          <div className="grid grid-cols-[1fr_1fr_2fr] gap-x-8">
            <MenuList items={items} onNavigate={onNavigate} strong />
            {more.map((m) => (
              <div key={m.title}>
                <p className="py-2 text-caption text-body-soft">{m.title}</p>
                <MenuList items={m.items} onNavigate={onNavigate} className={m.wide ? 'grid grid-cols-2 gap-x-6' : ''} />
              </div>
            ))}
          </div>
        ) : (
          <MenuList items={items} onNavigate={onNavigate} showDesc={showDesc} strong className="grid grid-cols-3 gap-x-6 gap-y-1" />
        )}

        {shot && (
          <a href={productApp.href} rel="noopener" className={cn('group hidden self-start rounded-card xl:block', FOCUS)}>
            <div className="aspect-[16/10] w-full overflow-hidden rounded-card border border-line bg-white">
              {(open || opened) && <Screen name={screenName(shot.src)} alt={shot.alt} still bare />}
            </div>
            <span className="mt-3 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-base font-semibold text-heading group-hover:text-accent-strong">{productApp.label} <ArrowUpRight className="h-4 w-4" aria-hidden /></span>
              <span className="text-caption text-body-soft">Sample data</span>
            </span>
          </a>
        )}
      </div>
    </div>
  )
}

function MenuList({ items, onNavigate, showDesc, strong, className }) {
  return (
    <ul className={className}>
      {items.map((it) => (
        <li key={it.to}>
          <Link to={it.to} onClick={onNavigate} className={cn('group -mx-3 block rounded-[10px] px-3 py-2 transition-colors hover:bg-surface-alt', FOCUS)}>
            <span className={cn('block text-base text-heading', strong && 'font-semibold')}>{it.label}</span>
            {showDesc && <span className="mt-0.5 block text-caption text-body">{it.desc}</span>}
          </Link>
        </li>
      ))}
    </ul>
  )
}

/** Phone and small-tablet menu: full screen, one group open at a time, actions in thumb reach. */
function MobileMenu({ onClose }) {
  const [section, setSection] = useState(null)
  const ref = useRef(null)
  const closeRef = useRef(null)
  useFocusTrap(ref, true, onClose, closeRef)
  const row = 'flex min-h-[60px] w-full items-center justify-between text-left font-display text-h3 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent'
  const sub = 'flex min-h-[48px] items-center text-copy text-white/80 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent'

  return (
    <motion.div
      ref={ref}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      data-tone="dark"
      className="fixed inset-0 z-50 flex h-[100dvh] flex-col bg-night lg:hidden"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
    >
      <div className="container-x flex h-[72px] shrink-0 items-center justify-between">
        <Logo dark imgClassName="h-11" />
        <button ref={closeRef} type="button" aria-label="Close menu" onClick={onClose} className={cn('-mr-2.5 inline-flex h-12 w-12 items-center justify-center rounded-[10px] text-white', FOCUS)}>
          <X className="h-6 w-6" aria-hidden />
        </button>
      </div>

      <nav aria-label="Site menu" className="container-x flex-1 overflow-y-auto overscroll-contain pb-6">
        <ul className="divide-y divide-white/10 border-y border-white/10">
          {navGroups.map((g) => {
            if (!g.items) return <li key={g.key}><Link to={g.to} onClick={onClose} className={row}>{g.label}</Link></li>
            const on = section === g.key
            const first = g.items.some((i) => i.to === g.all.to) ? [] : [g.all]
            return (
              <li key={g.key}>
                <button type="button" aria-expanded={on} aria-controls={`m-${g.key}`} onClick={() => setSection(on ? null : g.key)} className={row}>
                  {g.label}
                  <ChevronDown className={cn('h-5 w-5 text-white/60 transition-transform duration-200', on && 'rotate-180')} aria-hidden />
                </button>
                <div id={`m-${g.key}`} hidden={!on} className="pb-4">
                  <ul className="grid gap-x-6 sm:grid-cols-2">
                    {[...first, ...g.items].map((it) => <li key={it.to}><Link to={it.to} onClick={onClose} className={sub}>{it.label}</Link></li>)}
                  </ul>
                  {g.more?.map((m) => (
                    <div key={m.title} className="mt-3 border-t border-white/10 pt-3">
                      <p className="text-caption text-ink-muted">{m.title}</p>
                      <ul className="grid grid-cols-2 gap-x-6">
                        {m.items.map((it) => <li key={it.to}><Link to={it.to} onClick={onClose} className={sub}>{it.label}</Link></li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              </li>
            )
          })}
        </ul>
        <a href={productApp.href} rel="noopener" className={cn(sub, 'mt-3 gap-1.5')}>{productApp.label} <ArrowUpRight className="h-4 w-4" aria-hidden /></a>
        <a href={contactInfo.phoneHref} className={cn(sub, 'tabular-nums')}>Call {contactInfo.phone}</a>
      </nav>

      <div className="shrink-0 border-t border-white/10 bg-night">
        <div className="container-x grid gap-2.5 py-4 sm:grid-cols-2" style={{ paddingBottom: 'calc(1rem + env(safe-area-inset-bottom))' }}>
          <Link to={brand.book.to} onClick={onClose} className="btn-primary min-h-[52px]">{brand.book.label}</Link>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn min-h-[52px] border border-white/25 text-white hover:border-white/60">Message on WhatsApp</a>
        </div>
      </div>
    </motion.div>
  )
}
