'use client'

import { ChevronDown, ChevronRight } from 'lucide-react'
import { useLanguage } from '@/lib/i18n/language-provider'
import { SectionHeading } from './section-heading'

export function ProcessSection() {
  const { t } = useLanguage()
  const steps = t.process.steps

  return (
    <section id="process" aria-labelledby="process-title" className="scroll-mt-20 bg-cream">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-4 py-20 md:px-6 lg:py-24">
        <SectionHeading id="process-title" eyebrow={t.process.eyebrow} title={t.process.title} align="center" />
        <ol className="relative grid gap-10 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          <span className="absolute inset-x-6 top-1/2 hidden h-0.5 bg-gold/50 lg:block" aria-hidden="true" />
          {steps.map((step, i) => {
            const isLast = i === steps.length - 1
            return (
              <li
                key={step.title}
                className="relative z-10 flex flex-col gap-4 rounded-2xl border-t-4 border-gold bg-card p-6 shadow-lg shadow-navy/5 md:p-7"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex size-11 items-center justify-center rounded-full bg-navy font-heading text-base font-semibold text-gold">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-right text-xs font-semibold tracking-wider text-emerald uppercase">
                    {step.label}
                  </span>
                </div>
                <h3 className="text-lg font-semibold leading-snug text-navy">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{step.text}</p>

                {!isLast && (
                  <>
                    <span
                      className="absolute top-1/2 -right-4 z-20 hidden size-8 translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold bg-card text-gold shadow-sm lg:flex"
                      aria-hidden="true"
                    >
                      <ChevronRight className="size-4" />
                    </span>
                    <span
                      className="absolute -bottom-5 left-1/2 z-20 flex size-8 -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full border border-gold bg-card text-gold shadow-sm md:hidden"
                      aria-hidden="true"
                    >
                      <ChevronDown className="size-4" />
                    </span>
                  </>
                )}
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
