'use client'

import { useState } from 'react'
import { Maximize2 } from 'lucide-react'
import { Lightbox, type LightboxItem } from '@/components/site/lightbox'
import { cn } from '@/lib/utils'

export function ProductShowroom({
  name,
  images,
}: {
  name: string
  images: string[]
}) {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState<number | null>(null)

  const items: LightboxItem[] = images.map((src, i) => ({
    src,
    alt: `${name}, view ${i + 1}`,
    title: name,
    caption: `Showroom view ${i + 1} of ${images.length}`,
  }))

  return (
    <div className="flex flex-col gap-3">
      <button
        type="button"
        onClick={() => setOpen(active)}
        aria-label={`Open ${name} in the showroom viewer`}
        className="group relative block aspect-[4/3] w-full overflow-hidden rounded-lg border border-border bg-background"
      >
        <img
          src={images[active]}
          alt={items[active].alt}
          className="h-full w-full object-contain"
        />
        <span className="absolute right-3 top-3 flex size-10 items-center justify-center rounded-full border border-border bg-background">
          <Maximize2 className="size-4" aria-hidden="true" />
        </span>
      </button>
      {images.length > 1 && (
        <ul className="flex gap-2">
          {images.map((src, i) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show view ${i + 1}`}
                aria-pressed={active === i}
                className={cn(
                  'size-16 overflow-hidden rounded-md border bg-background',
                  active === i ? 'border-primary' : 'border-border',
                )}
              >
                <img src={src} alt="" className="size-full object-contain" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <Lightbox items={items} index={open} onIndexChange={setOpen} />
    </div>
  )
}
