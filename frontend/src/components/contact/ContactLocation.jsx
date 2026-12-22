import { Phone, Mail, MapPin, Clock, MessageCircle, Navigation, LifeBuoy, Star } from 'lucide-react'
import Section from '../common/Section'
import { contactInfo, whatsappLink } from '../../data/site'

/** NAP block, "How to Find Us" text and Google Maps embed (lazy, loads only near the viewport). */
export default function ContactLocation() {
  return (
    <Section tone="alt">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-10">
        <div>
          <h2 className="font-display text-2xl font-bold text-heading md:text-3xl">How to Find Us</h2>
          <address className="mt-5 not-italic">
            <p className="text-base font-semibold text-heading">AGENTiX <span className="font-normal text-body-soft">(Santure AI Private Limited)</span></p>
            <p className="mt-1 text-base leading-relaxed text-body">{contactInfo.address}, India.</p>
          </address>
          <p className="mt-3 text-sm leading-relaxed text-body">
            Near Kendriya Vidyalaya, Sector 5. Please call <a href={contactInfo.phoneHref} className="font-semibold text-accent">{contactInfo.phone}</a> before visiting.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-body">
            <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-accent" aria-hidden /><a href={contactInfo.phoneHref} className="font-semibold text-heading hover:text-accent">{contactInfo.phone}</a></li>
            <li className="flex items-center gap-3"><MessageCircle className="h-4 w-4 text-accent" aria-hidden /><a href={whatsappLink('Hi AGENTiX, I would like to know about your software services.')} target="_blank" rel="noopener noreferrer" className="font-semibold text-heading hover:text-accent">WhatsApp {contactInfo.whatsappDisplay}</a></li>
            <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-accent" aria-hidden /><a href={`mailto:${contactInfo.email}`} className="font-semibold text-heading hover:text-accent">{contactInfo.email}</a> <span className="text-body-soft">(sales)</span></li>
            <li className="flex items-center gap-3"><LifeBuoy className="h-4 w-4 text-accent" aria-hidden /><a href={`mailto:${contactInfo.supportEmail}`} className="font-semibold text-heading hover:text-accent">{contactInfo.supportEmail}</a> <span className="text-body-soft">(support)</span></li>
            <li className="flex items-center gap-3"><Clock className="h-4 w-4 text-accent" aria-hidden /><span>{contactInfo.hours}</span></li>
            <li className="flex items-center gap-3"><MapPin className="h-4 w-4 text-accent" aria-hidden /><span>Service area: All India (office in Dwarka)</span></li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={contactInfo.phoneHref} className="btn-primary"><Phone className="h-4 w-4" aria-hidden /> Call now</a>
            <a href={contactInfo.mapUrl} target="_blank" rel="noopener noreferrer" className="btn-outline"><Navigation className="h-4 w-4" aria-hidden /> Open in Google Maps</a>
            <a href={contactInfo.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline"><Navigation className="h-4 w-4" aria-hidden /> Get directions</a>
            {contactInfo.reviewUrl && (
              <a href={contactInfo.reviewUrl} target="_blank" rel="noopener noreferrer" className="btn-outline"><Star className="h-4 w-4" aria-hidden /> Leave a Google review</a>
            )}
          </div>
        </div>
        <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-card">
          <iframe
            title="AGENTiX office location on Google Maps: Pankaj Arcade, 3rd Floor, Sector 5, Dwarka"
            src={contactInfo.mapEmbedUrl}
            width="600"
            height="420"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="block h-[320px] w-full border-0 md:h-[420px]"
          />
        </div>
      </div>
    </Section>
  )
}
