import type { Metadata } from 'next'
import Link from 'next/link'
import { ProductCard } from '@/components/product-card'
import { VehicleSearch } from '@/components/vehicle-search'
import { filterProducts, getBrand, getCategory, getModel } from '@/lib/catalog'

type SearchParams = Promise<Record<string, string | string[] | undefined>>

function one(value: string | string[] | undefined) {
  return typeof value === 'string' ? value : undefined
}

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const sp = await searchParams
  const brand = getBrand(one(sp.marca))
  const model = getModel(one(sp.marca), one(sp.modelo))
  const category = getCategory(one(sp.categoria))
  const parts = [category?.name ?? 'Repuestos', brand && `para ${brand.name}`, model?.name].filter(Boolean)
  return {
    title: parts.join(' '),
    description: `Catálogo de ${parts.join(' ').toLowerCase()}. Pedí tu cotización por WhatsApp y recibilo en todo el país.`,
  }
}

export default async function CatalogPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams
  const anioRaw = Number(one(sp.anio))
  const filters = {
    marca: one(sp.marca),
    modelo: one(sp.modelo),
    anio: Number.isInteger(anioRaw) && anioRaw > 1990 ? anioRaw : undefined,
    categoria: one(sp.categoria),
    q: one(sp.q)?.slice(0, 80),
  }
  const results = filterProducts(filters)
  const brand = getBrand(filters.marca)
  const model = getModel(filters.marca, filters.modelo)
  const category = getCategory(filters.categoria)

  const heading = filters.q
    ? `Resultados para “${filters.q}”`
    : [category?.name ?? 'Repuestos', brand && `para ${brand.name}`, model?.name, filters.anio].filter(Boolean).join(' ')

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10">
      <div className="flex flex-col gap-2">
        <nav aria-label="Migas de pan" className="text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground">
            Inicio
          </Link>{' '}
          / Catálogo
        </nav>
        <h1 className="font-display text-4xl font-extrabold uppercase text-balance md:text-5xl">{heading}</h1>
        <p className="text-muted-foreground">
          {results.length} {results.length === 1 ? 'repuesto encontrado' : 'repuestos encontrados'}
        </p>
      </div>

      <VehicleSearch key={JSON.stringify(filters)} initial={filters} variant="compact" />

      {results.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-start gap-4 rounded-lg border bg-card p-8">
          <h2 className="font-display text-2xl font-bold uppercase">No encontramos ese repuesto en la web</h2>
          <p className="max-w-xl leading-relaxed text-muted-foreground">
            Que no figure no significa que no lo tengamos. Contanos qué necesitás y lo buscamos o lo importamos.
          </p>
          <Link
            href="/no-encontre"
            className="flex h-12 items-center rounded-md bg-primary px-6 font-semibold text-primary-foreground hover:opacity-90"
          >
            Pedir un repuesto que no encontré
          </Link>
        </div>
      )}

      {results.length > 0 && (
        <p className="text-sm text-muted-foreground">
          ¿No está lo que buscás?{' '}
          <Link href="/no-encontre" className="font-semibold text-primary hover:underline">
            Avisanos y lo conseguimos
          </Link>
          .
        </p>
      )}
    </main>
  )
}
