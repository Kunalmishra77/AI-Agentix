import { Link } from 'react-router-dom'
import Section from '../common/Section'
import { fit } from '../../data/solutions'

/** Problem to solution. A real table on hairlines; on a phone each row stacks. */
export default function SolutionsFit() {
  const [c1, c2, c3, c4] = fit.cols
  const grid = 'md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,3fr)_minmax(0,4fr)] md:gap-x-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,3fr)_minmax(0,4fr)_minmax(0,4fr)]'
  return (
    <Section tone="alt" id="which-solution" className="scroll-mt-20">
      <h2 className="text-h2">{fit.heading}</h2>
      <p className="mt-3 text-copy text-body">{fit.intro}<span className="max-lg:hidden">{fit.introNeed}</span></p>
      <table role="table" className="mt-8 block w-full text-left md:mt-10">
        <thead role="rowgroup" className="sr-only md:not-sr-only md:block">
          <tr role="row" className={`${grid} border-b border-heading/15 pb-3 text-caption text-body-soft`}>
            <th role="columnheader" scope="col" className="font-medium">{c1}</th>
            <th role="columnheader" scope="col" className="font-medium">{c2}</th>
            <th role="columnheader" scope="col" className="font-medium">{c3}</th>
            <th role="columnheader" scope="col" className="font-medium md:max-lg:hidden">{c4}</th>
          </tr>
        </thead>
        <tbody role="rowgroup" className="block">
          {fit.rows.map((r) => (
            <tr key={r.problem} role="row" className={`relative block border-b border-heading/10 py-4 transition-colors hover:bg-white lg:items-baseline ${grid}`}>
              <th role="rowheader" scope="row" className="block font-display text-h4 text-heading">{r.problem}</th>
              <td role="cell" className="mt-1 block md:mt-0">
                <Link to={r.to} className="text-copy font-semibold text-accent underline underline-offset-4 before:absolute before:inset-0 focus-visible:outline-none focus-visible:before:ring-2 focus-visible:before:ring-accent">{r.solution}</Link>
              </td>
              <td role="cell" className="hidden text-caption text-body md:block">{r.does}</td>
              <td role="cell" className="hidden text-caption text-body lg:block">{r.need}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  )
}
