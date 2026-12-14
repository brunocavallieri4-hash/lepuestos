import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { WhatsappFloat } from '@/components/whatsapp-float'
import { CookieBanner } from '@/components/cookie-banner'
import { AttributionCapture } from '@/components/attribution-capture'
import { site } from '@/lib/site'
import './globals.css'

const display = localFont({
  src: './fonts/BigShouldersDisplay.woff2',
  weight: '100 900',
  variable: '--font-display-face',
  display: 'swap',
})
const sans = localFont({ src: './fonts/Manrope.woff2', weight: '200 800', variable: '--font-sans-face', display: 'swap' })
const mono = localFont({
  src: [
    { path: './fonts/IBMPlexMono-400.woff2', weight: '400' },
    { path: './fonts/IBMPlexMono-500.woff2', weight: '500' },
  ],
  variable: '--font-mono-face',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Lepuestos | Repuestos para autos chinos con envío a todo el país',
    template: '%s | Lepuestos',
  },
  description:
    'Paragolpes y repuestos de carrocería para BYD Song Pro, Haval H6 HEV y Haval Jolion. Importadora en Córdoba con envíos a toda Argentina. Pedí tu cotización por WhatsApp.',
  keywords: ['repuestos autos chinos', 'paragolpes BYD Song Pro', 'paragolpes Haval H6', 'paragolpes Haval Jolion', 'repuestos BYD', 'repuestos Haval', 'Córdoba'],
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
  themeColor: '#ffffff',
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
    <html lang="es-AR" className={`${display.variable} ${sans.variable} ${mono.variable} bg-background`}>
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
