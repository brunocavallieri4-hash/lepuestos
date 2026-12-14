import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MessageCircle } from 'lucide-react'
import { AddToQuoteButton } from '@/components/add-to-quote-button'
import { AvailabilityBadge } from '@/components/availability-badge'
import { ProductCard } from '@/components/product-card'
import { compatLabel, getCategory, getProduct, imageKindLabel, productImage, products, qualityLabel } from '@/lib/catalog'
import { site, whatsappUrl } from '@/lib/site'

type Params = Promise<{ slug: string }>

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) return {}
  const fits = product.compat.map(compatLabel).join(', ')
  return {
    title: `${product.name} ${compatLabel(product.compat[0])}`,
    description: `${product.name} (${product.code}) compatible con ${fits}. Cotizá por WhatsApp con envío a todo el país.`,
    alternates: { canonical: `/repuesto/${product.slug}` },
    openGraph: { images: [productImage(product)] },
  }
}

export default async function ProductPage({ params }: { params: Params }) {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) notFound()

  const category = getCategory(product.category)
  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 3)
  const waMessage = `Hola Lepuestos, quiero consultar por: ${product.name} [${product.code}] (${site.url}/repuesto/${product.slug})`

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    sku: product.code,
    description: product.description,
    image: productImage(product).startsWith("http") ? productImage(product) : `${site.url}${productImage(product)}`,
    category: category?.name,
    brand: { '@type': 'Brand', name: 'Lepuestos' },
  }

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Migas de pan" className="text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground">
          Inicio
        </Link>{' '}
        /{' '}
        <Link href={`/catalogo?categoria=${product.category}`} className="hover:text-foreground">
          {category?.name}
        </Link>{' '}
        / {product.name}
      </nav>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="relative aspect-[4/3] self-start overflow-hidden rounded-xl border bg-white">
          <Image
            src={productImage(product) || '/placeholder.svg'}
            alt={`${product.name} para ${compatLabel(product.compat[0])}`}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-contain p-4"
          />
          {imageKindLabel[product.imageKind] && (
            <span className="absolute right-3 bottom-3 rounded bg-muted/90 px-2 py-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              {imageKindLabel[product.imageKind]}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <AvailabilityBadge availability={product.availability} />
            <span className="rounded-md border px-2.5 py-0.5 text-xs font-semibold">{qualityLabel[product.quality]}</span>
            <span className="font-mono text-sm tabular-nums text-muted-foreground">Cód. {product.code}</span>
          </div>
          <h1 className="font-display text-4xl leading-none font-extrabold uppercase text-balance md:text-5xl">
            {product.name}
          </h1>
          <p className="text-lg leading-relaxed text-muted-foreground">{product.description}</p>

          <div className="rounded-lg border bg-card">
            <h2 className="border-b px-4 py-3 font-display text-lg font-bold uppercase">Compatible con</h2>
            <ul className="divide-y">
              {product.compat.map((c) => (
                <li key={`${c.brand}-${c.model}`} className="px-4 py-3">
                  <Link
                    href={`/catalogo?marca=${c.brand}&modelo=${c.model}`}
                    className="font-medium hover:text-ink"
                  >
                    {compatLabel(c)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <AddToQuoteButton
              slug={product.slug}
              name={product.name}
              code={product.code}
              size="lg"
              className="flex-1"
            />
            <a
              href={whatsappUrl(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 flex-1 items-center justify-center gap-2 rounded-md bg-whatsapp px-4 font-semibold text-whatsapp-foreground hover:opacity-90"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              Consultar por WhatsApp
            </a>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            El precio se informa en la cotización. Respondemos {site.responseTime}.
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="relacionados-title" className="flex flex-col gap-6">
          <h2 id="relacionados-title" className="font-display text-3xl font-extrabold uppercase">
            Más en {category?.name}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </main>
  )
}
