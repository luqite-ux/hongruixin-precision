import type { Metadata } from 'next'
import { PageHero, SectionHeading } from '@/components/site/page-hero'
import { CertificateGallery } from '@/components/site/certificate-gallery'
import { FacilityGallery } from '@/components/site/facility-gallery'
import { getFacilityMedia } from '@/lib/storefront-data'
import { getSiteContent, siteContentMetadata } from '@/lib/site-content/site-content'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const cms = await siteContentMetadata('/certifications', 'en')
  return {
    title: cms.title ?? 'Certifications',
    description:
      cms.description ??
      'IATF 16949:2016, 2025 Jiangsu Gazelle Enterprise, High-Tech Enterprise, Private Technology Enterprise, Business License and honor plaques.',
    ...(cms.robots ? { robots: cms.robots } : {}),
  }
}

const scope = [
  'Pre-shipment quality inspection aligned with IATF 16949:2016',
  'First-article CMM/2D dimensional verification reports at T0 sampling',
  'Continuous in-line statistical checks during volume production runs',
  'Dedicated post-delivery engineering & quality support team',
]

export default async function CertificationsPage() {
  const [media, snapshot] = await Promise.all([
    getFacilityMedia('en'),
    getSiteContent('en'),
  ])

  const showroomWallGroups = [
    {
      key: 'cert-wall',
      label: 'Physical Showroom Patent & Qualification Wall',
      description:
        'Framed certificates, utility-model patents and enterprise awards displayed inside our Suzhou facility reception gallery.',
      items: media.certificateWall,
    },
  ]

  const content = (
    <>
      <PageHero
        crumbs={[{ label: 'Certifications' }]}
        eyebrow="Quality and compliance"
        title="Standalone certificates and quality control scope"
        intro="All 6 enterprise qualifications presented individually. Select any certificate to open the zoom inspector."
      />
      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8">
          <CertificateGallery certificates={media.certificates} prioritizeFirst />
        </div>
      </section>

      {media.certificateWall.length > 0 && (
        <section className="border-t border-border py-14 md:py-20">
          <div className="mx-auto max-w-[1440px] px-4 md:px-8">
            <SectionHeading
              eyebrow="On-site gallery"
              title="Showroom qualification and patent wall"
              intro="Original showroom photographs of framed honors, patent plaques and compliance recognitions."
            />
            <FacilityGallery groups={showroomWallGroups} initialVisible={7} />
          </div>
        </section>
      )}

      <section className="border-t border-border py-14 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8">
          <SectionHeading eyebrow="Quality control scope" title="How parts are verified" />
          <ul className="grid gap-3 sm:grid-cols-2">
            {scope.map((s) => (
              <li key={s} className="rounded-md border border-border px-4 py-4 text-sm font-medium">
                {s}
              </li>
            ))}
          </ul>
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
