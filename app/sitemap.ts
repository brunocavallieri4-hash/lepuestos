import type { MetadataRoute } from 'next'
import { brands, categories, products } from '@/lib/catalog'
import { site } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ['', '/catalogo', '/no-encontre', '/nosotros', '/privacidad'].map((path) => ({
    url: `${site.url}${path}`,
  }))
  const brandRoutes = brands.map((b) => ({ url: `${site.url}/catalogo?marca=${b.slug}` }))
  const categoryRoutes = categories.map((c) => ({ url: `${site.url}/catalogo?categoria=${c.slug}` }))
  const productRoutes = products.map((p) => ({ url: `${site.url}/repuesto/${p.slug}` }))
  return [...staticRoutes, ...brandRoutes, ...categoryRoutes, ...productRoutes]
}
