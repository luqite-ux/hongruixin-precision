'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { assets } from '@/lib/site'
import { cn } from '@/lib/utils'

const slides = [
  {
    id: 'molding-floor',
    image: assets.banner1,
    alt: 'Row of precision injection molding machines on a bright factory floor',
    position: 'left center',
    side: 'right' as const,
    tone: 'light' as const,
    eyebrow: '50T–1000T press fleet',
    title: 'Precision injection molding at production scale',
    text: 'Up to 20,000,000 pcs per month from one Suzhou facility, with mold engineering in-house.',
    cta: { label: 'Explore Capabilities', href: '/capabilities' },
  },
  {
    id: 'automation',
    image: assets.banner2,
    alt: 'Automated molding cell with robotic arms and a palletised parts line',
    position: 'right center',
    side: 'left' as const,
    tone: 'light' as const,
    eyebrow: 'Automated, inspected, packed',
    title: 'One-stop from mold design to export packing',
    text: 'Tooling, molding, ultrasonic welding, laser marking and assembly under IATF 16949.',
    cta: { label: 'View Our Process', href: '/capabilities' },
  },
  {
    id: 'component-array',
    image: assets.banner3,
    alt: 'Array of precision plastic housings and a robot vacuum on a bright studio grid',
    position: 'left center',
    side: 'right' as const,
    tone: 'dark' as const,
    eyebrow: 'Automotive · Smart home · Industrial · Medical',
    title: 'Engineered parts for four demanding industries',
    text: 'Housings, dust boxes, gears and fluid connectors molded to your drawing. MOQ 2,000 pcs.',
    cta: { label: 'Browse Products', href: '/products' },
  },
]

export function HeroCarousel() {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  useEffect(() => {
    if (!playing || reduced) return
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 7000)
    return () => clearInterval(t)
  }, [playing, reduced])

  const go = (i: number) => setIndex((i + slides.length) % slides.length)

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured capabilities"
      className="relative border-b border-border"
    >
      <div className="relative">
        {slides.map((s, i) => {
          const active = i === index
          const light = s.tone === 'light'
          const Heading = i === 0 ? 'h1' : 'h2'
          return (
            <div
              key={s.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
              aria-hidden={!active}
              className={cn(
                'transition-opacity duration-700 [transition-timing-function:var(--ease-precise)]',
                active ? 'relative opacity-100' : 'pointer-events-none absolute inset-0 opacity-0',
              )}
            >
              <div className="flex flex-col md:relative md:h-[560px]">
                <div className="h-[230px] w-full md:absolute md:inset-0 md:h-full">
                  <img
                    src={s.image}
                    alt={s.alt}
                    className="size-full object-cover"
                    style={{ objectPosition: s.position }}
                    fetchPriority={i === 0 ? 'high' : 'auto'}
                    loading={i === 0 ? 'eager' : 'lazy'}
                  />
                </div>
                <div
                  className={cn(
                    'bg-secondary px-4 py-8 md:absolute md:inset-0 md:flex md:items-center md:bg-transparent md:px-0 md:py-0',
                  )}
                >
                  <div className="mx-auto w-full max-w-[1440px] md:px-8">
                    <div
                      className={cn(
                        'md:w-[46%] lg:w-[40%]',
                        s.side === 'right' ? 'md:ml-auto md:pr-4' : 'md:mr-auto',
                      )}
                    >
                      <p
                        className={cn(
                          'mb-3 font-mono text-xs font-medium uppercase tracking-[0.16em] text-primary',
                          light && 'md:text-white',
                        )}
                      >
                        {s.eyebrow}
                      </p>
                      <Heading
                        className={cn(
                          'text-balance text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-4xl lg:text-5xl',
                          light && 'md:text-white',
                        )}
                      >
                        {s.title}
                      </Heading>
                      <p
                        className={cn(
                          'mt-4 max-w-md text-pretty text-base leading-relaxed text-muted-foreground',
                          light ? 'md:text-white' : 'md:text-foreground',
                        )}
                      >
                        {s.text}
                      </p>
                      <div className="mt-6 flex flex-wrap gap-3">
                        <Link
                          href={s.cta.href}
                          tabIndex={active ? 0 : -1}
                          className="inline-flex min-h-12 items-center rounded-md bg-primary px-6 text-base font-semibold text-primary-foreground transition-colors hover:bg-brand-deep"
                        >
                          {s.cta.label}
                        </Link>
                        <Link
                          href="/contact"
                          tabIndex={active ? 0 : -1}
                          className={cn(
                            'inline-flex min-h-12 items-center rounded-md border px-6 text-base font-semibold transition-colors',
                            light
                              ? 'border-border bg-background text-foreground hover:border-primary md:border-white md:bg-transparent md:text-white md:hover:bg-white/15'
                              : 'border-foreground/30 bg-background text-foreground hover:border-primary',
                          )}
                        >
                          Request a Quote
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 hidden md:block">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-8 pb-5">
          <Controls index={index} go={go} playing={playing} setPlaying={setPlaying} />
        </div>
      </div>
      <div className="flex justify-center border-t border-border bg-background py-2 md:hidden">
        <Controls index={index} go={go} playing={playing} setPlaying={setPlaying} />
      </div>
    </section>
  )
}

function Controls({
  index,
  go,
  playing,
  setPlaying,
}: {
  index: number
  go: (i: number) => void
  playing: boolean
  setPlaying: (v: boolean) => void
}) {
  const btn =
    'flex size-11 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:border-primary hover:text-primary'
  return (
    <div className="flex items-center gap-2">
      <button type="button" className={btn} onClick={() => go(index - 1)} aria-label="Previous slide">
        <ChevronLeft className="size-5" />
      </button>
      <button
        type="button"
        className={btn}
        onClick={() => setPlaying(!playing)}
        aria-label={playing ? 'Pause automatic slides' : 'Play automatic slides'}
      >
        {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
      </button>
      <button type="button" className={btn} onClick={() => go(index + 1)} aria-label="Next slide">
        <ChevronRight className="size-5" />
      </button>
      <div className="ml-2 flex items-center gap-1" role="group" aria-label="Choose slide">
        {slides.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => go(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            className="flex size-11 items-center justify-center"
          >
            <span
              className={cn(
                'h-1.5 rounded-full transition-all duration-500',
                i === index ? 'w-8 bg-primary' : 'w-3 bg-input',
              )}
            />
          </button>
        ))}
      </div>
    </div>
  )
}
