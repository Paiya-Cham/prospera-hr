'use client'

import { useState } from 'react'
import { ArrowRight, HardHat, ShieldAlert, Sparkles, UsersRound, type LucideIcon } from 'lucide-react'
import { useLanguage } from '@/lib/i18n/language-provider'
import { serviceKeys, type ServiceKey } from '@/lib/i18n/dictionary'
import { SectionHeading } from './section-heading'
import { ServiceDetailDialog } from './service-detail-dialog'

const icons: Record<ServiceKey, LucideIcon> = {
  hr: UsersRound,
  ga: HardHat,
  iso: Sparkles,
  risk: ShieldAlert,
}

export function ServicesSection() {
  const { t } = useLanguage()
  const [active, setActive] = useState<ServiceKey | null>(null)

  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-20 bg-surface">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-20 md:px-6 lg:py-24">
        <SectionHeading
          id="services-title"
          eyebrow={t.services.eyebrow}
          title={t.services.title}
          subtitle={t.services.subtitle}
        />
        <ul className="grid gap-6 md:grid-cols-2">
          {serviceKeys.map((key) => {
            const item = t.services.items[key]
            const Icon = icons[key]
            return (
              <li
                key={key}
                className="group relative flex flex-col gap-5 rounded-3xl border border-border bg-card p-8 transition-all hover:-translate-y-1 hover:border-gold/60 hover:shadow-lg hover:shadow-navy/5"
              >
                <span className="flex size-14 items-center justify-center rounded-2xl bg-navy text-gold transition-colors group-hover:bg-emerald">
                  <Icon className="size-7" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-balance text-xl font-semibold leading-snug text-navy">{item.title}</h3>
                  <p className="text-sm font-medium text-emerald">{item.subtitle}</p>
                </div>
                <p className="flex-1 leading-relaxed text-muted-foreground">{item.text}</p>
                <button
                  type="button"
                  onClick={() => setActive(key)}
                  aria-haspopup="dialog"
                  aria-label={`${t.services.viewDetails}: ${item.title}`}
                  className="inline-flex w-fit items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-navy transition-colors after:absolute after:inset-0 after:rounded-3xl hover:bg-gold/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                >
                  {t.services.viewDetails}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </button>
              </li>
            )
          })}
        </ul>
      </div>
      <ServiceDetailDialog service={active} icon={active ? icons[active] : null} onClose={() => setActive(null)} />
    </section>
  )
}
