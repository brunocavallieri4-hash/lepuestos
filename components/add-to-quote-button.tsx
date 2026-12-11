'use client'

import Link from 'next/link'
import { track } from '@vercel/analytics'
import { Check, Plus } from 'lucide-react'
import { quoteActions, useQuoteStore } from '@/lib/quote-store'
import { cn } from '@/lib/utils'

type Props = { slug: string; name: string; code: string; size?: 'default' | 'lg'; className?: string }

export function AddToQuoteButton({ slug, name, code, size = 'default', className }: Props) {
  const { items } = useQuoteStore()
  const inList = items.some((i) => i.slug === slug)
  const height = size === 'lg' ? 'h-12 text-base' : 'h-10 text-sm'

  if (inList) {
    return (
      <Link
        href="/cotizacion"
        className={cn(
          'flex items-center justify-center gap-2 rounded-md border-2 border-foreground px-4 font-semibold',
          height,
          className,
        )}
      >
        <Check className="size-4" aria-hidden="true" />
        En tu lista · Ver cotización
      </Link>
    )
  }

  return (
    <button
      type="button"
      onClick={() => {
        quoteActions.add({ slug, name, code })
        track('add_to_quote', { codigo: code })
      }}
      className={cn(
        'flex items-center justify-center gap-2 rounded-md bg-primary px-4 font-semibold text-primary-foreground transition-opacity hover:opacity-90',
        height,
        className,
      )}
    >
      <Plus className="size-4" aria-hidden="true" />
      Pedir cotización
    </button>
  )
}
