import Link from 'next/link'
import { brands } from '@/lib/catalog'

export function BrandStrip() {
  return (
    <section aria-labelledby="marcas-title" className="border-y bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8">
        <h2 id="marcas-title" className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Repuestos para las marcas chinas más vendidas
        </h2>
        <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
          {brands.map((b) => (
            <li key={b.slug}>
              <Link
                href={`/catalogo?marca=${b.slug}`}
                className="flex h-14 items-center justify-center rounded-md border bg-card font-display text-xl font-bold uppercase tracking-wide transition-colors hover:border-ink hover:text-ink"
              >
                {b.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
