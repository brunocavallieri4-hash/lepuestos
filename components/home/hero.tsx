import Image from 'next/image'
import { Truck } from 'lucide-react'
import { VehicleSearch } from '@/components/vehicle-search'

export function HomeHero() {
  return (
    <section className="relative overflow-hidden border-b">
      <div className="absolute inset-0">
        <Image
          src="/images/hero.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-25 md:opacity-100 md:[mask-image:linear-gradient(to_left,black_40%,transparent_85%)]"
        />
      </div>
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-12 md:py-20 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col gap-6">
          <p className="flex w-fit items-center gap-2 rounded-full border bg-card px-3 py-1 text-sm font-medium">
            <Truck className="size-4 text-primary" aria-hidden="true" />
            Envíos desde Córdoba a todo el país
          </p>
          <h1 className="font-display text-5xl leading-none font-extrabold uppercase text-balance md:text-7xl">
            El repuesto de tu auto chino, <span className="text-primary">sin vueltas.</span>
          </h1>
          <p className="max-w-lg text-lg leading-relaxed text-pretty text-muted-foreground">
            Importamos repuestos para Chery, Geely, JAC, BAIC, Haval, Great Wall, DFSK y Lifan. Buscá por tu vehículo,
            armá tu lista y te cotizamos por WhatsApp.
          </p>
        </div>
        <VehicleSearch />
      </div>
    </section>
  )
}
