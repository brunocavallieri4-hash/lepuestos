'use client'

import { usePathname } from 'next/navigation'
import { track } from '@vercel/analytics'
import { MessageCircle } from 'lucide-react'
import { site, whatsappUrl } from '@/lib/site'

export function WhatsappFloat() {
  const pathname = usePathname()

  function buildMessage() {
    const title = document.title.split('|')[0].trim()
    return `Hola Lepuestos, te escribo desde la web. Estaba viendo: ${title} (${site.url}${pathname})`
  }

  return (
    <a
      href={whatsappUrl(`Hola Lepuestos, te escribo desde la web (${site.url}${pathname})`)}
      onClick={(e) => {
        e.currentTarget.href = whatsappUrl(buildMessage())
        track('whatsapp_click', { origen: 'flotante', pagina: pathname })
      }}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-4 bottom-4 z-50 flex h-14 items-center gap-2 rounded-full bg-whatsapp px-5 font-semibold text-whatsapp-foreground shadow-lg transition-transform hover:scale-105"
    >
      <MessageCircle className="size-6" aria-hidden="true" />
      <span className="hidden sm:inline">Escribinos</span>
      <span className="sr-only">por WhatsApp</span>
    </a>
  )
}
