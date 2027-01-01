'use client'

import { useEffect, useRef } from 'react'
import { AlertTriangle, ArrowRight, Building2, CheckCircle2, X, type LucideIcon } from 'lucide-react'
import { useLanguage } from '@/lib/i18n/language-provider'
import { serviceKeys, type ServiceKey } from '@/lib/i18n/dictionary'

type ServiceDetailDialogProps = {
  service: ServiceKey | null
  icon: LucideIcon | null
  onClose: () => void
}

export function ServiceDetailDialog({ service, icon: Icon, onClose }: ServiceDetailDialogProps) {
  const { t, inquireAbout } = useLanguage()
  const ref = useRef<HTMLDialogElement>(null)
  const d = t.services.detail

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (service && !dialog.open) dialog.showModal()
    if (!service && dialog.open) dialog.close()
  }, [service])

  const item = service ? t.services.items[service] : null
  const pillarNumber = service ? serviceKeys.indexOf(service) + 1 : 0

  function handleInquire() {
    if (!service) return
    onClose()
    inquireAbout(service)
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby="service-detail-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-3xl rounded-3xl bg-background p-0 text-navy shadow-2xl backdrop:bg-navy/60 backdrop:backdrop-blur-sm"
    >
      {item && (
        <div className="flex max-h-[88vh] flex-col">
          <header className="flex items-start justify-between gap-4 border-t-4 border-gold bg-navy p-6 text-on-dark md:p-8">
            <div className="flex items-start gap-4">
              {Icon && (
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gold text-navy">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
              )}
              <div className="flex flex-col gap-1">
                <p className="text-xs font-semibold tracking-widest text-gold uppercase">
                  {d.pillar} {pillarNumber}
                </p>
                <h2 id="service-detail-title" className="text-balance text-xl font-semibold leading-snug md:text-2xl">
                  {item.title}
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={d.close}
              className="flex size-10 shrink-0 items-center justify-center rounded-full text-on-dark hover:bg-on-dark/10 focus-visible:outline-2 focus-visible:outline-gold"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </header>

          <div className="flex flex-col gap-6 overflow-y-auto p-6 md:p-8">
            <section aria-labelledby="detail-pains" className="flex flex-col gap-3 rounded-2xl bg-surface p-5">
              <h3 id="detail-pains" className="flex items-center gap-2 text-sm font-semibold tracking-wide text-navy uppercase">
                <AlertTriangle className="size-4 text-gold" aria-hidden="true" />
                {d.painPoints}
              </h3>
              <p className="leading-relaxed text-muted-foreground">{item.pains}</p>
            </section>

            <section aria-labelledby="detail-deliverables" className="flex flex-col gap-4">
              <h3
                id="detail-deliverables"
                className="flex items-center gap-2 text-sm font-semibold tracking-wide text-navy uppercase"
              >
                <CheckCircle2 className="size-4 text-emerald" aria-hidden="true" />
                {d.deliverables}
              </h3>
              <ul className="grid gap-3 sm:grid-cols-2">
                {item.deliverables.map((deliverable) => (
                  <li
                    key={deliverable.title}
                    className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 text-navy"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald" aria-hidden="true" />
                      <h4 className="text-sm font-semibold leading-snug text-pretty">{deliverable.title}</h4>
                    </div>
                    <ul className="flex flex-col gap-1.5 pl-7">
                      {deliverable.points.map((point) => (
                        <li key={point} className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="detail-ideal" className="flex flex-col gap-3 border-l-0 border-t border-border pt-6">
              <h3 id="detail-ideal" className="flex items-center gap-2 text-sm font-semibold tracking-wide text-navy uppercase">
                <Building2 className="size-4 text-gold" aria-hidden="true" />
                {d.idealFor}
              </h3>
              <p className="leading-relaxed text-muted-foreground">{item.idealFor}</p>
            </section>
          </div>

          <footer className="flex flex-col-reverse gap-3 border-t border-border p-6 sm:flex-row sm:items-center sm:justify-end md:px-8">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-navy hover:bg-muted"
            >
              {d.close}
            </button>
            <button
              type="button"
              onClick={handleInquire}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy shadow-sm transition-colors hover:bg-gold/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
            >
              {d.cta}
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </footer>
        </div>
      )}
    </dialog>
  )
}
