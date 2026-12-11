'use client'

import Link from 'next/link'
import { useState, useTransition } from 'react'
import { track } from '@vercel/analytics'
import { CheckCircle2, Mail, MessageCircle, Minus, Plus, Trash2 } from 'lucide-react'
import { submitLead } from '@/app/actions'
import { ContactFields, type ContactValues, type FieldErrors } from '@/components/contact-fields'
import { buildQuoteMessage } from '@/lib/messages'
import { quoteActions, useQuoteStore, type QuoteItem } from '@/lib/quote-store'
import { mailtoUrl, site, whatsappUrl } from '@/lib/site'

type Sent = { id: string; channel: 'whatsapp' | 'email'; href: string; items: QuoteItem[] }

export function QuoteView() {
  const { items, vehicle, contact, attribution } = useQuoteStore()
  const [draft, setDraft] = useState<Partial<ContactValues>>({})
  const [errors, setErrors] = useState<FieldErrors>({})
  const [sent, setSent] = useState<Sent | null>(null)
  const [website, setWebsite] = useState('')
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
      const result = await submitLead({
        type: 'cotizacion',
        ...values,
        items: items.map((i) => ({ slug: i.slug, qty: i.qty })),
        attribution,
        website,
      })
      if (!result.ok) {
        setErrors(result.errors)
        return
      }
      const saved = { name: values.name, whatsapp: values.whatsapp, email: values.email, vehicle: values.vehicle }
      quoteActions.setContact(saved)
      const message = buildQuoteMessage(saved, items, result.id)
      const href =
        values.channel === 'whatsapp'
          ? whatsappUrl(message)
          : mailtoUrl(`Pedido de cotización ${result.id}`, message, values.email)
      track('quote_submitted', { canal: values.channel, items: items.length })
      setSent({ id: result.id, channel: values.channel, href, items })
      quoteActions.clearItems()
      setErrors({})
    })
  }

  if (sent) {
    return (
      <div className="flex flex-col items-start gap-5 rounded-lg border bg-card p-8">
        <CheckCircle2 className="size-10 text-whatsapp" aria-hidden="true" />
        <h2 className="font-display text-3xl font-extrabold uppercase">¡Recibimos tu pedido!</h2>
        <p className="max-w-xl leading-relaxed text-muted-foreground">
          Tu número de consulta es <strong className="text-foreground">{sent.id}</strong>. Para agilizar la respuesta,
          enviá el detalle por {sent.channel === 'whatsapp' ? 'WhatsApp' : 'email'}. Te respondemos {site.responseTime}.
        </p>
        <ul className="flex flex-col gap-1 text-sm">
          {sent.items.map((i) => (
            <li key={i.slug}>
              {i.qty} × {i.name} <span className="text-muted-foreground">[{i.code}]</span>
            </li>
          ))}
        </ul>
        <a
          href={sent.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('whatsapp_click', { origen: 'cotizacion' })}
          className={`flex h-12 items-center gap-2 rounded-md px-6 font-semibold hover:opacity-90 ${
            sent.channel === 'whatsapp' ? 'bg-whatsapp text-whatsapp-foreground' : 'bg-ink text-ink-foreground'
          }`}
        >
          {sent.channel === 'whatsapp' ? (
            <MessageCircle className="size-5" aria-hidden="true" />
          ) : (
            <Mail className="size-5" aria-hidden="true" />
          )}
          Enviar por {sent.channel === 'whatsapp' ? 'WhatsApp' : 'email'}
        </a>
        <Link href="/catalogo" className="font-semibold text-primary hover:underline">
          Seguir buscando repuestos
        </Link>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-start gap-4 rounded-lg border bg-card p-8">
        <h2 className="font-display text-2xl font-bold uppercase">Tu lista está vacía</h2>
        <p className="leading-relaxed text-muted-foreground">
          Buscá los repuestos que necesitás y tocá “Pedir cotización” para sumarlos.
        </p>
        <Link
          href="/catalogo"
          className="flex h-12 items-center rounded-md bg-primary px-6 font-semibold text-primary-foreground hover:opacity-90"
        >
          Ir al catálogo
        </Link>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-8 lg:grid-cols-5">
      <section aria-labelledby="lista-title" className="flex flex-col gap-4 lg:col-span-2">
        <h2 id="lista-title" className="font-display text-2xl font-bold uppercase">
          Tu lista ({items.length})
        </h2>
        <ul className="flex flex-col divide-y rounded-lg border bg-card">
          {items.map((item) => (
            <li key={item.slug} className="flex flex-col gap-3 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Link href={`/repuesto/${item.slug}`} className="font-semibold leading-snug hover:text-primary">
                    {item.name}
                  </Link>
                  <p className="text-sm tabular-nums text-muted-foreground">{item.code}</p>
                </div>
                <button
                  type="button"
                  onClick={() => quoteActions.remove(item.slug)}
                  className="flex size-9 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                  <span className="sr-only">Quitar {item.name}</span>
                </button>
              </div>
              <div className="flex items-center gap-2" role="group" aria-label={`Cantidad de ${item.name}`}>
                <button
                  type="button"
                  onClick={() => quoteActions.setQty(item.slug, item.qty - 1)}
                  disabled={item.qty <= 1}
                  className="flex size-9 items-center justify-center rounded-md border disabled:opacity-40"
                >
                  <Minus className="size-4" aria-hidden="true" />
                  <span className="sr-only">Restar uno</span>
                </button>
                <span className="w-8 text-center font-semibold tabular-nums" aria-live="polite">
                  {item.qty}
                </span>
                <button
                  type="button"
                  onClick={() => quoteActions.setQty(item.slug, item.qty + 1)}
                  disabled={item.qty >= 20}
                  className="flex size-9 items-center justify-center rounded-md border disabled:opacity-40"
                >
                  <Plus className="size-4" aria-hidden="true" />
                  <span className="sr-only">Sumar uno</span>
                </button>
              </div>
            </li>
          ))}
        </ul>
        <Link href="/catalogo" className="text-sm font-semibold text-primary hover:underline">
          + Agregar más repuestos
        </Link>
      </section>

      <section aria-labelledby="datos-title" className="flex flex-col gap-5 rounded-lg border bg-card p-5 lg:col-span-3">
        <h2 id="datos-title" className="font-display text-2xl font-bold uppercase">
          Tus datos
        </h2>
        <ContactFields
          values={values}
          errors={errors}
          onChange={(patch) => setDraft((d) => ({ ...values, ...d, ...patch }))}
        />
        <input
          type="text"
          name="website"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
        {errors.form && <p className="text-sm text-destructive">{errors.form}</p>}
        <button
          type="submit"
          disabled={pending}
          className="flex h-12 items-center justify-center rounded-md bg-primary px-6 font-display text-lg font-bold uppercase tracking-wide text-primary-foreground hover:opacity-90 disabled:opacity-60"
        >
          {pending ? 'Enviando…' : 'Pedir cotización'}
        </button>
        <p className="text-sm text-muted-foreground">Te respondemos {site.responseTime}. Sin compromiso de compra.</p>
      </section>
    </form>
  )
}
