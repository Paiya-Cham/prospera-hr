'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useLanguage } from '@/lib/i18n/language-provider'
import { LanguageToggle } from './language-toggle'

export function SiteHeader() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)

  const links = [
    { href: '#home', label: t.nav.home },
    { href: '#services', label: t.nav.services },
    { href: '#modes', label: t.nav.modes },
    { href: '#process', label: t.nav.process },
    { href: '#packages', label: t.nav.packages },
    { href: '#contact', label: t.nav.contact },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 md:px-6">
        <a href="#home" className="flex items-center gap-3" aria-label="PROSPERA HR">
          <Image
            src="/images/prospera-logo.png"
            alt=""
            width={44}
            height={44}
            className="size-11 rounded-full"
            priority
          />
          <span className="flex flex-col leading-tight">
            <span className="font-heading text-lg font-semibold tracking-wide text-navy">PROSPERA HR</span>
            <span className="hidden text-xs text-muted-foreground sm:block">{t.tagline}</span>
          </span>
        </a>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-md px-3 py-2 text-sm font-medium text-navy transition-colors hover:bg-muted hover:text-emerald"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <LanguageToggle />
          <a
            href="#contact"
            className="hidden rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-navy shadow-sm transition-colors hover:bg-gold/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy md:inline-flex"
          >
            {t.nav.cta}
          </a>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-md text-navy hover:bg-muted xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.nav.close : t.nav.menu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border bg-background xl:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col px-4 py-3 md:px-6">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-3 text-base font-medium text-navy hover:bg-muted"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2 md:hidden">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="flex justify-center rounded-full bg-gold px-5 py-3 text-sm font-semibold text-navy"
              >
                {t.nav.cta}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
