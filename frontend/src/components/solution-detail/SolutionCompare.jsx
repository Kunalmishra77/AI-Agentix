import Section from '../common/Section'

/**
 * Before and after as one typeset table. The orange line joins what changes; a row where both
 * sides are the same is set as one plain statement, because nothing changes there.
 * compare = { heading, cols: [task, after, before], rows: [{ cap, ai, traditional }] }
 */
export default function SolutionCompare({ compare, tone = 'alt' }) {
  const [task, after, before] = compare.cols
  const grid = 'lg:grid lg:grid-cols-[minmax(0,2.2fr)_minmax(0,3.4fr)_5rem_minmax(0,5fr)] lg:items-center lg:gap-x-6'
  return (
    <Section tone={tone}>
      <h2 className="max-w-4xl text-h2">{compare.heading}</h2>
      <table role="table" className="mt-8 block w-full text-left md:mt-10">
        <thead role="rowgroup" className="sr-only lg:not-sr-only lg:block">
          <tr role="row" className={`${grid} border-b border-heading/15 pb-3 text-caption text-body-soft`}>
            <th role="columnheader" scope="col" className="font-medium">{task}</th>
            <th role="columnheader" scope="col" className="font-medium">{before}</th>
            <td aria-hidden />
            <th role="columnheader" scope="col" className="font-medium">{after}</th>
          </tr>
        </thead>
        <tbody role="rowgroup" className="block">
          {compare.rows.map((r) => {
            const same = r.ai === r.traditional
            return (
              <tr key={r.cap} role="row" className={`block border-b border-heading/10 py-5 lg:py-6 ${grid}`}>
                <th role="rowheader" scope="row" className="block text-caption font-semibold text-heading lg:text-copy lg:font-semibold">{r.cap}</th>
                {same ? (
                  <td role="cell" className="mt-1 block text-copy text-body lg:col-span-3 lg:mt-0">
                    <span className="font-display text-h3 text-heading">{r.ai}</span>, in both cases
                  </td>
                ) : (
                  <>
                    <td role="cell" className="mt-2 block text-copy text-body lg:mt-0">{r.traditional}</td>
                    <td aria-hidden className="relative hidden h-2.5 lg:block">
                      <span className="absolute inset-x-0 top-1 h-0.5 bg-accent" />
                      <span className="absolute right-0 top-0 h-2.5 w-2.5 rounded-full bg-accent" />
                    </td>
                    <td role="cell" className="relative mt-1.5 block pl-5 font-display text-h3 text-heading lg:mt-0 lg:pl-0">
                      <span aria-hidden className="absolute left-[4px] top-0 h-3 w-0.5 bg-accent lg:hidden" />
                      <span aria-hidden className="absolute left-0 top-2.5 h-2.5 w-2.5 rounded-full bg-accent lg:hidden" />
                      {r.ai}
                    </td>
                  </>
                )}
              </tr>
            )
          })}
        </tbody>
      </table>
    </Section>
  )
}
