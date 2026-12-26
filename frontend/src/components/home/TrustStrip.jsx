import { Link } from 'react-router-dom'
import Section from '../common/Section'
import { trust } from '../../data/home'
import { leadership } from '../../data/leadership'

/** Who is behind AGENTiX, in one band: three faces and the facts a buyer can check. */
export default function TrustStrip() {
  const { projects } = trust
  return (
    <Section className="py-12 md:py-20 2xl:py-20">
      <h2 className="text-h2">{trust.heading}</h2>
      <ul className="mt-7 grid gap-5 sm:grid-cols-3 sm:gap-8">
        {leadership.members.map((m) => (
          <li key={m.name} className="flex items-center gap-4 sm:max-lg:flex-col sm:max-lg:items-start">
            <img src={m.image} alt={`${m.name}, ${m.role} of AGENTiX`} width="80" height="80" loading="lazy" decoding="async" className="h-20 w-20 shrink-0 rounded-card bg-surface-alt object-cover object-top" />
            <p className="text-base text-body">
              <span className="block text-h4 text-heading">{m.name}</span>
              {m.role}<span className="block">{m.qualification}</span>
            </p>
          </li>
        ))}
      </ul>
      <div className="mt-8 grid gap-x-12 gap-y-4 border-t border-line pt-6 lg:grid-cols-12 lg:items-baseline">
        <p className="text-h4 text-heading lg:col-span-5">{projects.live} {trust.liveLabel}, {projects.building} {trust.buildingLabel}.</p>
        <div className="text-copy text-body lg:col-span-7">
          <p>{trust.office} {trust.number}</p>
          <ul className="mt-1 flex flex-wrap gap-x-6">
            {trust.links.map((l) => (
              <li key={l.to}><Link to={l.to} className="inline-block rounded py-3 text-base font-medium text-heading underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">{l.label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
