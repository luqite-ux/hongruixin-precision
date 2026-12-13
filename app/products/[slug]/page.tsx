import type { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'
import { Check } from 'lucide-react'
import { PageHero } from '@/components/site/page-hero'
import { ProductShowroom } from '@/components/product/product-showroom'
import { InquiryDialog } from '@/components/product/inquiry-dialog'
import { breadcrumbJsonLd, fitMetaDescription, normalizeSeoTitle, productJsonLd, siteOriginForTenant } from '@/lib/seo-schema'
import {
  getCategories,
  getProductBySlug,
  getProducts,
  getStorefrontTenant,
} from '@/lib/storefront-data'
import { adapterConfig } from '@/lib/site-content/site-content'
import { loadEntryRedirect } from '@/lib/site-content/transport'

export const revalidate = 60

export async function generateStaticParams() {
  const products = await getProducts('en')
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const [p, tenant] = await Promise.all([
    getProductBySlug(slug, 'en'),
    getStorefrontTenant('en'),
  ])
  if (!p) return {}
  const origin = siteOriginForTenant(tenant)
  const canonical = `${origin}/products/${p.slug}`
  const titleText = normalizeSeoTitle(p.seoTitle || p.name) ?? p.name
  const description = fitMetaDescription(p.seoDescription || p.description) ?? p.description
  return {
    title: { absolute: titleText },
    description,
    alternates: { canonical },
    openGraph: {
      title: titleText,
      description,
      url: canonical,
      type: 'website',
      images: p.image ? [p.image] : [],
    },
  }
}

export default async function ProductPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ lang?: string }>
}) {
  const { slug } = await params
  const { lang } = await searchParams
  const locale = lang?.trim() || 'en'
  const product = await getProductBySlug(slug, locale)
  if (!product) {
    try {
      const targetSlug = await loadEntryRedirect(adapterConfig(), 'product', slug)
      if (targetSlug) permanentRedirect(`/products/${encodeURIComponent(targetSlug)}`)
    } catch {
      // Ignore redirect fallback when unconfigured
    }
    notFound()
  }

  const [tenant, categories, products] = await Promise.all([
    getStorefrontTenant(locale),
    getCategories(locale),
    getProducts(locale),
  ])
  const category = categories.find((c) => c.slug === product.category)

  const schemas = [
    breadcrumbJsonLd(tenant, [
      { name: 'Products', path: '/products' },
      ...(category ? [{ name: category.short, path: `/products?category=${category.slug}` }] : []),
      { name: product.name, path: `/products/${product.slug}` },
    ]),
    productJsonLd(tenant, product, category),
  ]

  const List = ({ title, items }: { title: string; items: string[] }) => (
    <div>
      <h3 className="mb-3 text-lg font-semibold">{title}</h3>
      <ul className="flex flex-col gap-2">
        {items.map((h) => (
          <li key={h} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
            <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
            <span>{h}</span>
          </li>
        ))}
      </ul>
    </div>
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
      <PageHero
        crumbs={[
          { label: 'Products', href: '/products' },
          { label: category?.short ?? 'Category', href: `/products?category=${product.category}` },
          { label: product.name },
        ]}
        eyebrow={product.model}
        title={product.name}
        intro={product.description}
      />
      <section className="py-12 md:py-16">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-4 md:px-8 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <ProductShowroom name={product.name} images={product.gallery} />
          </div>
          <div className="flex flex-col gap-6">
            {product.overview && (
              <p className="text-sm leading-relaxed text-muted-foreground">{product.overview}</p>
            )}
            <table className="w-full border-collapse text-sm">
              <caption className="sr-only">Specifications</caption>
              <tbody>
                {product.specs.map(([k, v]) => (
                  <tr key={k} className="border-b border-border">
                    <th
                      scope="row"
                      className="w-2/5 py-3 pr-4 text-left font-medium text-muted-foreground"
                    >
                      {k}
                    </th>
                    <td className="py-3 font-mono">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {product.fitment.length > 0 && (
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
            <InquiryDialog
              productName={product.name}
              categories={categories}
              products={products}
              contactEmail={tenant.contactEmail}
            />
          </div>
        </div>
      </section>

      {product.variants.length > 0 && (
        <section aria-labelledby="variants" className="border-t border-border py-12 md:py-16">
          <div className="mx-auto max-w-[1440px] px-4 md:px-8">
            <h2 id="variants" className="mb-6 text-2xl font-semibold">
              Specification variants
            </h2>
            <div className="divide-y divide-border rounded-lg border border-border bg-background md:hidden">
              {product.variants.map((v) => (
                <dl key={v.tier} className="grid gap-2 p-4 text-sm">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Configuration tier</dt>
                    <dd className="font-semibold">{v.tier}</dd>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Material</dt>
                    <dd className="font-mono text-xs">{v.material}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Process</dt>
                    <dd className="mt-0.5 text-foreground">{v.process}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Recommended use</dt>
                    <dd className="mt-0.5 text-muted-foreground">{v.application}</dd>
                  </div>
                </dl>
              ))}
            </div>
            <div className="hidden overflow-x-auto rounded-lg border border-border md:block">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead className="bg-secondary">
                  <tr>
                    {['Configuration tier', 'Material', 'Process', 'Recommended use'].map((h) => (
                      <th key={h} scope="col" className="px-4 py-3 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {product.variants.map((v) => (
                    <tr key={v.tier} className="border-t border-border">
                      <th scope="row" className="px-4 py-3 font-semibold">
                        {v.tier}
                      </th>
                      <td className="px-4 py-3 font-mono">{v.material}</td>
                      <td className="px-4 py-3">{v.process}</td>
                      <td className="px-4 py-3 text-muted-foreground">{v.application}</td>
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
          <List title="Structural design" items={product.features} />
          <List title="Process route" items={category?.process ?? []} />
          <List title="Applications" items={product.applications} />
          <List title="Production advantages" items={product.advantages} />
        </div>
      </section>
    </>
  )
}
