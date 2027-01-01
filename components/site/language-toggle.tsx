'use client'

import { cn } from '@/lib/utils'
import { useLanguage } from '@/lib/i18n/language-provider'
import type { Lang } from '@/lib/i18n/dictionary'

const options: { value: Lang; label: string; full: string }[] = [
  { value: 'th', label: 'TH', full: 'ภาษาไทย' },
  { value: 'en', label: 'EN', full: 'English' },
]

export function LanguageToggle() {
  const { lang, setLang, t } = useLanguage()

  return (
    <div role="group" aria-label={t.nav.langLabel} className="flex items-center rounded-full border border-border bg-muted p-1">
      {options.map((option) => {
        const active = lang === option.value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => setLang(option.value)}
            className={cn(
              'rounded-full px-3 py-1 text-xs font-semibold transition-colors',
              active ? 'bg-navy text-on-dark' : 'text-navy hover:text-emerald',
            )}
          >
            <span aria-hidden="true">{option.label}</span>
            <span className="sr-only">{option.full}</span>
          </button>
        )
      })}
    </div>
  )
}
