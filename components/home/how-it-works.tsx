import { Guilloche } from '@/components/guilloche'
import { site } from '@/lib/site'

const steps = [
  {
    title: 'Buscá tu repuesto',
    text: 'Elegí marca, modelo y año, o escribí el nombre o código de la pieza.',
  },
  {
    title: 'Armá tu lista',
    text: 'Sumá todos los repuestos que necesitás y dejanos tus datos de contacto.',
  },
  {
    title: 'Recibí la cotización',
    text: `Te respondemos por WhatsApp o email ${site.responseTime} con precio y plazo.`,
  },
  {
    title: 'Te lo enviamos',
    text: 'Coordinamos el pago y despachamos a cualquier punto del país.',
  },
]

export function HowItWorks() {
  return (
    <section id="como-funciona" aria-labelledby="como-title" className="relative isolate scroll-mt-20 overflow-hidden bg-ink text-ink-foreground">
      <Guilloche className="absolute -top-56 -right-56 -z-10 size-[560px] text-white opacity-10" />
      <div className="mx-auto max-w-6xl px-4 py-16">
        <p className="eyebrow mb-3 text-primary" aria-hidden="true">02 — Proceso</p>
        <h2 id="como-title" className="mb-10 font-display text-5xl font-extrabold uppercase md:text-6xl">
          Cómo funciona
        </h2>
        <ol className="grid gap-8 md:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="flex flex-col gap-3 border-t border-white/25 pt-5">
              <span className="font-display text-6xl leading-none font-extrabold text-primary">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="font-display text-2xl font-bold uppercase">{step.title}</h3>
              <p className="leading-relaxed text-ink-foreground/85">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
