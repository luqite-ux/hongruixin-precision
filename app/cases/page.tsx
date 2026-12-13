import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHero, SectionHeading } from '@/components/site/page-hero'
import { partnerCases, partnerEcosystem } from '@/lib/engineering-reference'
import { getProducts } from '@/lib/storefront-data'
import { getSiteContent, siteContentMetadata } from '@/lib/site-content/site-content'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const cms = await siteContentMetadata('/cases', 'en')
  return {
    title: cms.title ?? 'Cases',
    description:
      cms.description ??
      'Customer programs and verified platform fitments including INVT, Canny Elevator, Dreame, ECOVACS, Roborock, Narwal and Mijia.',
    ...(cms.robots ? { robots: cms.robots } : {}),
  }
}

export default async function CasesPage() {
  const [products, snapshot] = await Promise.all([
    getProducts('en'),
    getSiteContent('en'),
  ])

  const imageBySlug = new Map(products.map((p) => [p.slug, p.image]))

  const content = (
    <>
      <PageHero
        crumbs={[{ label: 'Cases' }]}
        eyebrow="Customer programs"
        title="Programs and verified fitments"
        intro="Representative collaborations and the OEM device platforms our molded components fit."
      />
      <section className="py-14 md:py-20">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-4 md:px-8">
          {partnerCases.map((c, i) => (
            <article
              key={c.slug}
              id={c.slug}
              className="grid scroll-mt-24 gap-6 rounded-lg border border-border p-4 md:grid-cols-2 md:p-6"
            >
              <div
                className={`aspect-[4/3] overflow-hidden rounded-md bg-background ${
                  i % 2 ? 'md:order-2' : ''
                }`}
              >
                <img
                  src={imageBySlug.get(c.productSlug) || products[0]?.image}
                  alt={c.title}
                  loading={i === 0 ? undefined : 'lazy'}
                  fetchPriority={i === 0 ? 'high' : undefined}
                  className="size-full object-cover"
                />
              </div>
              <div className="flex flex-col gap-3">
                <p className="font-mono text-xs text-primary">{c.partners.join(' · ')}</p>
                <h2 className="text-2xl font-semibold">{c.title}</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{c.scope}</p>
                <ul className="list-inside list-disc text-sm text-muted-foreground">
                  {c.engineering.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
                <Link
                  href={`/products/${c.productSlug}`}
                  className="mt-auto inline-flex min-h-11 items-center text-sm font-semibold text-primary"
                >
                  View the part specification
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="border-t border-border py-14 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8">
          <SectionHeading eyebrow="Ecosystem matrix" title="Platforms and verified fitments" />
          <div className="divide-y divide-border rounded-lg border border-border bg-background md:hidden">
            {partnerEcosystem.map((e) => (
              <div key={e.name + e.fitment} className="p-4 text-sm">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-semibold">{e.name}</span>
                  <span className="text-xs text-primary">{e.category}</span>
                </div>
                <p className="mt-1 text-muted-foreground">{e.fitment}</p>
              </div>
            ))}
          </div>
          <div className="hidden overflow-x-auto rounded-lg border border-border md:block">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-secondary">
                <tr>
                  <th scope="col" className="px-4 py-3">
                    Customer or platform
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Fitment
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Category
                  </th>
                </tr>
              </thead>
              <tbody>
                {partnerEcosystem.map((e) => (
                  <tr key={e.name + e.fitment} className="border-t border-border">
                    <th scope="row" className="px-4 py-3 font-semibold">
                      {e.name}
                    </th>
                    <td className="px-4 py-3">{e.fitment}</td>
                    <td className="px-4 py-3 text-muted-foreground">{e.category}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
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
