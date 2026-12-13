'use client'

import Link from 'next/link'
import { useState } from 'react'
import { products, resinGroups, type ResinGroup } from '@/lib/data'
import { ProductCard } from '@/components/product/product-card'
import { SectionHeading } from '@/components/site/page-hero'
import { cn } from '@/lib/utils'

const featuredSlugs = [
  'smart-peps-key-fob-shell',
  'right-seat-outer-side-trim-panel',
  'steam-mite-brush-head',
  'robot-vacuum-hepa-dust-box',
  'elevator-relay-voice-annunciator-housing',
  'pa66-brass-insert-valve-connector',
]

export function FeaturedProducts() {
  const [resin, setResin] = useState<ResinGroup | 'all'>('all')
  const pool = products.filter((p) => featuredSlugs.includes(p.slug) || p.image)
  const list = pool.filter((p) => resin === 'all' || p.resin === resin).slice(0, 6)
  const available = resinGroups.filter((r) => pool.some((p) => p.resin === r))

  const chip = (on: boolean) =>
    cn(
      'inline-flex min-h-11 items-center rounded-full border px-4 font-mono text-sm transition-colors',
      on ? 'border-primary bg-primary text-primary-foreground' : 'border-border hover:border-primary hover:text-primary',
    )

  return (
    <section aria-labelledby="featured-title" className="border-b border-border py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <SectionHeading
          id="featured-title"
          eyebrow="Representative parts"
          title="Parts molded across all four categories"
        />
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter by resin">
          <button type="button" aria-pressed={resin === 'all'} onClick={() => setResin('all')} className={chip(resin === 'all')}>
            All resins
          </button>
          {available.map((r) => (
            <button key={r} type="button" aria-pressed={resin === r} onClick={() => setResin(r)} className={chip(resin === r)}>
              {r}
            </button>
          ))}
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
        <Link
          href="/products"
          className="mt-8 inline-flex min-h-12 items-center rounded-md border border-border px-6 text-sm font-semibold hover:border-primary hover:text-primary"
        >
          View the full catalog
        </Link>
      </div>
    </section>
  )
}
