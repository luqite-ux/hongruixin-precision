'use client'

import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog'
import { cn } from '@/lib/utils'

export interface LightboxItem {
  src: string
  alt: string
  title: string
  caption?: string
}

export function Lightbox({
  items,
  index,
  onIndexChange,
}: {
  items: LightboxItem[]
  index: number | null
  onIndexChange: (i: number | null) => void
}) {
  const [zoomed, setZoomed] = useState(false)
  const open = index !== null
  const item = index !== null ? items[index] : null

  useEffect(() => {
    setZoomed(false)
  }, [index])

  const step = (dir: 1 | -1) => {
    if (index === null) return
    onIndexChange((index + dir + items.length) % items.length)
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onIndexChange(null)}>
      <DialogContent
        className="flex max-h-[92vh] w-[95vw] flex-col gap-0 overflow-hidden p-0 sm:max-w-5xl"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
      >
        {item && (
          <>
            <div className="border-b border-border px-5 py-4 pr-14">
              <DialogTitle className="text-base font-semibold">{item.title}</DialogTitle>
              <DialogDescription className="mt-1 text-sm">
                {item.caption ?? 'Select the image to toggle zoom.'}
              </DialogDescription>
            </div>
            <div className="min-h-0 flex-1 overflow-auto overscroll-contain bg-background">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                className={cn(
                  'block',
                  zoomed ? 'w-[200%] cursor-zoom-out' : 'w-full cursor-zoom-in',
                )}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="h-auto w-full object-contain"
                />
              </button>
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-border px-3 py-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="inline-flex min-h-11 items-center gap-2 rounded-md px-3 text-sm font-medium hover:text-primary"
              >
                {zoomed ? <ZoomOut className="size-4" /> : <ZoomIn className="size-4" />}
                {zoomed ? 'Zoom out' : 'Zoom in'}
              </button>
              {items.length > 1 && (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous image"
                    className="flex size-11 items-center justify-center rounded-md border border-border hover:border-primary"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <span className="min-w-14 text-center font-mono text-xs text-muted-foreground">
                    {(index ?? 0) + 1} / {items.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next image"
                    className="flex size-11 items-center justify-center rounded-md border border-border hover:border-primary"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
