import { Link } from 'react-router-dom'
import Section from '../common/Section'
import { project } from '../../data/home'

/** (e) What the client holds at the end of each step, on one line. */
export default function ProjectSteps() {
  return (
    <Section tone="alt" className="py-12 md:py-24">
      <div className="grid gap-x-16 gap-y-4 lg:grid-cols-12">
        <h2 className="max-w-[17ch] text-h2 lg:col-span-7">{project.heading}</h2>
        <div className="lg:col-span-5">
          <p className="text-lead">{project.owns}</p>
          <Link to={project.cta.to} className="mt-2 inline-block rounded py-2 text-base font-semibold text-heading underline decoration-[#C9D0DB] decoration-2 underline-offset-[6px] hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">{project.cta.label}</Link>
        </div>
      </div>
      <ol className="mt-10 grid grid-cols-2 gap-y-8 lg:mt-16 lg:grid-cols-4">
        {project.steps.map((s, i) => (
          <li key={s.title} className="relative border-t-2 border-heading pr-4 pt-5">
            <span className="absolute -top-[7px] left-0 h-3 w-3 rounded-full bg-heading" aria-hidden />
            <span className="block text-caption text-body">{i + 1}. {s.title}</span>
            <span className="mt-1 block font-display text-h3 text-heading">{s.get}</span>
          </li>
        ))}
      </ol>
    </Section>
  )
}
