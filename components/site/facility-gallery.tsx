'use client'

import { useState } from 'react'
import { Maximize2 } from 'lucide-react'
import { Lightbox, type LightboxItem } from '@/components/site/lightbox'
import type { FacilityMediaItem } from '@/lib/engineering-reference'
import { cn } from '@/lib/utils'

export interface FacilityGroupTab {
  key: string
  label: string
  description: string
  items: FacilityMediaItem[]
}

export function FacilityGallery({
  groups,
  initialVisible = 8,
}: {
  groups: FacilityGroupTab[]
  initialVisible?: number
}) {
  const nonEmpty = groups.filter((g) => g.items.length > 0)
  const [activeKey, setActiveKey] = useState(nonEmpty[0]?.key ?? '')
  const [expanded, setExpanded] = useState(false)
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)

  const current = nonEmpty.find((g) => g.key === activeKey) ?? nonEmpty[0]
  if (!current) return null

  const shown = expanded ? current.items : current.items.slice(0, initialVisible)
  const hasMore = current.items.length > initialVisible

  const lightboxItems: LightboxItem[] = current.items.map((item, i) => ({
    src: item.url,
    alt: item.caption,
    title: current.label,
    caption: `${item.caption} (${i + 1} of ${current.items.length})`,
  }))

  return (
    <div>
      {nonEmpty.length > 1 && (
        <div
          className="mb-6 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Facility photo categories"
        >
          {nonEmpty.map((g) => {
            const on = g.key === current.key
            return (
              <button
                key={g.key}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => {
                  setActiveKey(g.key)
                  setExpanded(false)
                }}
                className={cn(
                  'inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors',
                  on
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-background text-foreground hover:border-primary hover:text-primary',
                )}
              >
                <span>{g.label}</span>
                <span
                  className={cn(
                    'font-mono text-xs',
                    on ? 'text-primary-foreground/90' : 'text-muted-foreground',
                  )}
                >
                  {g.items.length}
                </span>
              </button>
            )
          })}
        </div>
      )}

      <p className="mb-5 text-sm leading-relaxed text-muted-foreground">{current.description}</p>

      <ul
        className={cn(
          'grid gap-4 sm:grid-cols-2',
          shown.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4',
        )}
      >
        {shown.map((item, idx) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => setLightboxIdx(idx)}
              aria-label={`Inspect ${item.caption}`}
              className="group flex h-full w-full flex-col overflow-hidden rounded-lg border border-border bg-background text-left transition-colors hover:border-primary"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-background">
                <img
                  src={item.url}
                  alt={item.caption}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 [transition-timing-function:var(--ease-precise)] group-hover:scale-[1.03]"
                />
                <span className="absolute right-2.5 top-2.5 flex size-8 items-center justify-center rounded-full border border-border bg-background text-foreground">
                  <Maximize2 className="size-3.5" aria-hidden="true" />
                </span>
              </div>
              <p className="border-t border-border p-3 text-xs leading-relaxed text-muted-foreground">
                {item.caption}
              </p>
            </button>
          </li>
        ))}
      </ul>

      {hasMore && (
        <div className="mt-6">
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            className="inline-flex min-h-11 items-center rounded-md border border-border bg-background px-5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            {expanded
              ? `Show fewer (${initialVisible})`
              : `Inspect all ${current.items.length} photos in ${current.label}`}
          </button>
        </div>
      )}

      <Lightbox items={lightboxItems} index={lightboxIdx} onIndexChange={setLightboxIdx} />
    </div>
  )
}
