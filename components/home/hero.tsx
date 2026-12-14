import Image from 'next/image'
import { BadgeCheck, Truck } from 'lucide-react'
import { VehicleSearch } from '@/components/vehicle-search'
import { Guilloche } from '@/components/guilloche'

export function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden bg-background">
      <Guilloche
        spin
        className="absolute -top-40 -right-56 -z-10 size-[820px] text-ink opacity-[0.07] max-lg:hidden"
      />
      <div className="mx-auto grid max-w-6xl gap-12 px-4 pt-10 pb-16 md:pt-16 md:pb-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="flex flex-col gap-7">
          <p className="flex w-fit items-center gap-2 rounded-full border bg-surface px-3 py-1 font-mono text-xs uppercase tracking-wider text-foreground/80">
            <Truck className="size-4 text-ink" aria-hidden="true" />
            Envíos desde Córdoba a todo el país
          </p>
          <h1 className="font-display text-6xl leading-[0.92] font-extrabold uppercase text-balance md:text-8xl">
            El repuesto de tu auto chino, <span className="highlight text-ink">sin vueltas.</span>
          </h1>
          <p className="max-w-lg text-lg leading-relaxed text-pretty text-muted-foreground">
            Paragolpes, rejillas, molduras, soportes y tornillería para BYD Song Pro, Haval H6 HEV y Haval Jolion.
            Buscá por tu vehículo, armá tu lista y te cotizamos por WhatsApp.
          </p>
          <VehicleSearch />
        </div>

        <div className="relative mx-auto w-full max-w-md max-lg:hidden">
          <div aria-hidden="true" className="absolute inset-0 translate-x-5 translate-y-5 rounded-2xl bg-primary" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-xl shadow-black/10">
            <Image src="/images/hero.png" alt="" fill priority sizes="28rem" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 -left-8 flex items-center gap-3 rounded-xl bg-ink px-4 py-3 text-ink-foreground shadow-lg">
            <BadgeCheck className="size-6 text-primary" aria-hidden="true" />
            <div className="leading-tight">
              <p className="font-display text-lg font-bold uppercase">Compatibilidad verificada</p>
              <p className="font-mono text-xs text-ink-foreground/80">Antes de enviar tu pieza</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
