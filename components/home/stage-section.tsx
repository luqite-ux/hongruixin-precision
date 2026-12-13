'use client'

import dynamic from 'next/dynamic'
import { SectionHeading } from '@/components/site/page-hero'
import { siteTypographyStyle } from '@/lib/site-content/typography'

const FONT_MAP = {
  'site-sans': 'var(--font-jakarta), "Plus Jakarta Sans", system-ui, sans-serif',
  'site-mono': 'var(--font-jetbrains), "JetBrains Mono", ui-monospace, monospace',
}

const ThreeStage = dynamic(
  () => import('@/components/three/three-stage').then((m) => m.ThreeStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] items-center justify-center rounded-xl border border-border text-sm text-muted-foreground lg:h-[560px]">
        Loading 3D inspector
      </div>
    ),
  },
)

export function StageSection({
  heading,
  subtitle,
  stageStyles,
}: {
  heading?: string
  subtitle?: string
  stageStyles?: Record<string, Record<string, unknown>>
}) {
  const headingStyle = siteTypographyStyle(stageStyles, 'heading', FONT_MAP)
  const subtitleStyle = siteTypographyStyle(stageStyles, 'subtitle', FONT_MAP)

  return (
    <section
      id="inspector"
      data-blueprint-section="three-d-precision-stage"
      aria-labelledby="stage-title"
      className="border-b border-border py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-primary">
            Precision stage
          </p>
          <h2
            id="stage-title"
            style={headingStyle}
            className="hq-typography text-balance text-2xl font-semibold tracking-tight text-foreground md:text-4xl"
          >
            {heading || 'Inspect the tooling and the part, in 3D'}
          </h2>
          <p
            style={subtitleStyle}
            className="hq-typography mt-3 text-pretty text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            {subtitle ||
              'Orbit four representative components and tooling concepts. Switch between solid and wireframe, and preview resin colours.'}
          </p>
        </div>
        <ThreeStage />
      </div>
    </section>
  )
}
