import { MapPin, PackageCheck, ShieldCheck, Truck } from 'lucide-react'

const items = [
  { icon: Truck, title: 'Envíos a todo el país', text: 'Despachamos por transporte o correo a cualquier provincia.' },
  { icon: PackageCheck, title: 'Importación directa', text: 'Traemos lo que no se consigue en el mercado local.' },
  { icon: ShieldCheck, title: 'Compatibilidad verificada', text: 'Confirmamos que la pieza corresponde a tu vehículo antes de enviarla.' },
  { icon: MapPin, title: 'Base en Córdoba', text: 'Podés retirar en persona coordinando por WhatsApp.' },
]

export function TrustSection() {
  return (
    <section aria-labelledby="confianza-title" className="border-y bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <h2 id="confianza-title" className="sr-only">
          Por qué comprar en Lepuestos
        </h2>
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex flex-col gap-3">
              <span className="flex size-12 items-center justify-center rounded-full bg-primary">
                <Icon className="size-6 text-ink" aria-hidden="true" />
              </span>
              <h3 className="font-display text-xl font-bold uppercase">{title}</h3>
              <p className="leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
