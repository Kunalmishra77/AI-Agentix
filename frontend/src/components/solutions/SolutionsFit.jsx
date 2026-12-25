import { Link } from 'react-router-dom'
import Section from '../common/Section'
import { RichText } from '../seo-pages/PageParts'
import { fit } from '../../data/solutions'

// Quick answer + "which solution fits which problem" table. Real <table>, no motion,
// so it reads the same in the prerendered HTML.
export default function SolutionsFit() {
  return (
    <Section tone="white" id="which-solution" className="scroll-mt-20">
      <div className="max-w-3xl">
        <h2 className="text-h2 text-heading">{fit.answer.heading}</h2>
        <p className="mt-4 text-base leading-relaxed text-body md:text-lg"><RichText text={fit.answer.text} /></p>
      </div>
      <h2 className="mt-14 text-2xl font-bold text-heading md:text-3xl">{fit.heading}</h2>
      <p className="mt-3 max-w-3xl text-base leading-relaxed text-body">{fit.intro}</p>
      <div className="mt-8 overflow-x-auto rounded-2xl border border-line" tabIndex={0} role="region" aria-label={fit.heading}>
        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
          <thead className="bg-surface-alt text-heading">
            <tr>{fit.cols.map((c) => <th key={c} scope="col" className="p-4 font-bold">{c}</th>)}</tr>
          </thead>
          <tbody>
            {fit.rows.map((r) => (
              <tr key={r.problem} className="border-t border-line align-top transition-colors hover:bg-accent-soft">
                <th scope="row" className="p-4 font-semibold text-heading">{r.problem}</th>
                <td className="p-4">
                  <Link to={r.to} className="font-semibold text-accent underline underline-offset-2">{r.solution}</Link>
                </td>
                <td className="p-4 leading-relaxed text-body">{r.does}</td>
                <td className="p-4 leading-relaxed text-body">{r.need}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  )
}
