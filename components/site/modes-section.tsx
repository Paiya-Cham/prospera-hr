'use client'

import { Check, MapPinned, Video } from 'lucide-react'
import { useLanguage } from '@/lib/i18n/language-provider'
import { SectionHeading } from './section-heading'

export function ModesSection() {
  const { t } = useLanguage()
  const modes = [
    { ...t.modes.online, Icon: Video },
    { ...t.modes.onsite, Icon: MapPinned },
  ]

  return (
    <section id="modes" aria-labelledby="modes-title" className="relative isolate scroll-mt-20 overflow-hidden bg-emerald">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-20 md:px-6 lg:py-24">
        <SectionHeading id="modes-title" eyebrow={t.modes.eyebrow} title={t.modes.title} tone="dark" />
        <div className="grid gap-6 md:grid-cols-2">
          {modes.map(({ title, label, text, points, Icon }) => (
            <article
              key={label}
              className="flex flex-col gap-6 rounded-3xl border border-on-dark/15 bg-navy/40 p-8 text-on-dark"
            >
              <div className="flex items-center gap-4">
                <span className="flex size-14 items-center justify-center rounded-2xl bg-gold text-navy">
                  <Icon className="size-7" aria-hidden="true" />
                </span>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold tracking-wider text-gold uppercase">{label}</span>
                  <h3 className="text-xl font-semibold">{title}</h3>
                </div>
              </div>
              <p className="leading-relaxed text-on-dark-muted">{text}</p>
              <ul className="flex flex-col gap-3 border-t border-on-dark/15 pt-6">
                {points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <Check className="mt-1 size-4 shrink-0 text-gold" aria-hidden="true" />
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
