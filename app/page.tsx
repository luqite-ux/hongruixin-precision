import { ParticleField } from '@/components/three/particle-field'
import { HeroCarousel } from '@/components/home/hero-carousel'
import { MetricsSection } from '@/components/home/metrics-section'
import { StageSection } from '@/components/home/stage-section'
import { CategoriesSection } from '@/components/home/categories-section'
import { FeaturedProducts } from '@/components/home/featured-products'
import { CapabilitiesBento } from '@/components/home/capabilities-bento'
import { PartnerCases } from '@/components/home/partner-cases'
import { CertificatesSection } from '@/components/home/certificates-section'
import { FaqSection } from '@/components/home/faq-section'
import { NewsRfq } from '@/components/home/news-rfq'

export default function HomePage() {
  return (
    <>
      <ParticleField />
      <div className="relative z-10 bg-transparent">
        <HeroCarousel />
        <MetricsSection />
        <StageSection />
        <CategoriesSection />
        <FeaturedProducts />
        <CapabilitiesBento />
        <PartnerCases />
        <CertificatesSection />
        <FaqSection />
        <NewsRfq />
      </div>
    </>
  )
}
