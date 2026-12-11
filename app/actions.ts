'use server'

import { getProduct } from '@/lib/catalog'

export type LeadInput = {
  type: 'cotizacion' | 'no-encontrado'
  name: string
  whatsapp: string
  email: string
  vehicle: string
  channel: 'whatsapp' | 'email'
  consent: boolean
  marketing: boolean
  items: { slug: string; qty: number }[]
  description?: string
  attribution?: { source?: string; medium?: string; campaign?: string; landing?: string } | null
  website?: string
}

export type LeadResult =
  | { ok: true; id: string }
  | { ok: false; errors: Partial<Record<'name' | 'whatsapp' | 'email' | 'vehicle' | 'consent' | 'description' | 'form', string>> }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function clean(value: unknown, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

export async function submitLead(input: LeadInput): Promise<LeadResult> {
  if (clean(input?.website, 200)) return { ok: true, id: 'ok' }

  const name = clean(input.name, 80)
  const whatsapp = clean(input.whatsapp, 30).replace(/[^\d+]/g, '')
  const email = clean(input.email, 120).toLowerCase()
  const vehicle = clean(input.vehicle, 120)
  const description = clean(input.description, 1000)
  const type = input.type === 'no-encontrado' ? 'no-encontrado' : 'cotizacion'
  const channel = input.channel === 'email' ? 'email' : 'whatsapp'

  const errors: Extract<LeadResult, { ok: false }>['errors'] = {}
  if (name.length < 2) errors.name = 'Ingresá tu nombre.'
  if (whatsapp.replace(/\D/g, '').length < 8 || whatsapp.replace(/\D/g, '').length > 15)
    errors.whatsapp = 'Ingresá un WhatsApp válido, con código de área.'
  if (!EMAIL_RE.test(email)) errors.email = 'Ingresá un email válido.'
  if (vehicle.length < 3) errors.vehicle = 'Contanos marca, modelo y año.'
  if (input.consent !== true) errors.consent = 'Necesitamos tu autorización para responderte.'
  if (type === 'no-encontrado' && description.length < 3) errors.description = 'Describí el repuesto que buscás.'

  const rawItems = Array.isArray(input.items) ? input.items.slice(0, 30) : []
  const items = rawItems
    .map((i) => ({ product: getProduct(clean(i?.slug, 120)), qty: Number(i?.qty) }))
    .filter((i) => i.product && Number.isInteger(i.qty) && i.qty >= 1 && i.qty <= 20)
    .map((i) => ({ code: i.product!.code, name: i.product!.name, qty: i.qty }))

  if (type === 'cotizacion' && items.length === 0) errors.form = 'Tu lista de cotización está vacía.'
  if (Object.keys(errors).length > 0) return { ok: false, errors }

  const id = `LP-${Date.now().toString(36).toUpperCase()}`
  const lead = {
    id,
    type,
    createdAt: new Date().toISOString(),
    name,
    whatsapp,
    email,
    vehicle,
    channel,
    marketing: input.marketing === true,
    items,
    description,
    attribution: {
      source: clean(input.attribution?.source, 80),
      medium: clean(input.attribution?.medium, 80),
      campaign: clean(input.attribution?.campaign, 120),
      landing: clean(input.attribution?.landing, 200),
    },
  }

  // TODO: persistir en la base/CRM elegida (Neon, planilla, HubSpot) y enviar email al equipo y al cliente.
  console.log('[lepuestos] nuevo registro', JSON.stringify(lead))

  return { ok: true, id }
}
