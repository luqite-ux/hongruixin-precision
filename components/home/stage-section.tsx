'use client'

import dynamic from 'next/dynamic'
import { SectionHeading } from '@/components/site/page-hero'

const ThreeStage = dynamic(
  () => import('@/components/three/three-stage').then((m) => m.ThreeStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] items-center justify-center rounded-xl border border-border text-sm text-muted-foreground lg:h-[540px]">
        Loading inspector
      </div>
    ),
  },
)

export function StageSection() {
  return (
    <section id="inspector" aria-labelledby="stage-title" className="border-b border-border py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <SectionHeading
          id="stage-title"
          eyebrow="Precision stage"
          title="Inspect the tooling and the part, in 3D"
          intro="Orbit four representative components and tooling concepts. Switch between solid and wireframe, and preview resin colours."
        />
        <ThreeStage />
      </div>
    </section>
  )
}
