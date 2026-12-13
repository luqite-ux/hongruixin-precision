import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { StorefrontCategory, StorefrontProduct } from '@/lib/engineering-reference'

export function ProductCard({
  product,
  category,
  priority = false,
}: {
  product: StorefrontProduct
  category?: StorefrontCategory
  priority?: boolean
}) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-background transition-colors hover:border-primary"
    >
      <div className="aspect-[4/3] w-full overflow-hidden bg-background">
        <img
          src={product.image}
          alt={product.name}
          loading={priority ? undefined : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          className="h-full w-full object-cover transition-transform duration-700 [transition-timing-function:var(--ease-precise)] group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 border-t border-border p-5">
        <p className="text-xs font-medium text-primary">{category?.short ?? product.category}</p>
        <h3 className="text-base font-semibold leading-snug">{product.name}</h3>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
          <span className="rounded-full border border-border px-2.5 py-1 font-mono text-xs text-muted-foreground">
            {product.resin}
          </span>
          {product.variants.length > 0 && (
            <span className="rounded-full bg-primary/10 px-2.5 py-1 font-mono text-xs text-brand-deep">
              {product.variants.length} variants
            </span>
          )}
          <ArrowUpRight
            className="ml-auto size-4 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
            aria-hidden="true"
          />
        </div>
      </div>
    </Link>
  )
}
