'use client'

import Image from 'next/image'
import { Award, Layers, Scale } from 'lucide-react'
import { useLanguage } from '@/lib/i18n/language-provider'
import { SectionHeading } from './section-heading'

const icons = [Award, Layers, Scale]

export function TrustSection() {
  const { t } = useLanguage()

  return (
    <section aria-labelledby="trust-title" className="bg-background">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 md:px-6 lg:grid-cols-12 lg:py-24">
        <div className="flex flex-col gap-8 lg:col-span-5">
          <SectionHeading id="trust-title" eyebrow={t.trust.eyebrow} title={t.trust.title} />
          <figure className="flex flex-col gap-6 rounded-3xl bg-navy p-6 text-on-dark md:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <div className="w-36 shrink-0 rounded-2xl border-2 border-gold p-1 shadow-lg shadow-gold/10 sm:w-40">
                <Image
                  src="/images/consultant-porntanapat.png"
                  alt={t.trust.leadPhotoAlt}
                  width={1185}
                  height={1327}
                  sizes="160px"
                  className="aspect-[4/5] w-full rounded-xl object-cover object-[50%_18%]"
                />
              </div>
              <figcaption className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold tracking-wider text-gold uppercase">{t.trust.leadLabel}</span>
                <span className="font-heading text-lg font-semibold leading-snug">{t.trust.leadName}</span>
                <span className="text-sm font-medium leading-relaxed text-gold">{t.trust.leadRole}</span>
              </figcaption>
            </div>
            <p className="text-pretty border-t border-on-dark/15 pt-5 text-sm leading-relaxed text-on-dark-muted">
              {t.trust.leadBio}
            </p>
            <blockquote className="text-pretty text-lg leading-relaxed">
              {'“'}
              {t.trust.leadQuote}
              {'”'}
            </blockquote>
          </figure>
        </div>

        <ul className="flex flex-col gap-4 lg:col-span-7 lg:justify-center">
          {t.trust.items.map((item, i) => {
            const Icon = icons[i]
            return (
              <li
                key={item.title}
                className="flex gap-5 rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-md hover:shadow-navy/5"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald text-on-dark">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-lg font-semibold text-navy">{item.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
