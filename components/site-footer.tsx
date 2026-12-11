import Link from 'next/link'
import { Logo } from '@/components/logo'
import { brands } from '@/lib/catalog'
import { site } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-4">
        <div className="flex flex-col gap-4 md:col-span-2">
          <Logo inverted />
          <p className="max-w-sm leading-relaxed text-ink-foreground/70">
            Importadora de repuestos para autos chinos. Despachamos desde {site.city} a todo el país.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <h2 className="font-display text-lg font-bold uppercase tracking-wide">Marcas</h2>
          <ul className="grid grid-cols-2 gap-2 text-sm text-ink-foreground/70">
            {brands.map((b) => (
              <li key={b.slug}>
                <Link href={`/catalogo?marca=${b.slug}`} className="hover:text-ink-foreground">
                  {b.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-3">
          <h2 className="font-display text-lg font-bold uppercase tracking-wide">Contacto</h2>
          <ul className="flex flex-col gap-2 text-sm text-ink-foreground/70">
            <li>
              <a href={`https://wa.me/${site.whatsapp}`} className="hover:text-ink-foreground">
                WhatsApp {site.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-ink-foreground">
                {site.email}
              </a>
            </li>
            <li>{site.address}</li>
            <li>{site.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-ink-foreground/60 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Lepuestos. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <Link href="/privacidad" className="hover:text-ink-foreground">
              Política de privacidad
            </Link>
            <Link href="/nosotros" className="hover:text-ink-foreground">
              Quiénes somos
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
