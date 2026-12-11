import type { QuoteItem, SavedContact } from '@/lib/quote-store'

export function buildQuoteMessage(contact: SavedContact, items: QuoteItem[], id: string) {
  const lines = [
    `Hola Lepuestos, quiero pedir cotización (${id}).`,
    '',
    `Nombre: ${contact.name}`,
    `Vehículo: ${contact.vehicle}`,
    `WhatsApp: ${contact.whatsapp}`,
    `Email: ${contact.email}`,
    '',
    'Repuestos:',
    ...items.map((i) => `• ${i.qty} x ${i.name} [${i.code}]`),
  ]
  return lines.join('\n')
}

export function buildNotFoundMessage(contact: SavedContact, description: string, id: string) {
  return [
    `Hola Lepuestos, no encontré un repuesto en la web (${id}).`,
    '',
    `Nombre: ${contact.name}`,
    `Vehículo: ${contact.vehicle}`,
    `Busco: ${description}`,
    '',
    'Si tengo una foto del repuesto, la adjunto en este chat.',
  ].join('\n')
}
