import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'
import {
  defaultNavLinks,
  stripTrailingDot,
  type NavItem,
  type StorefrontCategory,
  type StorefrontTenant,
} from '@/lib/engineering-reference'

export function SiteFooter({
  tenant,
  categories,
  navLinks = defaultNavLinks,
}: {
  tenant: StorefrontTenant
  categories: StorefrontCategory[]
  navLinks?: NavItem[]
}) {
  const cleanLegalName = stripTrailingDot(tenant.legalName)
  return (
    <footer className="relative z-10 border-t border-border bg-background">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-14 md:grid-cols-2 md:px-8 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div className="flex flex-col gap-4">
          <Link href="/" className="inline-flex min-h-11 items-center" aria-label="Home">
            <img
              src={tenant.logoUrl}
              alt={tenant.brandLockup}
              width={280}
              height={36}
              className="h-9 w-auto max-w-full object-contain"
            />
          </Link>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            {tenant.siteDescription}
          </p>
          <p className="font-mono text-xs text-muted-foreground">USCC {tenant.uscc}</p>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-semibold">Company</h2>
          <ul className="flex flex-col">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="flex min-h-11 items-center text-sm text-muted-foreground hover:text-primary"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact"
                className="flex min-h-11 items-center text-sm text-muted-foreground hover:text-primary"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-semibold">Product categories</h2>
          <ul className="flex flex-col">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/products?category=${c.slug}`}
                  className="flex min-h-11 items-center text-sm text-muted-foreground hover:text-primary"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-semibold">Contact</h2>
          <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              <span className="leading-relaxed">{tenant.contactAddress}</span>
            </li>
            <li>
              <a
                href={`tel:${tenant.contactPhone.replace(/[^+\d]/g, '')}`}
                className="flex min-h-11 items-center gap-3 font-mono hover:text-primary"
              >
                <Phone className="size-4 shrink-0 text-primary" aria-hidden="true" />
                {tenant.contactPhone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${tenant.contactEmail}`}
                className="flex min-h-11 items-center gap-3 hover:text-primary"
              >
                <Mail className="size-4 shrink-0 text-primary" aria-hidden="true" />
                {tenant.contactEmail}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-4 py-5 text-xs text-muted-foreground md:flex-row md:justify-between md:px-8">
          <p>
            &copy; {new Date().getFullYear()} {cleanLegalName}. All rights reserved.
          </p>
          <p>Direct import and export authority licensed.</p>
        </div>
      </div>
    </footer>
  )
}
