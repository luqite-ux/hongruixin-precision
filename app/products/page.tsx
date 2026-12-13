import type { Metadata } from 'next'
import { Suspense } from 'react'
import { PageHero } from '@/components/site/page-hero'
import { ProductCatalog } from '@/components/product/product-catalog'
import { getCategories, getProducts } from '@/lib/storefront-data'
import { getSiteContent, siteContentMetadata } from '@/lib/site-content/site-content'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const cms = await siteContentMetadata('/products', 'en')
  return {
    title: cms.title ?? 'Products',
    description:
      cms.description ??
      '14 precision injection molded parts across automotive, smart home, industrial control and medical fluid control. MOQ 2,000 pcs.',
    ...(cms.robots ? { robots: cms.robots } : {}),
  }
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; lang?: string }>
}) {
  const { category, lang } = await searchParams
  const locale = lang?.trim() || 'en'
  const [categories, products, snapshot] = await Promise.all([
    getCategories(locale),
    getProducts(locale),
    getSiteContent(locale),
  ])

  const introMod = snapshot?.pages
    .find((p) => p.path === '/products')
    ?.modules.find((m) => m.type === 'section_intro')

  const content = (
    <>
      <PageHero
        crumbs={[{ label: 'Products' }]}
        eyebrow="Catalog"
        title={
          typeof introMod?.values?.heading === 'string'
            ? introMod.values.heading
            : 'Precision molded parts across four industries'
        }
        intro={
          typeof introMod?.values?.subtitle === 'string'
            ? introMod.values.subtitle
            : 'Filter by industry category and engineering resin. Every part is molded to customer drawing with MOQ 2,000 pcs.'
        }
      />
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8">
          <Suspense fallback={null}>
            <ProductCatalog
              categories={categories}
              products={products}
              initialCategory={category}
            />
          </Suspense>
        </div>
      </section>
    </>
  )

  return snapshot ? (
    <div data-hq-content-version={snapshot.version}>{content}</div>
  ) : (
    content
  )
}
