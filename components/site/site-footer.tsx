'use client'

import Image from 'next/image'
import { useLanguage } from '@/lib/i18n/language-provider'
import { contactInfo } from '@/lib/i18n/dictionary'

export function SiteFooter() {
  const { t, setPrivacyOpen } = useLanguage()

  const links = [
    { href: '#home', label: t.nav.home },
    { href: '#services', label: t.nav.services },
    { href: '#modes', label: t.nav.modes },
    { href: '#process', label: t.nav.process },
    { href: '#contact', label: t.nav.contact },
  ]

  return (
    <footer className="bg-navy text-on-dark">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 md:grid-cols-2 md:px-6 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-5">
          <div className="flex items-center gap-3">
            <Image src="/images/prospera-logo.png" alt="" width={52} height={52} className="size-13 rounded-full" />
            <span className="flex flex-col">
              <span className="font-heading text-xl font-semibold tracking-wide">PROSPERA HR</span>
              <span className="text-sm text-gold">{t.tagline}</span>
            </span>
          </div>
          <p className="max-w-sm leading-relaxed text-on-dark-muted">{t.footer.about}</p>
          <p className="font-heading text-sm text-on-dark-muted">Continuous Growth. Endless Possibilities.</p>
        </div>

        <nav aria-label={t.footer.quickLinks} className="flex flex-col gap-4 lg:col-span-3">
          <h2 className="text-sm font-semibold tracking-wider text-gold uppercase">{t.footer.quickLinks}</h2>
          <ul className="flex flex-col gap-2">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-on-dark-muted hover:text-on-dark">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="text-left text-on-dark-muted underline-offset-4 hover:text-on-dark hover:underline"
              >
                {t.footer.privacy}
              </button>
            </li>
          </ul>
        </nav>

        <div className="flex flex-col gap-4 md:col-span-2 lg:col-span-4">
          <h2 className="text-sm font-semibold tracking-wider text-gold uppercase">{t.footer.contact}</h2>
          <address className="flex flex-col gap-2 not-italic leading-relaxed text-on-dark-muted">
            <span>{t.contact.address}</span>
            <span>{t.footer.hours}</span>
            <a href={contactInfo.phoneHref} className="hover:text-on-dark">
              {contactInfo.phone}
            </a>
            <a href={`mailto:${contactInfo.email}`} className="hover:text-on-dark">
              {contactInfo.email}
            </a>
            <a href={contactInfo.lineHref} target="_blank" rel="noopener noreferrer" className="hover:text-on-dark">
              LINE {contactInfo.lineId}
            </a>
          </address>
        </div>
      </div>
      <div className="border-t border-on-dark/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-sm text-on-dark-muted md:flex-row md:items-center md:justify-between md:px-6">
          <p>{t.footer.copyright}</p>
          <a href={contactInfo.website} className="hover:text-on-dark">
            prosperahrth.com
          </a>
        </div>
      </div>
    </footer>
  )
}
