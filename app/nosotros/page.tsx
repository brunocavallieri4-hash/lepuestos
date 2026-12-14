import type { Metadata } from 'next'
import Image from 'next/image'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Quiénes somos',
  description: 'Lepuestos es una importadora de repuestos para autos chinos con base en Córdoba y envíos a todo el país.',
}

export default function AboutPage() {
  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-10">
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col gap-5">
          <h1 className="font-display text-5xl leading-none font-extrabold uppercase text-balance">Quiénes somos</h1>
          <p className="text-lg leading-relaxed text-muted-foreground">
            En Lepuestos nos especializamos en repuestos para vehículos de marcas chinas. Sabemos lo difícil que es
            conseguir una pieza de carrocería para un BYD o un Haval, y por eso importamos directo de fábrica para que
            tu auto no quede parado.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            Trabajamos con talleres y particulares de todo el país. Cotizamos cada pedido de forma personalizada, con
            precio real y plazo de entrega claro.
          </p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
          <Image src="/images/hero.png" alt="Repuestos en el depósito de Lepuestos" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </div>
      <dl className="grid gap-6 rounded-lg border bg-card p-6 sm:grid-cols-3">
        <div className="flex flex-col gap-1">
          <dt className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Ubicación</dt>
          <dd className="font-medium">{site.address}</dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Horario</dt>
          <dd className="font-medium">{site.hours}</dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Contacto</dt>
          <dd className="font-medium">
            <a href={`mailto:${site.email}`} className="hover:text-ink">
              {site.email}
            </a>
          </dd>
        </div>
      </dl>
    </main>
  )
}
