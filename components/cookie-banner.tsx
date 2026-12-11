'use client'

import Link from 'next/link'
import { useSyncExternalStore } from 'react'
import { Button } from '@/components/ui/button'

const KEY = 'lepuestos:cookies'
const listeners = new Set<() => void>()

function subscribe(l: () => void) {
  listeners.add(l)
  return () => {
    listeners.delete(l)
  }
}

function choose(value: 'all' | 'essential') {
  try {
    localStorage.setItem(KEY, value)
  } catch {}
  listeners.forEach((l) => l())
}

export function CookieBanner() {
  const decided = useSyncExternalStore(
    subscribe,
    () => {
      try {
        return localStorage.getItem(KEY) !== null
      } catch {
        return true
      }
    },
    () => true,
  )

  if (decided) return null

  return (
    <div
      role="region"
      aria-label="Aviso de cookies"
      className="fixed inset-x-4 bottom-20 z-50 mx-auto flex max-w-xl flex-col gap-3 rounded-lg border bg-card p-4 shadow-xl sm:bottom-4 sm:left-4 sm:right-auto"
    >
      <p className="text-sm leading-relaxed text-muted-foreground">
        Usamos cookies para medir visitas y mejorar la web. Podés leer más en nuestra{' '}
        <Link href="/privacidad" className="font-medium text-foreground underline">
          política de privacidad
        </Link>
        .
      </p>
      <div className="flex gap-2">
        <Button className="h-10 px-4" onClick={() => choose('all')}>
          Aceptar
        </Button>
        <Button variant="outline" className="h-10 px-4" onClick={() => choose('essential')}>
          Solo necesarias
        </Button>
      </div>
    </div>
  )
}
