import { ChevronDown } from 'lucide-react'
import { site } from '@/lib/site'

const faqs = [
  {
    q: '¿Por qué no figuran los precios?',
    a: 'Los precios de importación cambian seguido. Para darte un valor real y actualizado, cotizamos cada pedido y te respondemos con precio y plazo de entrega.',
  },
  {
    q: '¿Cuánto tardan en responder?',
    a: `Respondemos ${site.responseTime}. Por WhatsApp suele ser mucho más rápido.`,
  },
  {
    q: '¿Hacen envíos al interior?',
    a: 'Sí, enviamos a todo el país desde Córdoba por transporte o correo. El costo de envío se incluye en la cotización.',
  },
  {
    q: '¿Cómo sé si el repuesto es para mi auto?',
    a: 'Cada repuesto indica marca, modelo y años compatibles. Antes de enviarlo confirmamos la compatibilidad con los datos de tu vehículo.',
  },
  {
    q: '¿Qué pasa si no encuentro el repuesto en la web?',
    a: 'Completá el formulario de "No encontré mi repuesto" o mandanos una foto por WhatsApp. Si no lo tenemos, lo importamos.',
  },
  {
    q: '¿Qué diferencia hay entre Original (OE) y Aftermarket?',
    a: 'Original (OE) es la misma pieza que trae el auto de fábrica. Aftermarket es un reemplazo de otro fabricante con la misma forma y anclajes, a menor precio. En cada repuesto indicamos cuál es.',
  },
  {
    q: '¿Las fotos son de la pieza real?',
    a: 'La mayoría son fotos de la pieza exacta. Las marcadas como "Foto de referencia" muestran una pieza igual o muy similar (por ejemplo, la del otro lado). Si querés ver la pieza exacta antes de comprar, pedinos fotos por WhatsApp.',
  },
  {
    q: '¿Qué medios de pago aceptan?',
    a: 'Transferencia bancaria, Mercado Pago y efectivo en retiro. Lo coordinamos junto con la cotización.',
  },
]

export function Faq() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }

  return (
    <section id="preguntas" aria-labelledby="faq-title" className="mx-auto max-w-3xl scroll-mt-20 px-4 py-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="eyebrow mb-3" aria-hidden="true">04 — Dudas</p>
      <h2 id="faq-title" className="mb-8 font-display text-5xl font-extrabold uppercase md:text-6xl">
        Preguntas frecuentes
      </h2>
      <div className="flex flex-col divide-y border-y">
        {faqs.map((f) => (
          <details key={f.q} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold [&::-webkit-details-marker]:hidden">
              {f.q}
              <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="pb-5 leading-relaxed text-muted-foreground">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
