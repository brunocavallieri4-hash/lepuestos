import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <Link href="/" className={cn('flex items-center gap-2', className)} aria-label="Lepuestos, ir al inicio">
      <span
        aria-hidden="true"
        className="flex size-8 items-center justify-center rounded-md bg-primary font-display text-lg font-extrabold text-primary-foreground"
      >
        L
      </span>
      <span
        className={cn(
          'font-display text-2xl font-extrabold uppercase tracking-wide',
          inverted ? 'text-ink-foreground' : 'text-foreground',
        )}
      >
        Lepuestos
      </span>
    </Link>
  )
}
