'use client'

import { useLanguage } from '@/lib/i18n/language-provider'
import { SectionHeading } from './section-heading'
import { ContactInfo } from './contact-info'
import { ConsultationForm } from './consultation-form'

export function ContactSection() {
  const { t } = useLanguage()

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 bg-surface">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-20 md:px-6 lg:py-24">
        <SectionHeading id="contact-title" eyebrow={t.contact.eyebrow} title={t.contact.title} subtitle={t.contact.subtitle} />
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ContactInfo />
          </div>
          <div className="lg:col-span-7">
            <ConsultationForm />
          </div>
        </div>
      </div>
    </section>
  )
}
