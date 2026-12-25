/**
 * Plain wrapper. It used to fade every block up on scroll, which made the whole site feel
 * templated and left blank areas while scrolling. Motion now lives only in product scenes.
 */
export default function Reveal({ children, delay, y, className = '', as: Tag = 'div' }) {
  return <Tag className={className}>{children}</Tag>
}
