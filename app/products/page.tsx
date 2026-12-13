import type { Metadata } from 'next'
import { Suspense } from 'react'
import { PageHero } from '@/components/site/page-hero'
import { ProductCatalog } from '@/components/product/product-catalog'

export const metadata: Metadata = {
  title: 'Products',
  description:
    'Precision injection molded parts for automotive, smart home, industrial control and medical fluid applications. Filter by category and resin.',
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const { category } = await searchParams
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Products' }]}
        eyebrow="Catalog"
        title="Precision molded parts across four industries"
        intro="Filter by category and resin. Every part is molded to your drawing, with MOQ 2,000 pcs."
      />
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8">
          <Suspense fallback={null}>
            <ProductCatalog initialCategory={category} />
          </Suspense>
        </div>
      </section>
    </>
  )
}
