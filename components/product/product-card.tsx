import Link from 'next/link'
import { Car, Cpu, Fan, HeartPulse, ArrowUpRight } from 'lucide-react'
import { categoryBySlug, type CategorySlug, type Product } from '@/lib/data'

const icons: Record<CategorySlug, typeof Car> = {
  automotive: Car,
  'smart-home': Fan,
  'oa-industrial': Cpu,
  'medical-fluid': HeartPulse,
}

export function ProductMedia({ product }: { product: Product }) {
  if (product.image) {
    return (
      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        className="h-full w-full object-contain transition-transform duration-700 [transition-timing-function:var(--ease-precise)] group-hover:scale-[1.04]"
      />
    )
  }
  const Icon = icons[product.category]
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground">
      <Icon className="size-12 stroke-[1.2] text-primary" aria-hidden="true" />
      <span className="text-xs">Drawing and samples on request</span>
    </div>
  )
}

export function ProductCard({ product }: { product: Product }) {
  const category = categoryBySlug(product.category)
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-background transition-colors hover:border-primary"
    >
      <div className="aspect-[4/3] w-full bg-background">
        <ProductMedia product={product} />
      </div>
      <div className="flex flex-1 flex-col gap-2 border-t border-border p-5">
        <p className="text-xs font-medium text-primary">{category?.short}</p>
        <h3 className="text-base font-semibold leading-snug">{product.name}</h3>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
          <span className="rounded-full border border-border px-2.5 py-1 font-mono text-xs text-muted-foreground">
            {product.materialLabel}
          </span>
          {product.variants && (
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
