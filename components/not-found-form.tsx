'use client'

import { useState, useTransition } from 'react'
import { track } from '@vercel/analytics'
import { CheckCircle2, Mail, MessageCircle } from 'lucide-react'
import { submitLead } from '@/app/actions'
import { ContactFields, type ContactValues, type FieldErrors } from '@/components/contact-fields'
import { buildNotFoundMessage } from '@/lib/messages'
import { quoteActions, useQuoteStore } from '@/lib/quote-store'
import { mailtoUrl, site, whatsappUrl } from '@/lib/site'

export function NotFoundForm() {
  const { vehicle, contact, attribution } = useQuoteStore()
  const [draft, setDraft] = useState<Partial<ContactValues>>({})
  const [description, setDescription] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [sent, setSent] = useState<{ id: string; href: string; channel: 'whatsapp' | 'email' } | null>(null)
  const [pending, startTransition] = useTransition()

  const values: ContactValues = {
    name: draft.name ?? contact?.name ?? '',
    whatsapp: draft.whatsapp ?? contact?.whatsapp ?? '',
    email: draft.email ?? contact?.email ?? '',
    vehicle: draft.vehicle ?? contact?.vehicle ?? vehicle?.label ?? '',
    channel: draft.channel ?? 'whatsapp',
    consent: draft.consent ?? false,
    marketing: draft.marketing ?? false,
  }

  function submit(e: React.FormEvent) {
    e.preventDefault()
    startTransition(async () => {
      const result = await submitLead({ type: 'no-encontrado', ...values, description, items: [], attribution })
      if (!result.ok) {
        setErrors(result.errors)
        return
      }
      const saved = { name: values.name, whatsapp: values.whatsapp, email: values.email, vehicle: values.vehicle }
      quoteActions.setContact(saved)
      const message = buildNotFoundMessage(saved, description, result.id)
      track('not_found_submitted', { canal: values.channel })
      setSent({
        id: result.id,
        channel: values.channel,
        href:
          values.channel === 'whatsapp'
            ? whatsappUrl(message)
            : mailtoUrl(`Busco un repuesto ${result.id}`, message, values.email),
      })
    })
  }

  if (sent) {
    return (
      <div className="flex flex-col items-start gap-5 rounded-lg border bg-card p-8">
        <CheckCircle2 className="size-10 text-whatsapp" aria-hidden="true" />
        <h2 className="font-display text-3xl font-extrabold uppercase">¡Lo vamos a buscar!</h2>
        <p className="max-w-xl leading-relaxed text-muted-foreground">
          Tu consulta es la <strong className="text-foreground">{sent.id}</strong>. Si tenés una foto del repuesto o de la
          etiqueta, mandala por {sent.channel === 'whatsapp' ? 'WhatsApp' : 'email'}: nos ayuda a identificarlo más
          rápido. Respondemos {site.responseTime}.
        </p>
        <a
          href={sent.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex h-12 items-center gap-2 rounded-md px-6 font-semibold hover:opacity-90 ${
            sent.channel === 'whatsapp' ? 'bg-whatsapp text-whatsapp-foreground' : 'bg-ink text-ink-foreground'
          }`}
        >
          {sent.channel === 'whatsapp' ? (
            <MessageCircle className="size-5" aria-hidden="true" />
          ) : (
            <Mail className="size-5" aria-hidden="true" />
          )}
          Enviar foto y detalle
        </a>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-5 rounded-lg border bg-card p-5 md:p-6">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="descripcion" className="text-sm font-semibold">
          ¿Qué repuesto buscás?
        </label>
        <textarea
          id="descripcion"
          rows={4}
          maxLength={1000}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Ej: optica trasera izquierda, código 1234-ABC, o cómo lo describe tu mecánico"
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? 'descripcion-error' : undefined}
          className="w-full rounded-md border border-input bg-card p-3 text-base leading-relaxed placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring aria-invalid:border-destructive"
        />
        {errors.description && (
          <p id="descripcion-error" className="text-sm text-destructive">
            {errors.description}
          </p>
        )}
      </div>
      <ContactFields values={values} errors={errors} onChange={(patch) => setDraft((d) => ({ ...values, ...d, ...patch }))} />
      <button
        type="submit"
        disabled={pending}
        className="flex h-12 items-center justify-center rounded-md bg-primary px-6 font-display text-lg font-bold uppercase tracking-wide text-primary-foreground hover:opacity-90 disabled:opacity-60"
      >
        {pending ? 'Enviando…' : 'Enviar búsqueda'}
      </button>
    </form>
  )
}
