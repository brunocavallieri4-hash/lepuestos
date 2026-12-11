'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { track } from '@vercel/analytics'
import { Search } from 'lucide-react'
import { brands, categories, getBrand, getModel, yearsFor } from '@/lib/catalog'
import { quoteActions, useQuoteStore } from '@/lib/quote-store'
import { cn } from '@/lib/utils'

type Initial = { marca?: string; modelo?: string; anio?: number; categoria?: string; q?: string }

const selectClass =
  'h-12 w-full appearance-none rounded-md border border-input bg-card px-3 text-base text-card-foreground disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-ring'

export function VehicleSearch({ initial, variant = 'hero' }: { initial?: Initial; variant?: 'hero' | 'compact' }) {
  const router = useRouter()
  const { vehicle } = useQuoteStore()
  const hasInitial = Boolean(initial?.marca || initial?.q || initial?.categoria)
  const [mode, setMode] = useState<'vehiculo' | 'texto'>(initial?.q ? 'texto' : 'vehiculo')
  const [marca, setMarca] = useState<string | null>(hasInitial ? (initial?.marca ?? '') : null)
  const [modelo, setModelo] = useState<string | null>(hasInitial ? (initial?.modelo ?? '') : null)
  const [anio, setAnio] = useState<string | null>(hasInitial ? (initial?.anio?.toString() ?? '') : null)
  const [categoria, setCategoria] = useState(initial?.categoria ?? '')
  const [q, setQ] = useState(initial?.q ?? '')

  const currentMarca = marca ?? vehicle?.marca ?? ''
  const currentModelo = modelo ?? vehicle?.modelo ?? ''
  const currentAnio = anio ?? vehicle?.anio?.toString() ?? ''
  const brand = getBrand(currentMarca)
  const years = yearsFor(currentMarca, currentModelo)

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const params = new URLSearchParams()
    if (mode === 'vehiculo') {
      if (currentMarca) params.set('marca', currentMarca)
      if (currentModelo) params.set('modelo', currentModelo)
      if (currentAnio) params.set('anio', currentAnio)
      if (categoria) params.set('categoria', categoria)
      const model = getModel(currentMarca, currentModelo)
      if (brand && model) {
        quoteActions.setVehicle({
          marca: brand.slug,
          modelo: model.slug,
          anio: currentAnio ? Number(currentAnio) : undefined,
          label: `${brand.name} ${model.name}${currentAnio ? ` ${currentAnio}` : ''}`,
        })
      }
    } else if (q.trim()) {
      params.set('q', q.trim())
    }
    track('search', { modo: mode, marca: currentMarca, modelo: currentModelo, q: q.trim() })
    router.push(`/catalogo${params.size ? `?${params}` : ''}`)
  }

  const isHero = variant === 'hero'

  return (
    <form
      onSubmit={submit}
      role="search"
      aria-label="Buscar repuestos"
      className={cn(
        'flex flex-col gap-4 rounded-lg',
        isHero
          ? 'border border-white/10 border-t-2 border-t-primary bg-ink-deep/70 p-5 text-ink-foreground shadow-2xl backdrop-blur-md md:p-6' : 'border bg-card p-4',
      )}
    >
      <div className="flex gap-1 rounded-md bg-muted p-1 text-foreground" role="group" aria-label="Tipo de búsqueda">
        {(
          [
            ['vehiculo', 'Por vehículo'],
            ['texto', 'Por nombre o código'],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={mode === value}
            onClick={() => setMode(value)}
            className={cn(
              'h-10 flex-1 rounded px-3 text-sm font-semibold transition-colors',
              mode === value ? 'bg-card shadow-sm' : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {mode === 'vehiculo' ? (
        <div className={cn('grid gap-3', isHero ? 'sm:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-4')}>
          <label className="flex flex-col gap-1.5">
            <span className={cn('text-xs font-semibold uppercase tracking-wider', isHero ? 'text-ink-foreground/70' : 'text-muted-foreground')}>
              Marca
            </span>
            <select
              className={selectClass}
              value={currentMarca}
              onChange={(e) => {
                setMarca(e.target.value)
                setModelo('')
                setAnio('')
              }}
            >
              <option value="">Todas</option>
              {brands.map((b) => (
                <option key={b.slug} value={b.slug}>
                  {b.name}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className={cn('text-xs font-semibold uppercase tracking-wider', isHero ? 'text-ink-foreground/70' : 'text-muted-foreground')}>
              Modelo
            </span>
            <select
              className={selectClass}
              value={currentModelo}
              disabled={!brand}
              onChange={(e) => {
                setMarca(currentMarca)
                setModelo(e.target.value)
                setAnio('')
              }}
            >
              <option value="">{brand ? 'Todos' : 'Elegí la marca'}</option>
              {brand?.models.map((m) => (
                <option key={m.slug} value={m.slug}>
                  {m.name}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className={cn('text-xs font-semibold uppercase tracking-wider', isHero ? 'text-ink-foreground/70' : 'text-muted-foreground')}>
              Año
            </span>
            <select
              className={selectClass}
              value={currentAnio}
              disabled={years.length === 0}
              onChange={(e) => {
                setMarca(currentMarca)
                setModelo(currentModelo)
                setAnio(e.target.value)
              }}
            >
              <option value="">{years.length ? 'Todos' : 'Elegí el modelo'}</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </label>
          {!isHero && (
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Categoría</span>
              <select className={selectClass} value={categoria} onChange={(e) => setCategoria(e.target.value)}>
                <option value="">Todas</option>
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
      ) : (
        <label className="flex flex-col gap-1.5">
          <span className={cn('text-xs font-semibold uppercase tracking-wider', isHero ? 'text-ink-foreground/70' : 'text-muted-foreground')}>
            Nombre o código del repuesto
          </span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Ej: pastillas de freno Tiggo, LP-FL-0105"
            className="h-12 w-full rounded-md border border-input bg-card px-3 text-base text-card-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring"
          />
        </label>
      )}

      <button
        type="submit"
        className="flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 font-display text-lg font-bold uppercase tracking-wide text-primary-foreground transition-opacity hover:opacity-90"
      >
        <Search className="size-5" aria-hidden="true" />
        Buscar repuestos
      </button>
    </form>
  )
}
