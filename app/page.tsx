import type { Metadata } from 'next'
import { ParticleField } from '@/components/three/particle-field'
import { HeroCarousel, type HeroSlideOverride } from '@/components/home/hero-carousel'
import { MetricsSection } from '@/components/home/metrics-section'
import { StageSection } from '@/components/home/stage-section'
import { CategoriesSection } from '@/components/home/categories-section'
import { FeaturedProducts } from '@/components/home/featured-products'
import { CapabilitiesBento } from '@/components/home/capabilities-bento'
import { PartnerCases } from '@/components/home/partner-cases'
import { CertificatesSection } from '@/components/home/certificates-section'
import { FaqSection } from '@/components/home/faq-section'
import { NewsRfq } from '@/components/home/news-rfq'
import { faqCategories } from '@/lib/engineering-reference'
import {
  faqJsonLd,
  organizationJsonLd,
  websiteJsonLd,
} from '@/lib/seo-schema'
import {
  getArticles,
  getCategories,
  getFacilityMedia,
  getProducts,
  getStorefrontTenant,
} from '@/lib/storefront-data'
import { getSiteContent, buildPageMetadata } from '@/lib/site-content/site-content'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  return await buildPageMetadata({ path: '/', locale: 'en' })
}

export default async function HomePage() {
  const [tenant, categories, products, articles, media, snapshot] = await Promise.all([
    getStorefrontTenant('en'),
    getCategories('en'),
    getProducts('en'),
    getArticles('en'),
    getFacilityMedia('en'),
    getSiteContent('en'),
  ])

  const homePage = snapshot?.pages.find((p) => p.path === '/')
  const heroMod = homePage?.modules.find((m) => m.type === 'hero')
  const stageMod = homePage?.modules.find((m) => m.type === 'stage')

  const heroVals = heroMod?.values ?? {}
  const heroOverride: HeroSlideOverride | undefined = heroMod
    ? {
        eyebrow: typeof heroVals.eyebrow === 'string' ? heroVals.eyebrow : undefined,
        title: typeof heroVals.headline === 'string' ? heroVals.headline : undefined,
        text: typeof heroVals.supporting_copy === 'string' ? heroVals.supporting_copy : undefined,
        ctaLabel: typeof heroVals.cta_label === 'string' ? heroVals.cta_label : undefined,
        ctaHref: typeof heroVals.cta_href === 'string' ? heroVals.cta_href : undefined,
        image:
          typeof (heroVals.desktop_image as { url?: unknown } | undefined)?.url === 'string'
            ? String((heroVals.desktop_image as { url: string }).url)
            : undefined,
        mobileImage:
          typeof (heroVals.mobile_image as { url?: unknown } | undefined)?.url === 'string'
            ? String((heroVals.mobile_image as { url: string }).url)
            : undefined,
      }
    : undefined

  const moldBayUrl = media.moldBay[0]?.url || media.equipment[0]?.url || media.banners[0]
  const moldingLineUrl = media.equipment[0]?.url || media.productionLine[0]?.url || media.banners[0]

  const allFaqItems = faqCategories.flatMap((c) => c.items)
  const schemas = [
    organizationJsonLd(tenant),
    websiteJsonLd(tenant),
    faqJsonLd(allFaqItems),
  ]

  const contentBody = (
    <>
      <ParticleField />
      <div className="relative z-10 bg-transparent">
        <HeroCarousel
          banners={media.banners}
          primaryOverride={heroOverride}
          heroStyles={heroMod?.styles}
        />
        <MetricsSection />
        <StageSection
          heading={typeof stageMod?.values?.heading === 'string' ? stageMod.values.heading : undefined}
          subtitle={typeof stageMod?.values?.subtitle === 'string' ? stageMod.values.subtitle : undefined}
          stageStyles={stageMod?.styles}
        />
        <CategoriesSection categories={categories} />
        <FeaturedProducts products={products} categories={categories} />
        <CapabilitiesBento moldBayUrl={moldBayUrl} moldingLineUrl={moldingLineUrl} />
        <PartnerCases products={products} />
        <CertificatesSection certificates={media.certificates} />
        <FaqSection />
        <NewsRfq
          tenant={tenant}
          categories={categories}
          products={products}
          articles={articles}
        />
      </div>
    </>
  )

  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      {snapshot ? (
        <div data-hq-content-version={snapshot.version}>{contentBody}</div>
      ) : (
        contentBody
      )}
    </>
  )
}
