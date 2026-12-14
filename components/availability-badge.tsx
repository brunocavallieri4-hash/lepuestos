import { availabilityLabel, type Availability } from '@/lib/catalog'
import { cn } from '@/lib/utils'

export function AvailabilityBadge({ availability }: { availability: Availability }) {
  // Las piezas por importar no llevan etiqueta
  if (availability === 'importar') return null
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded px-2 py-1 text-xs font-bold uppercase tracking-wider',
        availability === 'stock' && 'bg-whatsapp text-whatsapp-foreground',
        availability === 'pedido' && 'bg-ink text-ink-foreground',
      )}
    >
      {availabilityLabel[availability]}
    </span>
  )
}
