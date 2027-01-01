'use client'

import { useId, useState } from 'react'
import { AlertCircle, CheckCircle2, Loader2, Send, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useLanguage } from '@/lib/i18n/language-provider'
import {
  contactInfo,
  dictionaries,
  FORM_ACCESS_KEY,
  FORM_ENDPOINT,
  FORM_FROM_NAME,
  FORM_SUBJECT,
  serviceKeys,
  type ServiceKey,
} from '@/lib/i18n/dictionary'

type Status = 'idle' | 'submitting' | 'success' | 'error'

type Errors = Partial<Record<'name' | 'contact' | 'interests' | 'consent', string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^[+\d][\d\s-]{7,15}$/

const inputClass =
  'w-full rounded-xl border border-input bg-background px-4 py-3 text-base text-navy placeholder:text-muted-foreground/70 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/40 aria-[invalid=true]:border-destructive'

export function ConsultationForm() {
  const { t, lang, setPrivacyOpen, selectedServices, setSelectedServices } = useLanguage()
  const f = t.contact.form
  const uid = useId()
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')

  function toggleService(key: ServiceKey, checked: boolean) {
    setSelectedServices(
      checked ? serviceKeys.filter((k) => k === key || selectedServices.includes(k)) : selectedServices.filter((k) => k !== key),
    )
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === 'submitting') return
    const form = e.currentTarget
    const data = new FormData(form)
    if (String(data.get('_honey') ?? '')) return
    const name = String(data.get('name') ?? '').trim()
    const company = String(data.get('company') ?? '').trim()
    const contact = String(data.get('contact') ?? '').trim()
    const mode = String(data.get('mode') ?? 'online')
    const province = String(data.get('province') ?? '').trim()
    const details = String(data.get('details') ?? '').trim()
    const interests = selectedServices
    const consent = data.get('consent') === 'on'

    const next: Errors = {}
    if (name.length < 2) next.name = f.errors.name
    if (!EMAIL_RE.test(contact) && !PHONE_RE.test(contact)) next.contact = f.errors.contact
    if (interests.length === 0) next.interests = f.errors.interests
    if (!consent) next.consent = f.errors.consent
    setErrors(next)

    if (Object.keys(next).length > 0) {
      const firstKey = Object.keys(next)[0]
      document.getElementById(`${uid}-${firstKey}`)?.focus()
      return
    }

    setStatus('submitting')
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: FORM_ACCESS_KEY,
          subject: FORM_SUBJECT,
          from_name: FORM_FROM_NAME,
          botcheck: '',
          Name: name,
          Company: company || '-',
          'Phone / Email': contact,
          ...(EMAIL_RE.test(contact) ? { email: contact } : {}),
          'Service Mode': mode === 'onsite' ? 'Onsite' : 'Online',
          Province: province || '-',
          Services: interests.map((k) => dictionaries.en.services.items[k].title).join(', '),
          Details: details || '-',
          'Form Language': lang.toUpperCase(),
        }),
      })
      const json = (await res.json().catch(() => null)) as { success?: boolean } | null
      if (!res.ok || json?.success !== true) throw new Error('Submission failed')
      form.reset()
      setSelectedServices([])
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div role="status" aria-live="polite">
        {status === 'success' && (
          <div className="flex items-start gap-3 rounded-2xl border border-emerald/40 bg-emerald/10 p-5 text-emerald">
            <CheckCircle2 className="mt-0.5 size-6 shrink-0" aria-hidden="true" />
            <div className="flex flex-1 flex-col gap-1">
              <p className="font-semibold leading-relaxed">{f.successTitle}</p>
              <p className="text-sm leading-relaxed text-navy">
                {f.successText}{' '}
                <a
                  href={contactInfo.lineHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-emerald underline underline-offset-4"
                >
                  LINE {contactInfo.lineId}
                </a>
              </p>
            </div>
            <button
              type="button"
              onClick={() => setStatus('idle')}
              aria-label={f.dismiss}
              className="flex size-8 shrink-0 items-center justify-center rounded-full hover:bg-emerald/15"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
      {renderForm()}
    </div>
  )

  function renderForm() {
  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={status === 'submitting'}
      className="flex flex-col gap-6 rounded-3xl border border-border bg-card p-6 shadow-sm md:p-10"
    >
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-6 md:grid-cols-2">
        <Field id={`${uid}-name`} label={f.name} required requiredText={f.required} error={errors.name}>
          <input
            id={`${uid}-name`}
            name="name"
            autoComplete="name"
            maxLength={120}
            className={inputClass}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${uid}-name-error` : undefined}
          />
        </Field>
        <Field id={`${uid}-company`} label={f.company}>
          <input id={`${uid}-company`} name="company" autoComplete="organization" maxLength={160} className={inputClass} />
        </Field>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Field id={`${uid}-contact`} label={f.contact} required requiredText={f.required} error={errors.contact}>
          <input
            id={`${uid}-contact`}
            name="contact"
            autoComplete="email"
            maxLength={120}
            className={inputClass}
            aria-invalid={!!errors.contact}
            aria-describedby={errors.contact ? `${uid}-contact-error` : undefined}
          />
        </Field>
        <Field id={`${uid}-province`} label={f.province} hint={f.provinceHint}>
          <input
            id={`${uid}-province`}
            name="province"
            maxLength={80}
            placeholder={f.provincePlaceholder}
            className={inputClass}
            aria-describedby={`${uid}-province-hint`}
          />
        </Field>
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-sm font-semibold text-navy">{f.mode}</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {(['online', 'onsite'] as const).map((mode) => (
            <label
              key={mode}
              className="flex cursor-pointer items-center gap-3 rounded-xl border border-input px-4 py-3 text-navy has-[:checked]:border-gold has-[:checked]:bg-gold/10"
            >
              <input
                type="radio"
                name="mode"
                value={mode}
                defaultChecked={mode === 'online'}
                className="size-4 accent-emerald"
              />
              <span className="font-medium">{mode === 'online' ? f.online : f.onsite}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset
        className="flex flex-col gap-3"
        aria-invalid={!!errors.interests}
        aria-describedby={errors.interests ? `${uid}-interests-error` : undefined}
      >
        <legend className="mb-3 text-sm font-semibold text-navy">
          {f.interests} <span className="text-destructive">*</span>
          <span className="sr-only">({f.required})</span>
        </legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {serviceKeys.map((key, i) => (
            <label
              key={key}
              className="flex cursor-pointer items-center gap-3 rounded-xl border border-input px-4 py-3 text-navy has-[:checked]:border-emerald has-[:checked]:bg-emerald/5"
            >
              <input
                id={i === 0 ? `${uid}-interests` : undefined}
                type="checkbox"
                name="interests"
                value={key}
                checked={selectedServices.includes(key)}
                onChange={(e) => toggleService(key, e.target.checked)}
                className="size-4 accent-emerald"
              />
              <span className="text-sm font-medium leading-snug">{t.services.items[key].title}</span>
            </label>
          ))}
        </div>
        {errors.interests && (
          <p id={`${uid}-interests-error`} className="text-sm text-destructive">
            {errors.interests}
          </p>
        )}
      </fieldset>

      <Field id={`${uid}-details`} label={f.details}>
        <textarea
          id={`${uid}-details`}
          name="details"
          rows={4}
          maxLength={2000}
          placeholder={f.detailsPlaceholder}
          className={cn(inputClass, 'resize-y')}
        />
      </Field>

      <div className="flex flex-col gap-2">
        <label className="flex items-start gap-3 text-sm leading-relaxed text-navy">
          <input
            id={`${uid}-consent`}
            type="checkbox"
            name="consent"
            className="mt-1 size-4 shrink-0 accent-emerald"
            aria-invalid={!!errors.consent}
            aria-describedby={errors.consent ? `${uid}-consent-error` : undefined}
          />
          <span>
            {f.consentPre}{' '}
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="font-semibold text-emerald underline underline-offset-4 hover:text-navy"
            >
              {f.consentLink}
            </button>
          </span>
        </label>
        {errors.consent && (
          <p id={`${uid}-consent-error`} className="text-sm text-destructive">
            {errors.consent}
          </p>
        )}
      </div>

      {status === 'error' && (
        <p role="alert" className="flex items-start gap-2 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>
            {f.errorText}{' '}
            <a href={contactInfo.lineHref} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
              LINE {contactInfo.lineId}
            </a>
          </span>
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-8 py-4 text-base font-semibold text-navy shadow-sm transition-colors hover:bg-gold/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:cursor-wait disabled:opacity-80"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            <span role="status">{f.sending}</span>
          </>
        ) : (
          <>
            <Send className="size-4" aria-hidden="true" />
            {f.submit}
          </>
        )}
      </button>
    </form>
  )
  }
}

function Field({
  id,
  label,
  required,
  requiredText,
  hint,
  error,
  children,
}: {
  id: string
  label: string
  required?: boolean
  requiredText?: string
  hint?: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-semibold text-navy">
        {label}
        {required && (
          <>
            {' '}
            <span className="text-destructive" aria-hidden="true">
              *
            </span>
            <span className="sr-only">({requiredText})</span>
          </>
        )}
      </label>
      {children}
      {hint && (
        <p id={`${id}-hint`} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
