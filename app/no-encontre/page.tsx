import type { Metadata } from 'next'
import { NotFoundForm } from '@/components/not-found-form'

export const metadata: Metadata = {
  title: 'No encontré mi repuesto',
  description: 'Contanos qué repuesto necesitás para tu auto chino y lo buscamos o lo importamos.',
}

export default function NotFoundRequestPage() {
  return (
    <main className="mx-auto grid max-w-6xl gap-10 px-4 py-10 lg:grid-cols-5">
      <div className="flex flex-col gap-4 lg:col-span-2">
        <h1 className="font-display text-4xl leading-none font-extrabold uppercase text-balance md:text-5xl">
          ¿No encontraste tu repuesto?
        </h1>
        <p className="text-lg leading-relaxed text-muted-foreground">
          Nuestro catálogo online es solo una parte de lo que tenemos. Describí la pieza y te decimos si la tenemos o
          cuánto tarda en llegar importada.
        </p>
        <ul className="flex flex-col gap-2 leading-relaxed">
          <li>• Si tenés el código de la pieza, incluilo.</li>
          <li>• Una foto del repuesto o de la etiqueta ayuda mucho.</li>
          <li>• El año y la versión del auto evitan errores.</li>
        </ul>
      </div>
      <div className="lg:col-span-3">
        <NotFoundForm />
      </div>
    </main>
  )
}
