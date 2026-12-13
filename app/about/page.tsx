import type { Metadata } from 'next'
import { PageHero, SectionHeading } from '@/components/site/page-hero'
import { assets, company, facts } from '@/lib/site'

export const metadata: Metadata = {
  title: 'About',
  description: 'Suzhou Hong Ruixin Precision Technology Co., Ltd., established 2016 in Suzhou New District, Jiangsu.',
}

const profile = [
  ['Legal entity', company.legalName],
  ['Established', company.established],
  ['Registered capital', company.capital],
  ['USCC', company.uscc],
  ['Import and export', 'Direct authority licensed'],
  ['Facility', company.address],
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'About' }]}
        eyebrow="Since 2016"
        title="A Suzhou molding and mold engineering partner"
        intro={`We combine mold design, a ${facts.pressRange} press fleet and secondary processing in one facility in Suzhou New District.`}
      />
      <section className="border-b border-border py-14 md:py-20">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 md:px-8 lg:grid-cols-2">
          <img src={assets.lobby} alt="Company reception wall with the HRX logo" loading="lazy" className="w-full rounded-lg border border-border object-cover" />
          <div>
            <SectionHeading eyebrow="Corporate profile" title="Registered facts" />
            <dl className="divide-y divide-border border-y border-border">
              {profile.map(([k, v]) => (
                <div key={k} className="flex flex-col gap-1 py-3 sm:flex-row sm:gap-6">
                  <dt className="w-44 shrink-0 text-sm text-muted-foreground">{k}</dt>
                  <dd className="font-mono text-sm">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <section className="py-14 md:py-20">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 md:px-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-col items-center justify-center gap-6 rounded-lg border border-border bg-background p-8">
            <img src={assets.logoHorizontal} alt="Hong Ruixin Precision Technology Co., LTD" className="h-12 w-auto max-w-full object-contain" />
            <img src={assets.moldingLine} alt="Automated injection molding floor at the Suzhou campus" loading="lazy" className="aspect-[4/3] w-full rounded-md border border-border object-cover" />
          </div>
          <div>
            <SectionHeading eyebrow="Campus" title="Production, tooling and warehouse together" />
            <img src={assets.moldBay} alt="Mold bay inside the Suzhou campus" loading="lazy" className="mb-4 aspect-[4/3] w-full rounded-lg border border-border object-cover" />
            <p className="text-sm leading-relaxed text-muted-foreground">
              Output capacity reaches {facts.capacity}. Standard batches ship in {facts.batchLead}, with export packing and documentation prepared in-house.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
