import Link from 'next/link'
import { CertificateGallery } from '@/components/site/certificate-gallery'
import { SectionHeading } from '@/components/site/page-hero'

export function CertificatesSection() {
  return (
    <section aria-labelledby="certs-title" className="border-b border-border py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <SectionHeading
          id="certs-title"
          eyebrow="Certified"
          title="Standalone certificates you can inspect"
          intro="Select any certificate to zoom in."
        />
        <CertificateGallery />
        <Link
          href="/certifications"
          className="mt-8 inline-flex min-h-12 items-center rounded-md border border-border px-6 text-sm font-semibold hover:border-primary hover:text-primary"
        >
          Quality control scope
        </Link>
      </div>
    </section>
  )
}
