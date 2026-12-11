import type { Metadata } from 'next'
import { QuoteView } from '@/components/quote-view'

export const metadata: Metadata = {
  title: 'Mi cotización',
  description: 'Revisá tu lista de repuestos y pedí tu cotización por WhatsApp o email.',
  robots: { index: false },
}

export default function QuotePage() {
  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10">
      <h1 className="font-display text-4xl font-extrabold uppercase md:text-5xl">Mi cotización</h1>
      <QuoteView />
    </main>
  )
}
