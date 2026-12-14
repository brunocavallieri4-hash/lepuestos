import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { ProductCard } from '@/components/product-card'
import { products } from '@/lib/catalog'

export function FeaturedProducts() {
  // Las piezas grandes de cada modelo: paragolpes delanteros y traseros
  const featured = products
    .filter((p) => p.category === 'paragolpes-delanteros' || p.category === 'paragolpes-traseros')
    .filter((p, i, all) => all.findIndex((o) => o.category === p.category && o.compat[0].model === p.compat[0].model) === i)
    .slice(0, 6)
  return (
    <section aria-labelledby="destacados-title" className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-2">
          <p className="eyebrow" aria-hidden="true">03 — Destacados</p>
          <h2 id="destacados-title" className="font-display text-5xl font-extrabold uppercase md:text-6xl">
            Paragolpes
          </h2>
          <p className="leading-relaxed text-muted-foreground">Delanteros y traseros para BYD Song Pro, Haval H6 HEV y Haval Jolion.</p>
        </div>
        <Link href="/catalogo" className="flex items-center gap-2 font-semibold text-ink hover:underline">
          Ver todo el catálogo
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </section>
  )
}
