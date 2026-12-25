import { useState } from 'react'
import { MapPin } from 'lucide-react'
import Section from '../common/Section'
import { contactInfo } from '../../data/site'

const TITLE = 'AGENTiX office location on Google Maps: Pankaj Arcade, 3rd Floor, Sector 5, Dwarka'

/** Address and map. Google Maps is fetched only when the visitor asks for it. */
export default function ContactOffice() {
  const [map, setMap] = useState(false)
  return (
    <Section id="office" className="scroll-mt-20 py-12 md:py-20 2xl:py-28">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <h2 className="text-h2">Visit the office</h2>
          <address className="mt-5 text-copy not-italic text-body">
            <span className="block font-medium text-heading">AGENTiX (Santure AI Private Limited)</span>
            {contactInfo.address}, India
          </address>
          <p className="mt-4 text-copy text-body">
            Near Kendriya Vidyalaya, Sector 5. Visits are by appointment, so please call <a href={contactInfo.phoneHref} className="whitespace-nowrap rounded-sm font-medium text-heading underline decoration-accent/50 underline-offset-4 hover:decoration-accent">{contactInfo.phone}</a> first. From the rest of India, we work by phone, WhatsApp and video call.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={contactInfo.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">Get directions</a>
            <a href={contactInfo.mapUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">Open in Google Maps</a>
            {contactInfo.reviewUrl && <a href={contactInfo.reviewUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">Leave a Google review</a>}
          </div>
        </div>

        <div className="h-[240px] overflow-hidden rounded-card border border-line bg-surface-alt sm:h-[340px] lg:col-span-7 lg:h-auto lg:min-h-[380px]">
          {map
            ? <iframe title={TITLE} src={contactInfo.mapEmbedUrl} referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="h-full w-full border-0" />
            : (
              <button type="button" onClick={() => setMap(true)} className="group relative flex h-full w-full items-center justify-center overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent">
                <Streets />
                <span className="relative flex flex-col items-center gap-3">
                  <MapPin className="h-9 w-9 fill-accent text-white" strokeWidth={1.4} aria-hidden />
                  <span className="btn border border-line bg-white text-heading shadow-card group-hover:border-heading">Show the map</span>
                </span>
              </button>
            )}
        </div>
      </div>
    </Section>
  )
}

/** A quiet street pattern behind the button. It is a drawing, not the real map. */
function Streets() {
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 700 400" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden>
      <g stroke="#fff" strokeWidth="9"><path d="M-10 90 300 60 710 110M-10 210 350 200 710 235M-10 330 320 335 710 350M110 -10 130 410M230 -10 240 410M455 -10 440 410M580 -10 575 410" /></g>
      <path d="M-10 265C180 285 420 240 710 295" stroke="#fff" strokeWidth="22" />
      <path d="M345 -10C365 130 335 280 352 410" stroke="#fff" strokeWidth="18" />
    </svg>
  )
}
