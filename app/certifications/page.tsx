import type { Metadata } from 'next'
import { PageHero, SectionHeading } from '@/components/site/page-hero'
import { CertificateGallery } from '@/components/site/certificate-gallery'

export const metadata: Metadata = {
  title: 'Certifications',
  description: 'IATF 16949:2016, Jiangsu Gazelle Enterprise, High-Tech Enterprise and business license documents.',
}

const scope = [
  'Pre-shipment inspection under IATF 16949:2016',
  'First-article dimensional reports at T0 sampling',
  'In-line checks during volume molding',
  'Dedicated post-delivery quality support team',
]

export default function CertificationsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Certifications' }]}
        eyebrow="Quality and compliance"
        title="Certificates and quality control scope"
        intro="Select any certificate to open the zoom inspector."
      />
      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8">
          <CertificateGallery />
        </div>
      </section>
      <section className="border-t border-border py-14 md:py-20">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8">
          <SectionHeading eyebrow="Quality control scope" title="How parts are verified" />
          <ul className="grid gap-3 sm:grid-cols-2">
            {scope.map((s) => (
              <li key={s} className="rounded-md border border-border px-4 py-4 text-sm font-medium">{s}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
