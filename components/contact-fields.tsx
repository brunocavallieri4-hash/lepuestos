'use client'

import Link from 'next/link'
import { cn } from '@/lib/utils'

export type ContactValues = {
  name: string
  whatsapp: string
  email: string
  vehicle: string
  channel: 'whatsapp' | 'email'
  consent: boolean
  marketing: boolean
}

export type FieldErrors = Partial<Record<string, string>>

const inputClass =
  'h-12 w-full rounded-md border border-input bg-card px-3 text-base placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring aria-invalid:border-destructive'

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

export function ContactFields({
  values,
  errors,
  onChange,
}: {
  values: ContactValues
  errors: FieldErrors
  onChange: (patch: Partial<ContactValues>) => void
}) {
  const textFields = [
    { key: 'name', label: 'Nombre', type: 'text', autoComplete: 'name', placeholder: 'Tu nombre' },
    { key: 'whatsapp', label: 'WhatsApp', type: 'tel', autoComplete: 'tel', placeholder: '351 123 4567' },
    { key: 'email', label: 'Email', type: 'email', autoComplete: 'email', placeholder: 'vos@email.com' },
    { key: 'vehicle', label: 'Vehículo (marca, modelo y año)', type: 'text', autoComplete: 'off', placeholder: 'Marca, modelo y año' },
  ] as const

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {textFields.map((f) => (
          <Field key={f.key} id={`c-${f.key}`} label={f.label} error={errors[f.key]}>
            <input
              id={`c-${f.key}`}
              type={f.type}
              autoComplete={f.autoComplete}
              placeholder={f.placeholder}
              value={values[f.key]}
              onChange={(e) => onChange({ [f.key]: e.target.value })}
              aria-invalid={Boolean(errors[f.key])}
              aria-describedby={errors[f.key] ? `c-${f.key}-error` : undefined}
              className={inputClass}
              required
            />
          </Field>
        ))}
      </div>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-1.5 text-sm font-semibold">¿Por dónde preferís que te respondamos?</legend>
        <div className="flex gap-2">
          {(
            [
              ['whatsapp', 'WhatsApp'],
              ['email', 'Email'],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className={cn(
                'flex h-12 flex-1 cursor-pointer items-center justify-center rounded-md border font-semibold has-[:checked]:border-foreground has-[:checked]:bg-foreground has-[:checked]:text-background has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ring',
              )}
            >
              <input
                type="radio"
                name="channel"
                value={value}
                checked={values.channel === value}
                onChange={() => onChange({ channel: value })}
                className="sr-only"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-3">
        <label className="flex items-start gap-3 text-sm leading-relaxed">
          <input
            type="checkbox"
            checked={values.consent}
            onChange={(e) => onChange({ consent: e.target.checked })}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'c-consent-error' : undefined}
            className="mt-1 size-4 accent-primary"
          />
          <span>
            Acepto que Lepuestos use mis datos para responder esta consulta, según la{' '}
            <Link href="/privacidad" className="font-semibold underline">
              política de privacidad
            </Link>
            .
          </span>
        </label>
        {errors.consent && (
          <p id="c-consent-error" className="text-sm text-destructive">
            {errors.consent}
          </p>
        )}
        <label className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
          <input
            type="checkbox"
            checked={values.marketing}
            onChange={(e) => onChange({ marketing: e.target.checked })}
            className="mt-1 size-4 accent-primary"
          />
          <span>Quiero recibir novedades y ofertas (opcional).</span>
        </label>
      </div>
    </div>
  )
}
