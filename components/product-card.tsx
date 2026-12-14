import Image from 'next/image'
import Link from 'next/link'
import { AddToQuoteButton } from '@/components/add-to-quote-button'
import { AvailabilityBadge } from '@/components/availability-badge'
import { compatLabel, getCategory, imageKindLabel, productImage, qualityLabel, type Product } from '@/lib/catalog'

export function ProductCard({ product }: { product: Product }) {
  const category = getCategory(product.category)
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border bg-card transition-shadow hover:shadow-lg hover:shadow-black/5">
      <Link href={`/repuesto/${product.slug}`} className="group relative block aspect-[4/3] bg-white">
        <Image
          src={productImage(product) || '/placeholder.svg'}
          alt={`${product.name} para ${compatLabel(product.compat[0])}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3">
          <AvailabilityBadge availability={product.availability} />
        </span>
        {imageKindLabel[product.imageKind] && (
          <span className="absolute right-2 bottom-2 rounded bg-muted/90 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            {imageKindLabel[product.imageKind]}
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <span>
            {category?.name} · {qualityLabel[product.quality]}
          </span>
          <span className="font-mono tabular-nums">{product.code}</span>
        </div>
        <h3 className="text-lg leading-snug font-bold text-balance">
          <Link href={`/repuesto/${product.slug}`} className="hover:text-ink">
            {product.name}
          </Link>
        </h3>
        <ul className="flex flex-col gap-1 text-sm leading-relaxed text-muted-foreground">
          {product.compat.slice(0, 2).map((c) => (
            <li key={`${c.brand}-${c.model}`}>{compatLabel(c)}</li>
          ))}
          {product.compat.length > 2 && <li>y {product.compat.length - 2} modelos más</li>}
        </ul>
        <AddToQuoteButton slug={product.slug} name={product.name} code={product.code} className="mt-auto" />
      </div>
    </article>
  )
}
