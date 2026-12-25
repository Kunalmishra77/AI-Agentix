import { useEffect, useRef, useState, useCallback } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, m as motion } from 'framer-motion'
import { SiWhatsapp } from 'react-icons/si'
import { X, Send, ArrowRight, Mic, Volume2, VolumeX } from 'lucide-react'
import { whatsappLink } from '../../data/site'
import { track } from '../../lib/analytics'
import ContactDock from '../layout/ContactDock'

const GREETING = "Hi! I'm the AGENTiX assistant. Ask me about our AI solutions, industries, technology or how to get started. I can also take you straight to the right page."

// Web Speech API (feature-detected; absent on some browsers)
const SpeechRecognitionAPI = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition)
const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window

// Best-effort "which section is the visitor looking at" — the section nearest the
// top third of the viewport — so answers can be context-aware.
function currentSection() {
  if (typeof document === 'undefined') return null
  const secs = [...document.querySelectorAll('main section')]
  const anchor = window.innerHeight * 0.3
  let best = null, bestDist = Infinity
  for (const s of secs) {
    const r = s.getBoundingClientRect()
    if (r.bottom < 40 || r.top > window.innerHeight) continue
    const dist = Math.abs(r.top - anchor)
    if (dist < bestDist) { bestDist = dist; best = s }
  }
  if (!best) return null
  return best.id || best.querySelector('h1,h2,h3')?.textContent?.trim()?.slice(0, 70) || null
}

// smooth-scroll to an in-page section after navigation, with a brief highlight
function goToAnchor(anchor) {
  if (!anchor) return
  const id = anchor.replace('#', '')
  let tries = 0
  const tick = () => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      el.style.transition = 'box-shadow .4s ease'
      el.style.boxShadow = '0 0 0 3px rgba(242,101,34,.55)'
      setTimeout(() => { el.style.boxShadow = '' }, 1600)
      return
    }
    if (tries++ < 12) setTimeout(tick, 90)
  }
  setTimeout(tick, 350)
}

export default function AssistantWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([{ role: 'assistant', text: GREETING }])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [listening, setListening] = useState(false)
  const [speakOn, setSpeakOn] = useState(false)
  const panelRef = useRef(null)
  const scrollRef = useRef(null)
  const recRef = useRef(null)
  const sendRef = useRef(null)
  const location = useLocation()
  const navigate = useNavigate()

  const speak = useCallback((text) => {
    if (!speakOn || !canSpeak || !text) return
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = 'en-IN'; u.rate = 1.03; u.pitch = 1
    window.speechSynthesis.speak(u)
  }, [speakOn])

  // autoscroll to latest message
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, busy])

  // The launchers live in ContactDock and StickyActionBar and send this event. Focus moves into the
  // panel on open and back to the launcher on close.
  const openRef = useRef(false)
  const openerRef = useRef(null)
  useEffect(() => {
    const onToggle = () => {
      if (!openRef.current) { track('assistant_open'); openerRef.current = document.activeElement }
      setOpen(!openRef.current)
    }
    window.addEventListener('agx:assistant-toggle', onToggle)
    return () => window.removeEventListener('agx:assistant-toggle', onToggle)
  }, [])
  useEffect(() => {
    if (open) setTimeout(() => panelRef.current?.querySelector('[data-close]')?.focus({ preventScroll: true }), 30)
    else if (openRef.current && openerRef.current?.isConnected) openerRef.current.focus({ preventScroll: true })
    openRef.current = open
  }, [open])

  // Esc + click-outside close (desktop)
  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    const onDown = (e) => {
      if (window.innerWidth >= 768 && panelRef.current && !panelRef.current.contains(e.target) && !e.target.closest?.('[data-assistant-toggle]')) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onDown)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onDown) }
  }, [open])

  const send = useCallback(async (text) => {
    const q = (text ?? input).trim()
    if (!q || busy) return
    setInput('')
    setMessages((m) => [...m, { role: 'user', text: q }])
    setBusy(true)
    try {
      const history = messages.slice(-6).map((m) => ({ role: m.role, content: m.text }))
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: q, history, context: { route: location.pathname, section: currentSection() } }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.reply) {
        const msg = res.status === 429
          ? 'You are sending messages quickly. Please wait a few seconds and try again.'
          : 'I had trouble answering just now. Please try again, or message us on WhatsApp.'
        setMessages((m) => [...m, { role: 'assistant', text: msg }])
        return
      }
      const reply = data.reply
      setMessages((m) => [...m, { role: 'assistant', text: reply, action: data.action }])
      speak(reply)
      // only plain internal paths (defence in depth on top of the server allow-list)
      const anchor = /^#[a-z0-9-]+$/i.test(data.action?.anchor || '') ? data.action.anchor : ''
      if (data.action?.navigate && /^\/[a-z0-9/-]*$/i.test(data.action.navigate)) {
        navigate(data.action.navigate + anchor)
        goToAnchor(anchor)
      }
    } catch {
      setMessages((m) => [...m, { role: 'assistant', text: 'I had trouble connecting. Please try again, or reach us on WhatsApp.' }])
    } finally {
      setBusy(false)
    }
  }, [input, busy, messages, location.pathname, navigate, speak])
  sendRef.current = send

  // Voice input (speech-to-text). Fills the field live, auto-sends on finish.
  const toggleMic = useCallback(() => {
    if (!SpeechRecognitionAPI) return
    if (listening) { recRef.current?.stop(); return }
    const rec = new SpeechRecognitionAPI()
    rec.lang = 'en-IN'
    rec.interimResults = true
    rec.continuous = false
    let finalText = ''
    rec.onresult = (e) => {
      let interim = ''
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const t = e.results[i][0].transcript
        if (e.results[i].isFinal) finalText += t; else interim += t
      }
      setInput((finalText + interim).trim())
    }
    rec.onend = () => {
      setListening(false)
      const text = finalText.trim()
      if (text) { setInput(''); sendRef.current?.(text) }
    }
    rec.onerror = () => setListening(false)
    recRef.current = rec
    setListening(true)
    rec.start()
  }, [listening])

  const waLink = whatsappLink()

  return (
    <>
      <ContactDock />

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              ref={panelRef}
              id="agx-assistant-panel"
              role="dialog"
              aria-label="AI assistant"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ type: 'tween', duration: 0.22, ease: [0.21, 0.5, 0.25, 1] }}
              className="fixed inset-0 z-[70] flex h-[100dvh] w-full flex-col overflow-hidden bg-surface-alt md:inset-auto md:bottom-[calc(1.25rem+var(--agx-sticky-h,0px))] md:right-5 md:h-[540px] md:max-h-[calc(100dvh-7rem)] md:w-[400px] md:rounded-card md:border md:border-line md:shadow-float [@media(max-height:500px)]:!inset-0 [@media(max-height:500px)]:!h-[100dvh] [@media(max-height:500px)]:!max-h-none [@media(max-height:500px)]:!w-full [@media(max-height:500px)]:!rounded-none"
            >
              {/* header */}
              <div data-tone="dark" className="flex items-center gap-1 bg-night py-2.5 pl-5 pr-2.5 text-white">
                <div className="min-w-0 flex-1">
                  <p className="font-display text-h4">AGENTiX assistant</p>
                  <p className="text-[13px] leading-tight text-white/70">Automated answers from our website</p>
                </div>
                {canSpeak && (
                  <button
                    type="button"
                    aria-label={speakOn ? 'Turn off voice replies' : 'Turn on voice replies'}
                    onClick={() => setSpeakOn((v) => { if (v) window.speechSynthesis.cancel(); return !v })}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] text-white/90 hover:bg-white/10"
                  >
                    {speakOn ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
                  </button>
                )}
                <button type="button" data-close aria-label="Close" onClick={() => setOpen(false)} className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] text-white/90 hover:bg-white/10">
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* AI + privacy notice (AGX-011) */}
              <p className="border-b border-line bg-white px-5 py-2.5 text-[13px] leading-snug text-body">
                This is an AI assistant. Please don't share sensitive personal information.{' '}
                <Link to="/privacy" onClick={() => setOpen(false)} className="font-semibold text-accent-strong underline underline-offset-2">Privacy Policy</Link>
              </p>

              {/* messages */}
              <div ref={scrollRef} aria-live="polite" className="flex-1 space-y-2.5 overflow-y-auto px-4 py-5">
                {messages.map((m, i) => (
                  <div key={i} className={m.role === 'user' ? 'flex justify-end' : 'flex justify-start'}>
                    <div className={m.role === 'user'
                      ? 'max-w-[82%] rounded-card rounded-br-[4px] bg-night px-4 py-2.5 text-base leading-normal text-white'
                      : 'max-w-[88%] rounded-card rounded-bl-[4px] border border-line bg-white px-4 py-2.5 text-base leading-normal text-heading'}>
                      {m.text}
                      {m.action?.navigate && (
                        <span className="mt-1.5 flex items-center gap-1 text-sm font-semibold text-accent-strong">
                          <ArrowRight className="h-3.5 w-3.5" /> Taking you to {m.action.navigate}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
                {busy && (
                  <div className="flex justify-start">
                    <div className="flex gap-1 rounded-card rounded-bl-[4px] border border-line bg-white px-4 py-4">
                      {[0, 1, 2].map((d) => (
                        <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-body-soft" style={{ animationDelay: `${d * 0.15}s` }} />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* WhatsApp handoff */}
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="flex min-h-[44px] items-center justify-center gap-2 border-t border-line bg-white text-sm font-semibold text-heading transition-colors hover:text-accent-strong">
                <SiWhatsapp className="h-4 w-4" aria-hidden /> Message on WhatsApp
              </a>

              {/* input */}
              <form
                onSubmit={(e) => { e.preventDefault(); send() }}
                className="flex items-center gap-2 border-t border-line bg-white px-3 py-2.5"
                style={{ paddingBottom: 'calc(0.625rem + env(safe-area-inset-bottom))' }}
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={listening ? 'Listening…' : 'Ask anything…'}
                  aria-label="Message"
                  maxLength={1000}
                  className="h-11 min-w-0 flex-1 rounded-[10px] border border-line bg-white px-3.5 text-base text-heading outline-none placeholder:text-body-soft focus:border-accent-strong"
                />
                {SpeechRecognitionAPI && (
                  <button
                    type="button"
                    onClick={toggleMic}
                    aria-label={listening ? 'Stop listening' : 'Voice input'}
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border transition-colors ${listening ? 'border-transparent bg-danger text-white' : 'border-line bg-white text-body hover:text-heading'}`}
                  >
                    <Mic className="h-5 w-5" />
                  </button>
                )}
                <button
                  type="submit"
                  disabled={!input.trim() || busy}
                  aria-label="Send"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-accent-cta text-white transition-colors hover:bg-accent-cta-hover disabled:opacity-40"
                >
                  <Send className="h-5 w-5" />
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
