'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import {
  defaultNavLinks,
  type NavItem,
  type StorefrontCategory,
} from '@/lib/engineering-reference'
import { siteTypographyStyle } from '@/lib/site-content/typography'
import { cn } from '@/lib/utils'

const FONT_MAP = {
  'site-sans': 'var(--font-jakarta), "Plus Jakarta Sans", system-ui, sans-serif',
  'site-mono': 'var(--font-jetbrains), "JetBrains Mono", ui-monospace, monospace',
}

export function SiteHeader({
  logoUrl,
  brandLockup,
  categories,
  navLinks = defaultNavLinks,
  navItemStyles,
}: {
  logoUrl: string
  brandLockup: string
  categories: StorefrontCategory[]
  navLinks?: NavItem[]
  navItemStyles?: Record<string, Record<string, unknown>>
}) {
  const pathname = usePathname()
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const megaButtonRef = useRef<HTMLButtonElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setMegaOpen(false)
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!megaOpen && !mobileOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (megaOpen) {
        setMegaOpen(false)
        megaButtonRef.current?.focus()
      }
      if (mobileOpen) {
        setMobileOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {
        setMegaOpen(false)
        setMobileOpen(false)
      }
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [megaOpen, mobileOpen])

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  const linkTypography = siteTypographyStyle(navItemStyles, 'label', FONT_MAP)
  const styleFor = (link: NavItem) =>
    (link.id ? siteTypographyStyle(navItemStyles, `links.${link.id}.label`, FONT_MAP) : undefined) ??
    linkTypography

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-border bg-background"
    >
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-4 px-4 md:px-8">
        <Link
          href="/"
          className="flex min-h-11 shrink-0 items-center"
          aria-label={`${brandLockup} - Home`}
        >
          <img
            src={logoUrl}
            alt={brandLockup}
            className="h-10 w-auto max-w-[min(260px,62vw)] object-contain xl:h-11 xl:max-w-none"
            width={300}
            height={44}
          />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 xl:flex">
          {navLinks.map((link) =>
            link.mega || link.href === '/products' ? (
              <div key={link.href} className="flex items-center">
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  style={styleFor(link)}
                  className={cn(
                    'hq-typography flex min-h-11 items-center rounded-md pl-2.5 pr-1 text-sm font-medium transition-colors hover:text-primary',
                    isActive(link.href) ? 'text-primary' : 'text-foreground',
                  )}
                >
                  {link.label}
                </Link>
                <button
                  ref={megaButtonRef}
                  type="button"
                  aria-expanded={megaOpen}
                  aria-controls="mega-products"
                  aria-label="Toggle product categories menu"
                  onClick={() => setMegaOpen((v) => !v)}
                  className="flex min-h-11 items-center justify-center rounded-md px-1.5 text-muted-foreground transition-colors hover:text-primary"
                >
                  <ChevronDown
                    className={cn(
                      'size-3.5 transition-transform duration-300',
                      megaOpen && 'rotate-180',
                    )}
                  />
                </button>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? 'page' : undefined}
                style={linkTypography}
                className={cn(
                  'hq-typography flex min-h-11 items-center rounded-md px-2.5 text-sm font-medium transition-colors hover:text-primary',
                  isActive(link.href) ? 'text-primary' : 'text-foreground',
                )}
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden min-h-11 items-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-brand-deep sm:inline-flex"
          >
            Contact Us
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((v) => !v)}
            className="flex size-11 items-center justify-center rounded-md border border-border xl:hidden"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {megaOpen && (
        <div
          id="mega-products"
          className="absolute inset-x-0 top-full hidden border-b border-border bg-background shadow-[0_24px_48px_-24px_rgba(10,22,40,0.18)] xl:block"
        >
          <div className="mx-auto grid max-w-[1440px] grid-cols-4 gap-6 px-8 py-8">
            {categories.map((cat) => (
              <div key={cat.slug}>
                <Link
                  href={`/products?category=${cat.slug}`}
                  className="mb-3 block text-sm font-semibold hover:text-primary"
                >
                  {cat.name}
                </Link>
                <ul className="flex flex-col gap-1 text-sm text-muted-foreground">
                  {cat.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="col-span-4 flex items-center justify-between border-t border-border pt-5">
              <p className="text-sm text-muted-foreground">
                14 representative precision parts across four industry verticals.
              </p>
              <Link
                href="/products"
                className="inline-flex min-h-11 items-center rounded-md border border-border px-4 text-sm font-semibold hover:border-primary hover:text-primary"
              >
                View all products
              </Link>
            </div>
          </div>
        </div>
      )}

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-[72px] z-50 h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain border-t border-border bg-background xl:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col px-4 py-4">
            {navLinks.map((link) => (
              <div key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  style={styleFor(link)}
                  className={cn(
                    'hq-typography flex min-h-12 items-center border-b border-border text-base font-medium',
                    isActive(link.href) && 'text-primary',
                  )}
                >
                  {link.label}
                </Link>
                {(link.mega || link.href === '/products') && (
                  <ul className="border-b border-border py-2 pl-4">
                    {categories.map((cat) => (
                      <li key={cat.slug}>
                        <Link
                          href={`/products?category=${cat.slug}`}
                          className="flex min-h-11 items-center text-sm text-muted-foreground hover:text-primary"
                        >
                          {cat.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            <Link
              href="/contact"
              className="mt-5 flex min-h-12 items-center justify-center rounded-md bg-primary text-base font-semibold text-primary-foreground"
            >
              Contact Us
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
