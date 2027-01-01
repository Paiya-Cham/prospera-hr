'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { dictionaries, type Dictionary, type Lang, type ServiceKey } from './dictionary'

type LanguageContextValue = {
  lang: Lang
  t: Dictionary
  setLang: (lang: Lang) => void
  privacyOpen: boolean
  setPrivacyOpen: (open: boolean) => void
  selectedServices: ServiceKey[]
  setSelectedServices: (services: ServiceKey[]) => void
  inquireAbout: (service: ServiceKey) => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)
const STORAGE_KEY = 'prospera-lang'

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('th')
  const [privacyOpen, setPrivacyOpen] = useState(false)
  const [selectedServices, setSelectedServices] = useState<ServiceKey[]>([])

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'th' || stored === 'en') setLangState(stored)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    window.localStorage.setItem(STORAGE_KEY, next)
  }, [])

  const inquireAbout = useCallback((service: ServiceKey) => {
    setSelectedServices((prev) => (prev.includes(service) ? prev : [...prev, service]))
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    requestAnimationFrame(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
    })
  }, [])

  const value = useMemo(
    () => ({
      lang,
      t: dictionaries[lang],
      setLang,
      privacyOpen,
      setPrivacyOpen,
      selectedServices,
      setSelectedServices,
      inquireAbout,
    }),
    [lang, setLang, privacyOpen, selectedServices, inquireAbout],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
