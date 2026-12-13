import Link from 'next/link'
import {
  partnerCases,
  partnerEcosystem,
  type StorefrontProduct,
} from '@/lib/engineering-reference'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/page-hero'

export function PartnerCases({ products }: { products: StorefrontProduct[] }) {
  const imageBySlug = new Map(products.map((p) => [p.slug, p.image]))

  return (
    <section
      data-blueprint-section="partner-ecosystem-cases"
      aria-labelledby="cases-title"
      className="border-b border-border py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <SectionHeading
          id="cases-title"
          eyebrow="Customer programs"
          title="Verified fitments across leading platforms"
        />
        <ul className="mb-10 flex flex-wrap gap-2" aria-label="Platforms and customers">
          {partnerEcosystem.map((e) => (
            <li
              key={e.name}
              className="rounded-full border border-border px-4 py-2 text-sm font-semibold"
              title={e.fitment}
            >
              {e.name}
            </li>
          ))}
        </ul>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {partnerCases.map((c, i) => (
            <li key={c.slug}>
              <Reveal delay={i * 70} className="h-full">
                <Link
                  href={`/cases#${c.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-background transition-colors hover:border-primary"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-background">
                    <img
                      src={imageBySlug.get(c.productSlug) || products[0]?.image}
                      alt={c.title}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-700 [transition-timing-function:var(--ease-precise)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-2 border-t border-border p-5">
                    <p className="font-mono text-xs text-primary">{c.partners.join(' · ')}</p>
                    <h3 className="text-base font-semibold leading-snug">{c.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{c.scope}</p>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
