'use client'

import Image from 'next/image'
import { ArrowRight, TrendingUp } from 'lucide-react'
import { useLanguage } from '@/lib/i18n/language-provider'

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section id="home" className="relative isolate scroll-mt-20 overflow-hidden bg-surface">
      <Image
        src="/images/hero-texture.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover opacity-[0.12]"
      />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 md:px-6 md:py-20 lg:grid-cols-12 lg:gap-10 lg:py-24">
        <div className="flex flex-col gap-6 lg:col-span-7 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-gold/40 bg-background px-4 py-1.5 text-xs font-semibold tracking-wide text-emerald">
            <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />
            {t.hero.eyebrow}
          </p>
          <h1 className="text-pretty text-3xl font-semibold leading-snug text-navy md:text-4xl xl:text-[2.85rem] xl:leading-[1.3]">
            {t.hero.title}
          </h1>
          <p className="max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            {t.hero.subtitle}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-navy shadow-sm transition-colors hover:bg-gold/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            >
              {t.hero.primary}
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-full border border-navy px-7 py-3.5 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-on-dark"
            >
              {t.hero.secondary}
            </a>
          </div>
          <p className="font-heading text-sm font-medium tracking-[0.2em] text-emerald uppercase">{t.tagline}</p>
        </div>

        <div className="relative lg:col-span-5 animate-in fade-in zoom-in-95 duration-700 delay-150 fill-mode-both">
          <div className="overflow-hidden rounded-3xl border-4 border-background shadow-xl shadow-navy/10">
            <Image
              src="/images/hero-consulting.png"
              alt={t.hero.imageAlt}
              width={895}
              height={1120}
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl bg-navy px-5 py-4 text-on-dark shadow-lg md:-left-8">
            <span className="flex size-10 items-center justify-center rounded-full bg-gold text-navy">
              <TrendingUp className="size-5" aria-hidden="true" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-heading text-sm font-semibold">{t.hero.badgeTitle}</span>
              <span className="text-xs text-on-dark-muted">{t.hero.badgeText}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
