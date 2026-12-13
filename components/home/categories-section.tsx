import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { StorefrontCategory } from '@/lib/engineering-reference'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/page-hero'

export function CategoriesSection({ categories }: { categories: StorefrontCategory[] }) {
  return (
    <section
      data-blueprint-section="categories-four-verticals"
      aria-labelledby="cat-title"
      className="border-b border-border py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <SectionHeading
          id="cat-title"
          eyebrow="Four verticals"
          title="Molded parts for the industries that demand precision"
        />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => (
            <li key={c.slug}>
              <Reveal delay={i * 70} className="h-full">
                <Link
                  href={`/products?category=${c.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-background transition-colors hover:border-primary"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-background">
                    <img
                      src={c.image}
                      alt={c.name}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-700 [transition-timing-function:var(--ease-precise)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-3 border-t border-border p-5">
                    <h3 className="text-lg font-semibold leading-snug">{c.name}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{c.description}</p>
                    <ul className="mt-1 flex flex-wrap gap-1.5">
                      {c.materials.map((m) => (
                        <li
                          key={m}
                          className="rounded-full border border-border px-2.5 py-0.5 font-mono text-xs text-muted-foreground"
                        >
                          {m}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-auto inline-flex min-h-11 items-center gap-1 pt-2 text-sm font-semibold text-primary">
                      View parts
                      <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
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
