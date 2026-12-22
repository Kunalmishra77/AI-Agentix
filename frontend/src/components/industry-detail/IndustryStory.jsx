import { Check } from 'lucide-react'
import Section from '../common/Section'
import { RichText } from '../seo-pages/PageParts'

// Plain-words section for industry pages (marketing DEV-CONTENT C9): the problem,
// what AGENTiX sets up, who it does not suit, and links to product, Dwarka and contact.
export default function IndustryStory({ story, tone = 'white' }) {
  return (
    <Section tone={tone} id="how-we-help" className="scroll-mt-20">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-h2 text-heading">{story.heading}</h2>
        {story.blocks.map((b) => (
          <div key={b.h3} className="mt-10">
            <h3 className="text-xl font-bold text-heading md:text-2xl">{b.h3}</h3>
            {b.text && <p className="mt-4 text-base leading-relaxed text-body md:text-lg"><RichText text={b.text} /></p>}
            {b.bullets && (
              <ul className="mt-5 space-y-3">
                {b.bullets.map((x) => (
                  <li key={x} className="flex items-start gap-3 text-base leading-relaxed text-body">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden />
                    <span><RichText text={x} /></span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </Section>
  )
}
