import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { categories } from '@/lib/catalog'

export function CategoryGrid() {
  return (
    <section aria-labelledby="categorias-title" className="mx-auto max-w-6xl px-4 py-16">
      <div className="mb-8 flex flex-col gap-2">
        <p className="eyebrow" aria-hidden="true">01 — Catálogo</p>
        <h2 id="categorias-title" className="font-display text-5xl font-extrabold uppercase md:text-6xl">
          Categorías
        </h2>
        <p className="max-w-xl leading-relaxed text-muted-foreground">
          Todo el paragolpes, de la carcasa al último clip.
        </p>
      </div>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {categories.map((c, i) => (
          <li key={c.slug} className={i === 0 ? 'col-span-2 row-span-2' : ''}>
            <Link
              href={`/catalogo?categoria=${c.slug}`}
              className="group relative flex h-full min-h-40 overflow-hidden rounded-lg border bg-white"
            >
              <Image
                src={c.image || '/placeholder.svg'}
                alt=""
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-contain p-3 pb-14 transition-transform duration-300 group-hover:scale-105"
              />
              <span className="relative m-3 mt-auto flex w-[calc(100%-1.5rem)] items-center justify-between gap-2 rounded-md bg-card/95 px-4 py-2.5 shadow-sm transition-colors group-hover:bg-primary">
                <span className="font-display text-lg font-bold uppercase tracking-wide">{c.name}</span>
                <ArrowUpRight className="size-5 text-ink transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
