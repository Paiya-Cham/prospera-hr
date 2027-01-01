import { SiteHeader } from '@/components/site/site-header'
import { HeroSection } from '@/components/site/hero-section'
import { TrustSection } from '@/components/site/trust-section'
import { ServicesSection } from '@/components/site/services-section'
import { ModesSection } from '@/components/site/modes-section'
import { ProcessSection } from '@/components/site/process-section'
import { PackagesSection } from '@/components/site/packages-section'
import { FaqSection } from '@/components/site/faq-section'
import { ContactSection } from '@/components/site/contact-section'
import { SiteFooter } from '@/components/site/site-footer'
import { PrivacyDialog } from '@/components/site/privacy-dialog'

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <TrustSection />
        <ServicesSection />
        <ModesSection />
        <ProcessSection />
        <PackagesSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <PrivacyDialog />
    </>
  )
}
