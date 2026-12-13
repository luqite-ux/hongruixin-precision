'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { siteTypographyStyle } from '@/lib/site-content/typography'
import { cn } from '@/lib/utils'

const FONT_MAP = {
  'site-sans': 'var(--font-jakarta), "Plus Jakarta Sans", system-ui, sans-serif',
  'site-mono': 'var(--font-jetbrains), "JetBrains Mono", ui-monospace, monospace',
}

export interface HeroSlideOverride {
  eyebrow?: string
  title?: string
  text?: string
  ctaLabel?: string
  ctaHref?: string
  image?: string
  mobileImage?: string
  alt?: string
}

export function HeroCarousel({
  banners,
  primaryOverride,
  heroStyles,
}: {
  banners: string[]
  primaryOverride?: HeroSlideOverride
  heroStyles?: Record<string, Record<string, unknown>>
}) {
  const slides = [
    {
      id: 'molding-floor',
      image: primaryOverride?.image || banners[0],
      mobileImage: primaryOverride?.mobileImage || primaryOverride?.image || banners[0],
      alt:
        primaryOverride?.alt ||
        'Row of precision injection molding machines on a bright Suzhou factory floor',
      position: 'left center',
      side: 'right' as const,
      tone: 'light' as const,
      eyebrow: primaryOverride?.eyebrow || '50T–1000T press fleet',
      title:
        primaryOverride?.title || 'Precision injection molding at production scale',
      text:
        primaryOverride?.text ||
        'Up to 20,000,000 pcs per month from one Suzhou facility, with mold engineering in-house.',
      cta: {
        label: primaryOverride?.ctaLabel || 'Explore Capabilities',
        href: primaryOverride?.ctaHref || '/capabilities',
      },
    },
    {
      id: 'automation',
      image: banners[1] || banners[0],
      mobileImage: banners[1] || banners[0],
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
      image: banners[2] || banners[0],
      mobileImage: banners[2] || banners[0],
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
  }, [playing, reduced, index, slides.length])

  const go = (i: number) => setIndex((i + slides.length) % slides.length)

  const headlineTypo = siteTypographyStyle(heroStyles, 'headline', FONT_MAP)
  const copyTypo = siteTypographyStyle(heroStyles, 'supporting_copy', FONT_MAP)

  return (
    <section
      data-blueprint-section="hero-adaptive-banner"
      aria-roledescription="carousel"
      aria-label="Featured capabilities"
      className="relative border-b border-border bg-background"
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
                active
                  ? 'relative opacity-100'
                  : 'pointer-events-none absolute inset-0 opacity-0',
              )}
            >
              <div className="flex flex-col md:relative md:h-[560px]">
                <div className="h-[230px] w-full md:absolute md:inset-0 md:h-full">
                  <picture>
                    <source media="(max-width: 767px)" srcSet={s.mobileImage} />
                    <img
                      src={s.image}
                      alt={s.alt}
                      width={1920}
                      height={700}
                      className="size-full object-cover"
                      style={{ objectPosition: s.position }}
                      fetchPriority={i === 0 ? 'high' : 'auto'}
                      loading="eager"
                    />
                  </picture>
                </div>
                <div
                  className={cn(
                    'bg-secondary px-4 py-8 md:absolute md:inset-0 md:flex md:items-center md:bg-transparent md:px-0 md:py-0',
                  )}
                >
                  <div className="mx-auto w-full max-w-[1440px] md:px-8">
                    <div
                      className={cn(
                        'md:w-[42%] lg:w-[36%]',
                        s.side === 'right' ? 'md:ml-auto' : 'md:mr-auto',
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
                        style={i === 0 ? headlineTypo : undefined}
                        className={cn(
                          'hq-typography text-balance text-3xl font-semibold leading-tight tracking-tight text-foreground md:text-4xl lg:text-5xl',
                          light && 'md:text-white',
                        )}
                      >
                        {s.title}
                      </Heading>
                      <p
                        style={i === 0 ? copyTypo : undefined}
                        className={cn(
                          'hq-typography mt-4 max-w-md text-pretty text-base leading-relaxed text-muted-foreground',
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
          <Controls
            count={slides.length}
            index={index}
            go={go}
            playing={playing}
            setPlaying={setPlaying}
          />
        </div>
      </div>
      <div className="flex justify-center border-t border-border bg-background py-2 md:hidden">
        <Controls
          count={slides.length}
          index={index}
          go={go}
          playing={playing}
          setPlaying={setPlaying}
        />
      </div>
    </section>
  )
}

function Controls({
  count,
  index,
  go,
  playing,
  setPlaying,
}: {
  count: number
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
        {Array.from({ length: count }).map((_, i) => (
          <button
            key={i}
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
