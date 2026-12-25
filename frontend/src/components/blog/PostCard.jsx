import { Link } from 'react-router-dom'
import Poster from './Poster'
import { fmtDate, readMinutes } from './format'
import { cn } from '../../lib/cn'

const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4'

/** Poster, title, one line and date. The whole card is the link. `lead` sets the poster beside the words. */
export default function PostCard({ post, lead, as: H = 'h3', className }) {
  return (
    <Link to={post.path} className={cn('group block rounded-card', lead && 'lg:grid lg:grid-cols-12 lg:gap-10', FOCUS, className)}>
      <Poster slug={post.slug} className={lead && 'lg:col-span-7'} />
      <div className={lead ? 'mt-5 lg:col-span-5 lg:mt-0' : 'mt-4'}>
        <H className={cn('text-heading transition-colors group-hover:text-accent', lead ? 'text-h2' : 'text-h3')}>{post.h1}</H>
        <div>
        <p className={cn('text-body', lead ? 'mt-4 text-lead' : 'mt-2 text-copy')}>{post.cardText || post.meta.description}</p>
        <p className="mt-3 text-caption text-body"><time dateTime={post.datePublished}>{fmtDate(post.datePublished)}</time>, {readMinutes(post)} min read</p>
        </div>
      </div>
    </Link>
  )
}
