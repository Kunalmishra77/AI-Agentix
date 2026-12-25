export const fmtDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' })

/** Reading time from the article's own words, at 220 words a minute. */
export const readMinutes = (post) => {
  const text = [...post.blocks.flatMap((b) => [b.text, ...(b.items || []), ...(b.rows || []).flat()]), ...post.faqs.flatMap((f) => [f.q, f.a]), post.closing.text]
  const words = text.filter(Boolean).join(' ').replace(/\]\([^)]+\)/g, ']').split(/\s+/).length
  return Math.max(1, Math.round(words / 220))
}

export const headingId = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
