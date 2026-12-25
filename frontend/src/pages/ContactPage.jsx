import Seo from '../components/common/Seo'
import { meta, faq } from '../data/contact'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import Section from '../components/common/Section'
import HeroBreadcrumb from '../components/common/HeroBreadcrumb'
import { FaqList } from '../components/seo-pages/PageParts'
import ContactTop from '../components/contact/ContactTop'
import ContactForms from '../components/contact/ContactForms'
import ContactOffice from '../components/contact/ContactOffice'

export default function ContactPage() {
  return (
    <>
      <Seo title={meta.title} description={meta.description} org faqs={faq.items} />
      <SiteNav tone="light" />
      <main id="main" tabIndex={-1} className="relative outline-none">
        <HeroBreadcrumb title={meta.title} tone="light" />
        <ContactTop />
        <ContactOffice />
        <Section tone="alt" className="py-12 md:py-20 2xl:py-28"><ContactForms /></Section>
        <FaqList faqs={faq.items} heading={faq.heading} />
      </main>
      <SiteFooter />
    </>
  )
}
