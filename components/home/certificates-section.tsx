import Link from 'next/link'
import {
  CertificateGallery,
  type StandaloneCertificateItem,
} from '@/components/site/certificate-gallery'
import { SectionHeading } from '@/components/site/page-hero'

export function CertificatesSection({
  certificates,
}: {
  certificates: StandaloneCertificateItem[]
}) {
  return (
    <section
      data-blueprint-section="standalone-certificates-grid"
      aria-labelledby="certs-title"
      className="border-b border-border py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <SectionHeading
          id="certs-title"
          eyebrow="Certified"
          title="Standalone certificates you can inspect"
          intro="All 6 enterprise qualifications, patents and licenses displayed individually. Select any certificate to zoom in."
        />
        <CertificateGallery certificates={certificates} />
        <Link
          href="/certifications"
          className="mt-8 inline-flex min-h-12 items-center rounded-md border border-border px-6 text-sm font-semibold hover:border-primary hover:text-primary"
        >
          View full quality scope &amp; qualification wall
        </Link>
      </div>
    </section>
  )
}
