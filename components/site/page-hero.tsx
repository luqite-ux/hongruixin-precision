import Link from 'next/link'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'

const TOP_LEVEL_PATHS: Record<string, string> = {
  Products: '/products',
  Capabilities: '/capabilities',
  Industries: '/industries',
  Cases: '/cases',
  Certifications: '/certifications',
  About: '/about',
  News: '/news',
  Contact: '/contact',
}

export interface Crumb {
  label: string
  href?: string
}

export function PageHero({
  crumbs,
  eyebrow,
  title,
  intro,
}: {
  crumbs: Crumb[]
  eyebrow?: string
  title: string
  intro?: string
}) {
  const origin =
    process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, '') ||
    'https://hongruixin-precision.vercel.app'
  const leafPath = crumbs[0]?.href ?? TOP_LEVEL_PATHS[crumbs[0]?.label ?? '']
  const schema =
    crumbs.length === 1
      ? {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            {
              '@type': 'ListItem',
              position: 2,
              name: crumbs[0].label,
              ...(leafPath ? { item: `${origin}${leafPath}` } : {}),
            },
          ],
        }
      : null

  return (
    <section className="border-b border-border">
      {schema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ) : null}
      <div className="mx-auto max-w-[1440px] px-4 py-10 md:px-8 md:py-14">
        <Breadcrumb className="mb-6">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/">Home</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            {crumbs.map((c, i) => (
              <span key={c.label} className="contents">
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  {c.href && i < crumbs.length - 1 ? (
                    <BreadcrumbLink asChild>
                      <Link href={c.href}>{c.label}</Link>
                    </BreadcrumbLink>
                  ) : (
                    <BreadcrumbPage>{c.label}</BreadcrumbPage>
                  )}
                </BreadcrumbItem>
              </span>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
        {eyebrow && (
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-primary">
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-4xl text-balance text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
          {title}
        </h1>
        {intro && (
          <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            {intro}
          </p>
        )}
      </div>
    </section>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  id,
}: {
  eyebrow?: string
  title: string
  intro?: string
  id?: string
}) {
  return (
    <div className="mb-10 max-w-3xl">
      {eyebrow && (
        <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-primary">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className="text-balance text-2xl font-semibold leading-tight tracking-tight md:text-4xl"
      >
        {title}
      </h2>
      {intro && (
        <p className="mt-3 text-pretty text-base leading-relaxed text-muted-foreground">
          {intro}
        </p>
      )}
    </div>
  )
}
