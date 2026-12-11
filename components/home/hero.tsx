import Image from 'next/image'
import { Truck } from 'lucide-react'
import { VehicleSearch } from '@/components/vehicle-search'
import { Guilloche } from '@/components/guilloche'

export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink-deep text-ink-foreground">
      <Image
        src="/images/hero.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      {/* Degradé a tinta (no a blanco): la foto se funde en el fondo oscuro */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-ink-deep/85 md:bg-transparent md:bg-[linear-gradient(90deg,var(--ink-deep)_0%,color-mix(in_oklch,var(--ink)_90%,transparent)_40%,color-mix(in_oklch,var(--ink)_55%,transparent)_72%,color-mix(in_oklch,var(--ink)_30%,transparent)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink-deep/80 to-transparent"
      />
      <Guilloche spin className="absolute top-1/2 -left-48 -z-10 size-[760px] -translate-y-1/2 text-primary opacity-25" />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 md:py-24 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col gap-6">
          <p className="flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs uppercase tracking-wider text-ink-foreground/85 backdrop-blur">
            <Truck className="size-4 text-primary" aria-hidden="true" />
            Envíos desde Córdoba a todo el país
          </p>
          <h1 className="font-display text-6xl leading-[0.9] font-extrabold uppercase text-balance md:text-8xl">
            El repuesto de tu auto chino, <span className="text-primary">sin vueltas.</span>
          </h1>
          <p className="max-w-lg text-lg leading-relaxed text-pretty text-ink-foreground/75">
            Importamos repuestos para Chery, Geely, JAC, BAIC, Haval, Great Wall, DFSK y Lifan. Buscá por tu vehículo,
            armá tu lista y te cotizamos por WhatsApp.
          </p>
        </div>
        <VehicleSearch />
      </div>
    </section>
  )
}
