import { Check } from 'lucide-react'
import Section from '../common/Section'
import SectionHeading from '../common/SectionHeading'
import Reveal from '../common/Reveal'
import { mission } from '../../data/about'

export default function AboutMission() {
  return (
    <Section tone="alt" id="mission" className="scroll-mt-20">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        {/* left: mission */}
        <div>
          <SectionHeading eyebrow={mission.eyebrow} heading={mission.heading} />
          <div className="mt-6 space-y-4">
            {mission.bodies.map((b) => (
              <p key={b} className="text-base leading-relaxed text-body">{b}</p>
            ))}
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {mission.bullets.map((b) => (
              <li key={b} className="flex items-center gap-2.5 text-sm font-medium text-heading">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <Check className="h-3.5 w-3.5" />
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>

        {/* right: image */}
        <Reveal>
          <div className="group relative h-[420px] overflow-hidden rounded-3xl md:h-[460px]" data-asset="about-mission-image">
            {/* mission visual */}
            <img src="/images/about-mission.webp" alt="Illustration for the AGENTiX mission: practical AI for Indian businesses" loading="lazy" decoding="async" width="1122" height="1402" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
