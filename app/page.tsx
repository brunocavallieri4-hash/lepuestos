import { HomeHero } from '@/components/home/hero'
import { BrandStrip } from '@/components/home/brand-strip'
import { CategoryGrid } from '@/components/home/category-grid'
import { HowItWorks } from '@/components/home/how-it-works'
import { FeaturedProducts } from '@/components/home/featured-products'
import { TrustSection } from '@/components/home/trust-section'
import { Faq } from '@/components/home/faq'
import { FinalCta } from '@/components/home/final-cta'

export default function HomePage() {
  return (
    <main>
      <HomeHero />
      <BrandStrip />
      <CategoryGrid />
      <HowItWorks />
      <FeaturedProducts />
      <TrustSection />
      <Faq />
      <FinalCta />
    </main>
  )
}
