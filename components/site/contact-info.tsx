'use client'

import { Clock, ExternalLink, Globe, Mail, MapPin, MessageCircle, Phone, ThumbsUp, type LucideIcon } from 'lucide-react'
import { useLanguage } from '@/lib/i18n/language-provider'
import { contactInfo } from '@/lib/i18n/dictionary'

function InfoRow({ icon: Icon, label, children }: { icon: LucideIcon; label: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-4">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-on-dark/10 text-gold">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <div className="flex min-w-0 flex-col gap-0.5">
        <span className="text-xs font-semibold tracking-wider text-on-dark-muted uppercase">{label}</span>
        <div className="leading-relaxed text-on-dark">{children}</div>
      </div>
    </li>
  )
}

const linkClass = 'break-words underline-offset-4 hover:text-gold hover:underline'

export function ContactInfo() {
  const { t } = useLanguage()
  const c = t.contact

  return (
    <div className="flex flex-col gap-8 rounded-3xl bg-navy p-8 md:p-10">
      <ul className="flex flex-col gap-6">
        <InfoRow icon={MapPin} label={c.office}>
          <p>{c.address}</p>
          <a
            href={contactInfo.mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-gold hover:underline"
          >
            {c.openMap}
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </InfoRow>
        <InfoRow icon={Clock} label={c.hoursLabel}>
          {c.hours}
        </InfoRow>
        <InfoRow icon={Phone} label={c.phone}>
          <a href={contactInfo.phoneHref} className={linkClass}>
            {contactInfo.phone}
          </a>
          <span className="text-on-dark-muted">{' · '}</span>
          <a href={contactInfo.whatsappHref} target="_blank" rel="noopener noreferrer" className={linkClass}>
            WhatsApp
          </a>
        </InfoRow>
        <InfoRow icon={Mail} label={c.email}>
          <a href={`mailto:${contactInfo.email}`} className={linkClass}>
            {contactInfo.email}
          </a>
        </InfoRow>
        <InfoRow icon={Globe} label={c.website}>
          <a href={contactInfo.website} target="_blank" rel="noopener noreferrer" className={linkClass}>
            prosperahrth.com
          </a>
        </InfoRow>
        <InfoRow icon={ThumbsUp} label={c.facebook}>
          <a href={contactInfo.facebook} target="_blank" rel="noopener noreferrer" className={linkClass}>
            facebook.com/ProsperaHR
          </a>
        </InfoRow>
        <InfoRow icon={MessageCircle} label={c.line}>
          {contactInfo.lineId}
        </InfoRow>
      </ul>
      <a
        href={contactInfo.lineHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-navy transition-colors hover:bg-gold/90"
      >
        <MessageCircle className="size-4" aria-hidden="true" />
        {c.addLine} {contactInfo.lineId}
      </a>
    </div>
  )
}
