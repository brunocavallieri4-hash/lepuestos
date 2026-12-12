import Link from 'next/link'
import { Logo } from '@/components/logo'
import { brands } from '@/lib/catalog'
import { site } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="border-t-4 border-ink bg-surface text-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-4">
        <div className="flex flex-col gap-4 md:col-span-2">
          <Logo />
          <p className="max-w-sm leading-relaxed text-muted-foreground">
            Importadora de repuestos para autos chinos. Despachamos desde {site.city} a todo el país.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <h2 className="font-display text-lg font-bold uppercase tracking-wide">Marcas</h2>
          <ul className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
            {brands.map((b) => (
              <li key={b.slug}>
                <Link href={`/catalogo?marca=${b.slug}`} className="hover:text-ink">
                  {b.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-3">
          <h2 className="font-display text-lg font-bold uppercase tracking-wide">Contacto</h2>
          <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
            <li>
              <a href={`https://wa.me/${site.whatsapp}`} className="hover:text-ink">
                WhatsApp {site.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-ink">
                {site.email}
              </a>
            </li>
            <li>{site.address}</li>
            <li>{site.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Lepuestos. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <Link href="/privacidad" className="hover:text-ink">
              Política de privacidad
            </Link>
            <Link href="/nosotros" className="hover:text-ink">
              Quiénes somos
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
