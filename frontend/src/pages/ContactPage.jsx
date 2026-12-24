import Seo from '../components/common/Seo'
import { meta, faq } from '../data/contact'
import SiteNav from '../components/layout/SiteNav'
import SiteFooter from '../components/layout/SiteFooter'
import ScrollProgress from '../components/common/ScrollProgress'
import Section from '../components/common/Section'
import ContactHero from '../components/contact/ContactHero'
import ContactForms from '../components/contact/ContactForms'
import ContactAside from '../components/contact/ContactAside'
import ContactQuickForm from '../components/contact/ContactQuickForm'
import ContactLocation from '../components/contact/ContactLocation'
import ContactFaq from '../components/contact/ContactFaq'
import ContactCta from '../components/contact/ContactCta'
import HeroBreadcrumb from '../components/common/HeroBreadcrumb'

export default function ContactPage() {
  return (
    <>
      <Seo title={meta.title} description={meta.description} org faqs={faq.items} />
      <ScrollProgress />
      <SiteNav />
      <main id="main" tabIndex={-1} className="relative outline-none">
        <HeroBreadcrumb title={meta.title} />
        <ContactHero />
        <Section tone="white">
          <div className="grid gap-8 lg:grid-cols-[1.55fr_1fr] lg:gap-10 [&>*]:min-w-0">
            <div className="space-y-8">
              <ContactQuickForm />
              <ContactForms />
            </div>
            <ContactAside />
          </div>
        </Section>
        <ContactLocation />
        <ContactFaq />
        <ContactCta />
      </main>
      <SiteFooter />
    </>
  )
}
