import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { SendHorizontal } from 'lucide-react'
import { SiWhatsapp } from 'react-icons/si'
import Section from '../common/Section'
import { firstMessage as fm } from '../../data/home'
import { brand, contactInfo, whatsappLink } from '../../data/site'
import { cn } from '../../lib/cn'

/** (g) The page opened with a customer's message; it ends with the visitor's own. The text only goes
    into the WhatsApp link: nothing is stored or sent from this page. */
export default function FirstMessage() {
  const [text, setText] = useState('')
  const send = useRef(null)
  const body = text.trim() ? `Hi AGENTiX, this takes the most time in my business: ${text.trim()}` : 'Hi AGENTiX, I would like to talk about my business.'
  return (
    <Section tone="alt" className="py-12 md:py-24">
      <div className="grid items-center gap-x-20 gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="text-hero">{fm.heading}</h2>
          <p className="mt-5 max-w-[38ch] text-lead">{fm.body}</p>
          <div className="mt-8 hidden lg:block"><Book /></div>
        </div>

        <div className="overflow-hidden rounded-card border border-[#DBE0E9] bg-white shadow-float lg:col-span-6">
          <div className="flex items-center gap-3 border-b border-line px-5 py-4">
            <span className="grid h-10 w-10 place-items-center rounded-[10px] bg-whatsapp text-white"><SiWhatsapp className="h-5 w-5" aria-hidden /></span>
            <p className="leading-snug"><span className="block font-semibold text-heading">AGENTiX on WhatsApp</span><span className="block text-caption">{contactInfo.whatsappDisplay}</span></p>
          </div>
          <div className="bg-[#EEF1F5] px-5 py-6 md:py-8">
            <p className="w-fit max-w-[85%] rounded-[4px_14px_14px_14px] bg-white px-4 py-2.5 text-copy text-heading shadow-[0_1px_1px_rgba(10,16,30,.07)]">{fm.question}</p>
            <div role="group" aria-label="Quick answers" className="mt-5 flex flex-wrap justify-end gap-2">
              {fm.options.map((o) => (
                <button
                  key={o} type="button" aria-pressed={text === o} onClick={() => setText(o)}
                  className={cn('min-h-[44px] rounded-[14px_4px_14px_14px] px-4 text-base font-medium text-[#12241A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent', text === o ? 'bg-[#A9E5A0]' : 'bg-[#D8F5D3] hover:bg-[#C4EDBD]')}
                >{o}</button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2 border-t border-line p-3">
            <input
              value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && !e.nativeEvent.isComposing) send.current?.click() }}
              aria-label="Your message to AGENTiX" placeholder="Or type your own" maxLength={300} autoComplete="off" enterKeyHint="send"
              className="h-12 min-w-0 flex-1 rounded-[10px] bg-surface-alt px-4 text-base text-heading placeholder:text-body focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <a ref={send} href={whatsappLink(body)} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 shrink-0 items-center gap-2 rounded-[10px] bg-[#12803F] px-4 text-base font-semibold text-white transition-colors hover:bg-[#0E6A34] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2">
              <span>Send<span className="sr-only"> on WhatsApp</span></span> <SendHorizontal className="h-[18px] w-[18px]" aria-hidden />
            </a>
          </div>
        </div>
        <div className="lg:hidden"><Book /></div>
      </div>
    </Section>
  )
}

function Book() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
      <Link to={brand.book.to} className="btn-primary">{brand.book.label}</Link>
      <p className="text-caption">{fm.terms}</p>
    </div>
  )
}
