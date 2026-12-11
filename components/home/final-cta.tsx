import Link from 'next/link'
import { MessageCircle } from 'lucide-react'
import { site, whatsappUrl } from '@/lib/site'
import { Guilloche } from '@/components/guilloche'

export function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
      <Guilloche className="absolute top-1/2 -right-40 -z-10 size-[620px] -translate-y-1/2 text-white opacity-25" />
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-14 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2">
          <h2 className="font-display text-4xl font-extrabold uppercase text-balance">¿No encontrás tu repuesto?</h2>
          <p className="max-w-xl leading-relaxed text-primary-foreground/85">
            Mandanos una foto o el código de la pieza. Si no la tenemos, la importamos.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/no-encontre"
            className="flex h-12 items-center justify-center rounded-md bg-ink px-6 font-semibold text-ink-foreground hover:opacity-90"
          >
            Completar formulario
          </Link>
          <a
            href={whatsappUrl('Hola Lepuestos, estoy buscando un repuesto que no encontré en la web.')}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 items-center justify-center gap-2 rounded-md bg-background px-6 font-semibold text-foreground hover:opacity-90"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            WhatsApp {site.whatsappDisplay}
          </a>
        </div>
      </div>
    </section>
  )
}
