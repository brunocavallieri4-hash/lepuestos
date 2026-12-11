import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Barlow, Barlow_Condensed } from 'next/font/google'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { WhatsappFloat } from '@/components/whatsapp-float'
import { CookieBanner } from '@/components/cookie-banner'
import { AttributionCapture } from '@/components/attribution-capture'
import { site } from '@/lib/site'
import './globals.css'

const barlow = Barlow({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-barlow' })
const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-barlow-condensed',
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Lepuestos | Repuestos para autos chinos con envío a todo el país',
    template: '%s | Lepuestos',
  },
  description:
    'Repuestos difíciles de conseguir para Chery, Geely, JAC, BAIC, Haval, Great Wall, DFSK y Lifan. Importadora en Córdoba con envíos a toda Argentina. Pedí tu cotización por WhatsApp.',
  keywords: ['repuestos autos chinos', 'repuestos Chery', 'repuestos Geely', 'repuestos JAC', 'repuestos Haval', 'Córdoba'],
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    siteName: 'Lepuestos',
    images: ['/images/hero.png'],
  },
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/logo.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f5f6f8',
}

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AutoPartsStore',
  name: site.name,
  url: site.url,
  email: site.email,
  telephone: site.whatsappDisplay,
  address: { '@type': 'PostalAddress', addressLocality: 'Córdoba', addressRegion: 'Córdoba', addressCountry: 'AR' },
  areaServed: 'AR',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR" className={`${barlow.variable} ${barlowCondensed.variable} bg-background`}>
      <body className="flex min-h-dvh flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <AttributionCapture />
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
        <WhatsappFloat />
        <CookieBanner />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
