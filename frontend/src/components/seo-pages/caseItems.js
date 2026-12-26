// Links from a software, solution or industry page to the projects that name it in data/caseStudies.js.
import { CASE_STUDY_LIST } from '../../data/caseStudies'

/** kind: 'software' | 'solutions' | 'industries'. Status is part of the label, so nothing reads as live when it is not. */
export const caseItems = (kind, slug) => CASE_STUDY_LIST
  .filter((c) => c.related[kind].includes(slug))
  .map((c) => ({ label: `${c.name} (${c.status.toLowerCase()})`, to: c.path }))
