'use client'

import { ArrowRight, Check, Crown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useLanguage } from '@/lib/i18n/language-provider'
import { SectionHeading } from './section-heading'

export function PackagesSection() {
  const { t } = useLanguage()

  return (
    <section id="packages" aria-labelledby="packages-title" className="scroll-mt-20 bg-surface">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-20 md:px-6 lg:py-24">
        <SectionHeading
          id="packages-title"
          eyebrow={t.packages.eyebrow}
          title={t.packages.title}
          subtitle={t.packages.subtitle}
        />
        <ul className="grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {t.packages.tiers.map((tier, index) => {
            const featured = tier.id === 'suite'
            const isSecond = index === 1
            return (
              <li
                key={tier.id}
                className={cn(
                  'relative flex flex-col gap-6 rounded-3xl border p-8',
                  featured
                    ? 'border-gold bg-navy text-on-dark shadow-xl shadow-navy/15 ring-1 ring-gold/40'
                    : isSecond
                      ? 'border-gold/50 bg-gold/10 text-navy shadow-sm'
                      : 'border-border bg-card text-navy',
                )}
              >
                {featured && (
                  <span className="absolute -top-3.5 left-8 inline-flex items-center gap-1.5 rounded-full bg-gold px-3.5 py-1 text-xs font-semibold text-navy shadow-sm">
                    <Crown className="size-3.5" aria-hidden="true" />
                    {t.packages.featuredBadge}
                  </span>
                )}
                <div className="flex flex-col gap-2">
                  <span
                    className={cn(
                      'text-xs font-semibold tracking-wider uppercase',
                      featured ? 'text-gold' : 'text-emerald',
                    )}
                  >
                    {tier.level}
                  </span>
                  <h3 className="text-balance text-xl font-semibold leading-snug">{tier.name}</h3>
                  <p className={cn('text-sm', featured ? 'text-on-dark-muted' : 'text-muted-foreground')}>
                    {tier.nameAlt}
                  </p>
                </div>
                <p className={cn('leading-relaxed', featured ? 'text-on-dark-muted' : 'text-muted-foreground')}>
                  {tier.text}
                </p>
                <ul
                  className={cn(
                    'flex flex-1 flex-col gap-3 border-t pt-6',
                    featured ? 'border-on-dark/15' : 'border-border',
                  )}
                >
                  {tier.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <Check
                        className={cn('mt-1 size-4 shrink-0', featured ? 'text-gold' : 'text-emerald')}
                        aria-hidden="true"
                      />
                      <span className="text-sm leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  aria-label={`${t.packages.cta}: ${tier.name}`}
                  className={cn(
                    'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2',
                    featured
                      ? 'bg-gold text-navy hover:bg-gold/90 focus-visible:outline-gold'
                      : isSecond
                        ? 'bg-emerald text-on-dark hover:bg-emerald/90 focus-visible:outline-emerald'
                        : 'border border-navy text-navy hover:bg-navy hover:text-on-dark focus-visible:outline-navy',
                  )}
                >
                  {t.packages.cta}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
