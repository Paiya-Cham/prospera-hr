'use client'

import { Plus } from 'lucide-react'
import { useLanguage } from '@/lib/i18n/language-provider'
import { SectionHeading } from './section-heading'

export function FaqSection() {
  const { t } = useLanguage()

  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-20 bg-background">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 md:px-6 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-4">
          <SectionHeading id="faq-title" eyebrow={t.faq.eyebrow} title={t.faq.title} subtitle={t.faq.subtitle} />
        </div>
        <div className="flex flex-col gap-4 lg:col-span-8">
          {t.faq.items.map((item, i) => (
            <details
              key={item.q}
              open={i === 0}
              className="group rounded-2xl border border-border bg-card transition-colors open:border-gold/60 open:shadow-md open:shadow-navy/5"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 text-left md:p-6 [&::-webkit-details-marker]:hidden">
                <span className="font-heading text-base font-semibold leading-snug text-navy md:text-lg">{item.q}</span>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface text-navy transition-transform group-open:rotate-45 group-open:bg-gold">
                  <Plus className="size-4" aria-hidden="true" />
                </span>
              </summary>
              <p className="px-5 pb-6 leading-relaxed text-muted-foreground md:px-6">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
