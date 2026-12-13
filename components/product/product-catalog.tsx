'use client'

import { useMemo, useState } from 'react'
import {
  resinGroups,
  type CategorySlug,
  type ResinGroup,
  type StorefrontCategory,
  type StorefrontProduct,
} from '@/lib/engineering-reference'
import { cn } from '@/lib/utils'
import { ProductCard } from './product-card'

export function ProductCatalog({
  categories,
  products,
  initialCategory,
}: {
  categories: StorefrontCategory[]
  products: StorefrontProduct[]
  initialCategory?: string
}) {
  const valid = categories.some((c) => c.slug === initialCategory)
  const [category, setCategory] = useState<CategorySlug | 'all'>(
    valid ? (initialCategory as CategorySlug) : 'all',
  )
  const [resin, setResin] = useState<ResinGroup | 'all'>('all')

  const catMap = useMemo(
    () => new Map(categories.map((c) => [c.slug, c])),
    [categories],
  )

  const visible = useMemo(
    () =>
      products.filter(
        (p) =>
          (category === 'all' || p.category === category) &&
          (resin === 'all' || p.resin === resin),
      ),
    [products, category, resin],
  )

  const chip = (active: boolean) =>
    cn(
      'inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-medium transition-colors',
      active
        ? 'border-primary bg-primary text-primary-foreground'
        : 'border-border text-foreground hover:border-primary hover:text-primary',
    )

  return (
    <div>
      <div className="mb-8 grid gap-5 border-b border-border pb-8">
        <fieldset>
          <legend className="mb-2 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
            Industry category
          </legend>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={category === 'all'}
              onClick={() => setCategory('all')}
              className={chip(category === 'all')}
            >
              All categories ({products.length})
            </button>
            {categories.map((c) => (
              <button
                key={c.slug}
                type="button"
                aria-pressed={category === c.slug}
                onClick={() => setCategory(c.slug)}
                className={chip(category === c.slug)}
              >
                {c.name}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
            Resin / polymer
          </legend>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={resin === 'all'}
              onClick={() => setResin('all')}
              className={chip(resin === 'all')}
            >
              All resins
            </button>
            {resinGroups.map((r) => (
              <button
                key={r}
                type="button"
                aria-pressed={resin === r}
                onClick={() => setResin(r)}
                className={cn(chip(resin === r), 'font-mono')}
              >
                {r}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <p className="mb-5 text-sm text-muted-foreground" role="status" aria-live="polite">
        Showing <span className="font-mono text-foreground">{visible.length}</span> of{' '}
        <span className="font-mono text-foreground">{products.length}</span> parts
      </p>

      {visible.length === 0 ? (
        <div className="rounded-lg border border-border p-8 text-center">
          <p className="text-base font-medium">No parts match that filter pair.</p>
          <button
            type="button"
            onClick={() => {
              setCategory('all')
              setResin('all')
            }}
            className="mt-4 inline-flex min-h-11 items-center rounded-md border border-border px-4 text-sm font-medium hover:border-primary hover:text-primary"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            <li key={p.slug}>
              <ProductCard product={p} category={catMap.get(p.category)} priority={i === 0} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
