import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { brands } from '@/lib/catalog'

export function BrandStrip() {
  return (
    <section aria-labelledby="marcas-title" className="border-y bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8">
        <h2 id="marcas-title" className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Repuestos de carrocería para
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {brands.map((b) => (
            <li key={b.slug}>
              <Link
                href={`/catalogo?marca=${b.slug}`}
                className="group flex items-center justify-between gap-3 rounded-lg border bg-card px-6 py-5 transition-colors hover:border-ink"
              >
                <span className="font-display text-3xl font-bold uppercase tracking-wide group-hover:text-ink">{b.name}</span>
                <ArrowUpRight
                  className="size-5 text-ink transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
