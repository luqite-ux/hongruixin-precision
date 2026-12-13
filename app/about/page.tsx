import type { Metadata } from 'next'
import { PageHero, SectionHeading } from '@/components/site/page-hero'
import { FacilityGallery } from '@/components/site/facility-gallery'
import { engineeringFacts } from '@/lib/engineering-reference'
import { getFacilityMedia, getStorefrontTenant } from '@/lib/storefront-data'
import { getSiteContent, siteContentMetadata } from '@/lib/site-content/site-content'
import { siteTypographyStyle } from '@/lib/site-content/typography'

const FONT_MAP = {
  'site-sans': 'var(--font-jakarta), "Plus Jakarta Sans", system-ui, sans-serif',
  'site-mono': 'var(--font-jetbrains), "JetBrains Mono", ui-monospace, monospace',
}

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const cms = await siteContentMetadata('/about', 'en')
  return {
    title: cms.title ?? 'About',
    description:
      cms.description ??
      'Suzhou Hong Ruixin Precision Technology Co., Ltd., established April 18, 2016 in Suzhou New District, Jiangsu. Integrated mold tooling and injection molding.',
    ...(cms.robots ? { robots: cms.robots } : {}),
  }
}

export default async function AboutPage() {
  const [tenant, media, snapshot] = await Promise.all([
    getStorefrontTenant('en'),
    getFacilityMedia('en'),
    getSiteContent('en'),
  ])

  const introMod = snapshot?.pages
    .find((p) => p.path === '/about')
    ?.modules.find((m) => m.type === 'section_intro')
  const bodyTypo = siteTypographyStyle(introMod?.styles, 'body_summary', FONT_MAP)

  const lobbyImg = media.office[0]?.url || media.banners[0]
  const lineImg = media.productionLine[0]?.url || media.equipment[0]?.url || media.banners[0]
  const bayImg = media.moldBay[0]?.url || media.equipment[1]?.url || media.banners[0]

  const profile = [
    ['Legal entity', tenant.legalName],
    ['Established', tenant.established],
    ['Registered capital', tenant.capital],
    ['USCC', tenant.uscc],
    ['Import and export', 'Direct authority licensed'],
    ['Facility', tenant.contactAddress],
  ]

  const campusGroups = [
    {
      key: 'exterior',
      label: 'Suzhou Facility Exterior & Dispatch Gate',
      description:
        'Factory building frontage, loading bays, gate signage and logistics access in Hushuguan Development Zone, Suzhou New District.',
      items: media.exterior,
    },
    {
      key: 'office',
      label: 'Reception Brand Wall & Engineering Offices',
      description:
        'Corporate reception wall, conference meeting space and engineering showroom floor inside the Suzhou plant.',
      items: media.office,
    },
  ]

  const content = (
    <>
      <PageHero
        crumbs={[{ label: 'About' }]}
        eyebrow="Since 2016"
        title={
          typeof introMod?.values?.heading === 'string'
            ? introMod.values.heading
            : 'A Suzhou molding and mold engineering partner'
        }
        intro={
          typeof introMod?.values?.subtitle === 'string'
            ? introMod.values.subtitle
            : `We combine in-house mold design, a ${engineeringFacts.pressRange} press fleet and secondary finishing under one roof in Suzhou New District.`
        }
      />

      <section className="border-b border-border py-14 md:py-20">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 md:px-8 lg:grid-cols-2">
          <img
            src={lobbyImg}
            alt="Suzhou Hong Ruixin Precision Technology reception brand wall"
            fetchPriority="high"
            className="aspect-[4/3] w-full rounded-lg border border-border object-cover"
          />
          <div>
            <SectionHeading eyebrow="Corporate profile" title="Registered corporate facts" />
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

      <section className="border-b border-border py-14 md:py-20">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 md:px-8 lg:grid-cols-2">
          <img
            src={lineImg}
            alt="Automated injection molding floor at the Suzhou facility"
            loading="lazy"
            className="aspect-[4/3] w-full rounded-lg border border-border object-cover"
          />
          <div>
            <SectionHeading eyebrow="Campus" title="Production, tooling and warehouse together" />
            <img
              src={bayImg}
              alt="Hardened steel mold storage bay inside the Suzhou plant"
              loading="lazy"
              className="mb-4 aspect-[4/3] w-full rounded-lg border border-border object-cover"
            />
            <p
              style={bodyTypo}
              className="hq-typography text-base leading-relaxed text-muted-foreground"
            >
              {typeof introMod?.values?.body_summary === 'string' && introMod.values.body_summary
                ? introMod.values.body_summary
                : `Monthly production capacity reaches ${engineeringFacts.capacity}. Standard orders deliver in ${engineeringFacts.batchLead}, with in-house export packaging and licensed customs documentation.`}
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8">
          <SectionHeading
            eyebrow="Campus gallery"
            title="Plant exterior, reception and engineering spaces"
            intro="Inspect our physical Suzhou campus buildings, reception lobby and conference facilities."
          />
          <FacilityGallery groups={campusGroups} initialVisible={8} />
        </div>
      </section>
    </>
  )

  return snapshot ? (
    <div data-hq-content-version={snapshot.version}>{content}</div>
  ) : (
    content
  )
}
