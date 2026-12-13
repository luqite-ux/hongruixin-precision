'use client'

import { useState } from 'react'
import { FileCheck2, Maximize2 } from 'lucide-react'
import { certificates } from '@/lib/data'
import { Lightbox, type LightboxItem } from './lightbox'
import { Reveal } from './reveal'

export function CertificateGallery() {
  const [index, setIndex] = useState<number | null>(null)

  const items: LightboxItem[] = certificates
    .filter((c) => c.image)
    .map((c) => ({
      src: c.image as string,
      alt: `${c.title} certificate`,
      title: c.title,
      caption: `${c.issuer}. ${c.detail}`,
    }))

  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((cert, i) => {
          const lightboxIndex = items.findIndex((it) => it.title === cert.title)
          return (
            <li key={cert.id}>
              <Reveal delay={(i % 3) * 80} className="h-full">
                <article className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card">
                  {cert.image ? (
                    <button
                      type="button"
                      onClick={() => setIndex(lightboxIndex)}
                      aria-label={`Zoom ${cert.title}`}
                      className="group relative block aspect-[4/3] w-full overflow-hidden border-b border-border bg-background"
                    >
                      <img
                        src={cert.image}
                        alt={`${cert.title} certificate`}
                        loading="lazy"
                        className="h-full w-full object-contain p-3 transition-transform duration-500 [transition-timing-function:var(--ease-precise)] group-hover:scale-[1.03]"
                      />
                      <span className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full border border-border bg-background text-foreground">
                        <Maximize2 className="size-4" aria-hidden="true" />
                      </span>
                    </button>
                  ) : (
                    <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 border-b border-dashed border-border bg-background text-muted-foreground">
                      <FileCheck2 className="size-8" aria-hidden="true" />
                      <span className="text-xs">Image being prepared</span>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col gap-1 p-5">
                    <h3 className="text-base font-semibold leading-snug">{cert.title}</h3>
                    <p className="font-mono text-xs text-primary">{cert.issuer}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {cert.detail}
                    </p>
                  </div>
                </article>
              </Reveal>
            </li>
          )
        })}
      </ul>
      <Lightbox items={items} index={index} onIndexChange={setIndex} />
    </>
  )
}
