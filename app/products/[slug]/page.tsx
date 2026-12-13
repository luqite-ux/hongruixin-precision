import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Check } from 'lucide-react'
import { categoryBySlug, productBySlug, products } from '@/lib/data'
import { PageHero } from '@/components/site/page-hero'
import { ProductShowroom } from '@/components/product/product-showroom'
import { InquiryDialog } from '@/components/product/inquiry-dialog'

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const p = productBySlug(slug)
  return p ? { title: p.name, description: p.summary } : {}
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = productBySlug(slug)
  if (!product) notFound()
  const category = categoryBySlug(product.category)
  const images = product.image ? [product.image] : []

  const List = ({ title, items }: { title: string; items: string[] }) => (
    <div>
      <h3 className="mb-3 text-lg font-semibold">{title}</h3>
      <ul className="flex flex-col gap-2">
        {items.map((h) => (
          <li key={h} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
            <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            {h}
          </li>
        ))}
      </ul>
    </div>
  )

  return (
    <>
      <PageHero
        crumbs={[
          { label: 'Products', href: '/products' },
          { label: category?.short ?? 'Category', href: `/products?category=${product.category}` },
          { label: product.name },
        ]}
        eyebrow={product.materialLabel}
        title={product.name}
        intro={product.summary}
      />
      <section className="py-12 md:py-16">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-4 md:px-8 lg:grid-cols-[1.1fr_1fr]">
          <div>
            {images.length > 0 ? (
              <ProductShowroom name={product.name} images={images} />
            ) : (
              <div className="flex aspect-[4/3] items-center justify-center rounded-lg border border-border bg-background p-8 text-center text-sm text-muted-foreground">
                Product photography is being prepared. Request drawings and samples through an inquiry.
              </div>
            )}
          </div>
          <div className="flex flex-col gap-6">
            <table className="w-full border-collapse text-sm">
              <caption className="sr-only">Specifications</caption>
              <tbody>
                {product.specs.map(([k, v]) => (
                  <tr key={k} className="border-b border-border">
                    <th scope="row" className="w-2/5 py-3 pr-4 text-left font-medium text-muted-foreground">
                      {k}
                    </th>
                    <td className="py-3 font-mono">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {product.fitment && (
              <div>
                <h3 className="mb-2 text-sm font-semibold">Verified fitment</h3>
                <ul className="flex flex-wrap gap-2">
                  {product.fitment.map((f) => (
                    <li key={f} className="rounded-full border border-border px-3 py-1 text-sm">
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <InquiryDialog productName={product.name} />
          </div>
        </div>
      </section>

      {product.variants && product.variants.length > 0 && (
        <section aria-labelledby="variants" className="border-t border-border py-12 md:py-16">
          <div className="mx-auto max-w-[1440px] px-4 md:px-8">
            <h2 id="variants" className="mb-6 text-2xl font-semibold">
              Variant matrix
            </h2>
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="bg-secondary">
                  <tr>
                    {['Tier', 'Configuration', 'Material', 'Finish', 'Typical use'].map((h) => (
                      <th key={h} scope="col" className="px-4 py-3 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {product.variants.map((v) => (
                    <tr key={v.tier} className="border-t border-border">
                      <th scope="row" className="px-4 py-3 font-semibold">{v.tier}</th>
                      <td className="px-4 py-3">{v.configuration}</td>
                      <td className="px-4 py-3 font-mono">{v.material}</td>
                      <td className="px-4 py-3">{v.finish}</td>
                      <td className="px-4 py-3">{v.typicalUse}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-border py-12 md:py-16">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-4 md:grid-cols-2 md:px-8 lg:grid-cols-4">
          <List title="Design highlights" items={product.highlights} />
          <List title="Process steps" items={category?.process ?? []} />
          <List title="Applications" items={product.applications} />
          <List title="Custom options" items={product.options} />
        </div>
      </section>
    </>
  )
}
