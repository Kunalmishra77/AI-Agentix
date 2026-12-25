import { Link } from 'react-router-dom'
import Section from '../common/Section'
import Scene from '../seo-pages/Scene'
import { Fold, StepLine } from '../solution-detail/parts'
import { shown, approval, create, channels } from '../../data/aiStudio'

const PAD = 'scroll-mt-20 py-12 md:py-20 2xl:py-28'
const chip = (kind, text) => ({ chip: kind, text })

export const HERO_SCENE = {
  k: 'record', title: 'Content calendar', sub: 'Week of 4 January', icon: 'calendar', highlight: 1,
  columns: [{ key: 'd', label: 'Day', width: '3.2em' }, { key: 'p', label: 'Piece', width: '1.7fr' }, { key: 'c', label: 'Channel', width: '1fr', wide: true }, { key: 's', label: 'Status', width: '8em', align: 'right' }],
  rows: [
    { d: 'Mon', p: { text: 'Winter kurta reel', sub: '30 seconds' }, c: 'Instagram', s: chip('ok', 'Approved') },
    { d: 'Tue', p: { text: 'New sizes are in', sub: 'Offer with opt-out line' }, c: 'WhatsApp', s: chip('hot', 'To approve') },
    { d: 'Thu', p: { text: 'How to wash cotton', sub: 'Article' }, c: 'Website', s: chip('warn', 'Edit asked') },
    { d: 'Fri', p: { text: 'Sankranti set, 5 versions', sub: 'Ad copy' }, c: 'Google Ads', s: chip('info', 'Draft') },
    { d: 'Sat', p: { text: 'Your week in 3 looks', sub: 'Newsletter' }, c: 'Email', s: chip('info', 'Draft') },
  ],
  note: 'Nothing is published before approval', label: 'A week of content: one piece approved, one waiting for approval, one sent back for an edit and two drafts. Sample data',
}

const SHOWN_FLOW = {
  k: 'flow', tone: 'light', widths: [1.15, 1], label: 'The same idea as an Instagram post with replies by direct message, and as a WhatsApp message to opted-in customers',
  items: [
    { k: 'instagram' },
    { k: 'campaign', title: 'New kurta sets', message: 'Hi Neha, cotton kurta sets are back in all sizes. Reply STOP to opt out.', button: 'See the sets', sent: 320, delivered: 311, read: 248, replied: 37 },
  ],
}

/** Formats as pictures: a post, a message, and the real screen of our own video tool. */
export function StudioShown() {
  return (
    <Section id="formats" className={PAD}>
      <div className="grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-12">
        <h2 className="text-h2 lg:col-span-7">{shown.heading}</h2>
        <p className="text-copy text-body lg:col-span-5">{shown.body}</p>
      </div>
      <Scene spec={SHOWN_FLOW} className="mt-8 lg:mt-12" />
      <div className="mt-12 grid gap-7 border-t border-line pt-10 lg:mt-16 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pt-16">
        <div className="lg:col-span-5">
          <h3 className="text-h3">Videos, from script to captions</h3>
          <p className="mt-3 text-copy text-body">This is YT-Automation, a tool we built. It prepares the script, voice, pictures and captions, then stops for a person to review. <Link to="/case-studies/youtube-video-automation" className="rounded-sm font-medium text-heading underline decoration-accent/50 underline-offset-4 hover:decoration-accent">See how it works</Link></p>
        </div>
        <Scene className="lg:col-span-7" spec={{ k: 'screen', name: 'yt-automation-pipeline', width: 1168, height: 844, tone: 'light', alt: 'YT-Automation pipeline listing research, script, voice, keyframes, motion clips, captions and human review', caption: 'YT-Automation, our own product, live' }} />
      </div>
    </Section>
  )
}

/** The step that matters most. */
export function StudioApproval() {
  return (
    <Section id="approval" tone="alt" className={PAD}>
      <div className="grid gap-9 lg:grid-cols-12 lg:gap-12">
        <h2 className="text-h2 lg:col-span-4">{approval.heading}</h2>
        <div className="lg:col-span-8 lg:pt-2"><StepLine steps={approval.steps} /></div>
      </div>
    </Section>
  )
}

/** Every format, one row each; the detail opens. */
export function StudioFormats() {
  const half = Math.ceil(create.items.length / 2)
  return (
    <Section id="all-formats" className={PAD}>
      <h2 className="text-h2">{create.heading}</h2>
      <p className="mt-3 text-copy text-body">{create.body}</p>
      <div className="mt-7 grid lg:mt-10 lg:grid-cols-2 lg:gap-x-12">
        {[create.items.slice(0, half), create.items.slice(half)].map((col, i) => (
          <div key={i} className={i ? 'lg:border-t lg:border-line' : 'border-t border-line'}>
            {col.map((c) => (
              <Fold key={c.name} title={c.name}>
                <p>{c.desc}</p>
                <p className="mt-2"><span className="font-medium text-heading">Example:</span> {c.eg}</p>
              </Fold>
            ))}
          </div>
        ))}
      </div>
    </Section>
  )
}

/** Seven channels as one plain table. */
export function StudioChannels() {
  return (
    <Section id="channels" tone="alt" className={PAD}>
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <h2 className="text-h2">{channels.heading}</h2>
          <p className="mt-4 text-copy text-body">{channels.body}</p>
        </div>
        <div className="lg:col-span-7">
          <dl className="border-t border-line">
            {channels.platforms.map((p) => (
              <div key={p.name} className="grid grid-cols-2 items-baseline gap-4 border-b border-line py-3">
                <dt className="text-copy font-semibold text-heading">{p.name}</dt>
                <dd className="text-copy text-body">{p.role.replace(' + ', ' and ').toLowerCase().replace('seo', 'SEO').replace(/^./, (c) => c.toUpperCase())}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-base text-body">Included: {channels.bullets.map((b) => b[0].toLowerCase() + b.slice(1)).join(', ')}.</p>
        </div>
      </div>
    </Section>
  )
}
