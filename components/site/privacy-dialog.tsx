'use client'

import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { useLanguage } from '@/lib/i18n/language-provider'

export function PrivacyDialog() {
  const { t, privacyOpen, setPrivacyOpen } = useLanguage()
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (privacyOpen && !dialog.open) dialog.showModal()
    if (!privacyOpen && dialog.open) dialog.close()
  }, [privacyOpen])

  return (
    <dialog
      ref={ref}
      aria-labelledby="privacy-title"
      onClose={() => setPrivacyOpen(false)}
      onClick={(e) => {
        if (e.target === e.currentTarget) setPrivacyOpen(false)
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-2xl rounded-3xl bg-background p-0 text-navy shadow-2xl backdrop:bg-navy/60 backdrop:backdrop-blur-sm"
    >
      <div className="flex max-h-[85vh] flex-col">
        <div className="flex items-start justify-between gap-4 border-b border-border p-6 md:p-8">
          <div className="flex flex-col gap-1">
            <h2 id="privacy-title" className="text-2xl font-semibold">
              {t.privacy.title}
            </h2>
            <p className="text-sm text-muted-foreground">{t.privacy.updated}</p>
          </div>
          <button
            type="button"
            onClick={() => setPrivacyOpen(false)}
            aria-label={t.privacy.close}
            className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-muted"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <div className="flex flex-col gap-6 overflow-y-auto p-6 md:p-8">
          <section className="flex flex-col gap-2 rounded-2xl border border-gold/40 bg-gold/5 p-5">
            <h3 className="font-semibold text-emerald">{t.privacy.controllerLabel}</h3>
            <p className="leading-relaxed text-navy">{t.privacy.controller}</p>
          </section>
          {t.privacy.sections.map((s) => (
            <section key={s.heading} className="flex flex-col gap-2">
              <h3 className="font-semibold text-emerald">{s.heading}</h3>
              <p className="leading-relaxed text-muted-foreground">{s.body}</p>
            </section>
          ))}
        </div>
      </div>
    </dialog>
  )
}
