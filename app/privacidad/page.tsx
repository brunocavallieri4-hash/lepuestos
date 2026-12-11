import type { Metadata } from 'next'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Política de privacidad',
  description: 'Cómo Lepuestos trata los datos personales de quienes piden cotizaciones.',
}

export default function PrivacyPage() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-10 leading-relaxed">
      <h1 className="font-display text-5xl font-extrabold uppercase">Política de privacidad</h1>
      <p className="text-muted-foreground">
        Esta política se rige por la Ley 25.326 de Protección de Datos Personales de la República Argentina.
      </p>
      <section className="flex flex-col gap-2">
        <h2 className="font-display text-2xl font-bold uppercase">Qué datos pedimos</h2>
        <p>Nombre, WhatsApp, email y datos del vehículo, únicamente para responder tu consulta o cotización.</p>
      </section>
      <section className="flex flex-col gap-2">
        <h2 className="font-display text-2xl font-bold uppercase">Para qué los usamos</h2>
        <p>
          Para contactarte con la cotización solicitada. Si lo autorizás de forma expresa, también para enviarte
          novedades y ofertas. No vendemos ni cedemos tus datos a terceros.
        </p>
      </section>
      <section className="flex flex-col gap-2">
        <h2 className="font-display text-2xl font-bold uppercase">Cookies y medición</h2>
        <p>Usamos herramientas de analítica para saber cómo se usa la web y mejorarla.</p>
      </section>
      <section className="flex flex-col gap-2">
        <h2 className="font-display text-2xl font-bold uppercase">Tus derechos</h2>
        <p>
          Podés pedir el acceso, la rectificación o la eliminación de tus datos escribiendo a{' '}
          <a href={`mailto:${site.email}`} className="font-semibold underline">
            {site.email}
          </a>
          . La Agencia de Acceso a la Información Pública es el órgano de control de la Ley 25.326.
        </p>
      </section>
    </main>
  )
}
