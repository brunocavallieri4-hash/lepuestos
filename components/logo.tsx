import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <Link href="/" className={cn('flex items-center gap-2', className)} aria-label="Lepuestos, ir al inicio">
      <Image src="/logo.png" alt="" aria-hidden="true" width={48} height={48} priority className="size-12 shrink-0" />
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
