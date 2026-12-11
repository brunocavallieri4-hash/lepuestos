'use client'

import Link from 'next/link'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { Car, ClipboardList, Menu, X } from 'lucide-react'
import { Logo } from '@/components/logo'
import { useQuoteStore } from '@/lib/quote-store'
import { cn } from '@/lib/utils'

const nav = [
  { href: '/catalogo', label: 'Catálogo' },
  { href: '/#como-funciona', label: 'Cómo funciona' },
  { href: '/nosotros', label: 'Nosotros' },
  { href: '/#preguntas', label: 'Preguntas' },
  { href: '/no-encontre', label: 'No encontré mi repuesto' },
]

export function SiteHeader() {
  const { items, vehicle } = useQuoteStore()
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const count = items.reduce((sum, i) => sum + i.qty, 0)

  const vehicleHref = vehicle
    ? `/catalogo?marca=${vehicle.marca}&modelo=${vehicle.modelo}${vehicle.anio ? `&anio=${vehicle.anio}` : ''}`
    : '/catalogo'

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Logo />

        <nav aria-label="Principal" className="hidden items-center gap-6 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'text-sm font-medium text-muted-foreground transition-colors hover:text-foreground',
                pathname === item.href && 'text-foreground',
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {vehicle && (
            <Link
              href={vehicleHref}
              className="hidden items-center gap-2 rounded-md border bg-card px-3 py-2 text-sm font-medium md:flex"
            >
              <Car className="size-4 text-primary" aria-hidden="true" />
              <span className="max-w-40 truncate">{vehicle.label}</span>
            </Link>
          )}
          <Link
            href="/cotizacion"
            className="relative flex h-10 items-center gap-2 rounded-md bg-ink px-3 text-sm font-semibold text-ink-foreground transition-opacity hover:opacity-90"
          >
            <ClipboardList className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Mi cotización</span>
            <span
              className="flex min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-bold text-primary-foreground"
              aria-label={`${count} repuestos en la lista`}
            >
              {count}
            </span>
          </Link>
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-md border lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            <span className="sr-only">{open ? 'Cerrar menú' : 'Abrir menú'}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Principal móvil" className="border-t bg-background lg:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-4 py-2">
            {vehicle && (
              <li>
                <Link
                  href={vehicleHref}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 py-3 font-medium"
                >
                  <Car className="size-4 text-primary" aria-hidden="true" />
                  Mi vehículo: {vehicle.label}
                </Link>
              </li>
            )}
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)} className="block py-3 font-medium">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
