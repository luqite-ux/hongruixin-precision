import 'server-only'
import { unstable_cache } from 'next/cache'
import { getAdminSupabase } from '@/lib/supabase/server'
import {
  certificateDescriptors,
  resolveLocalizedList,
  resolveLocalizedText,
  type CategorySlug,
  type FacilityMediaItem,
  type FacilityMediaMap,
  type ResinGroup,
  type StorefrontArticle,
  type StorefrontCategory,
  type StorefrontProduct,
  type StorefrontTenant,
  type VariantRow,
} from '@/lib/engineering-reference'

function tenantId(): string {
  const id = process.env.NEXT_PUBLIC_TENANT_ID?.trim()
  if (!id) throw new Error('Missing NEXT_PUBLIC_TENANT_ID')
  return id
}

const SHORT_CATEGORY_LABELS: Record<CategorySlug, string> = {
  automotive: 'Automotive',
  'smart-home': 'Smart Home',
  'oa-industrial': 'OA & Industrial',
  'medical-fluid': 'Medical & Fluid',
}

const PROCESS_BY_CATEGORY: Record<CategorySlug, string[]> = {
  automotive: [
    'DFM & mold-flow analysis',
    'Hardened VDI textured tooling',
    '400T–1000T / 2-shot precision molding',
    'IATF 16949 dimensional & VOC audit',
  ],
  'smart-home': [
    'High-polish optical cavity tooling',
    'Hot-runner appearance molding',
    'Pad printing, laser marking & HEPA assembly',
    'Air-tightness & snap-fit verification',
  ],
  'oa-industrial': [
    'Multi-cavity gear & slide tooling',
    'UL94-V0 / POM precision injection',
    'Fiber-laser terminal & key marking',
    'Electrical/mechanical batch inspection',
  ],
  'medical-fluid': [
    'Clean-zone automated insert overmolding',
    'Disinfectant-resistant resin processing',
    'Pneumatic leak & pull-out sampling',
    'Cleanroom sealed polybag packing',
  ],
}

export const getStorefrontTenant = unstable_cache(
  async (locale = 'en'): Promise<StorefrontTenant> => {
    const id = tenantId()
    const sb = getAdminSupabase()
    const { data, error } = await sb
      .from('tenants')
      .select(
        'id, domain, name, logo_url, favicon_url, default_language, supported_languages, site_title_i18n, site_tagline_i18n, site_description_i18n, seo_title_i18n, seo_description_i18n, seo_keywords_i18n, contact_email, public_contact_email, contact_phone, contact_address_short, contact_address_i18n, extra_settings',
      )
      .eq('id', id)
      .single()
    if (error || !data) throw new Error(`Failed to fetch tenant ${id}: ${error?.message}`)
    const extra = (data.extra_settings ?? {}) as Record<string, unknown>
    const defLang = data.default_language || 'en'
    return {
      id: data.id,
      domain: data.domain || 'hongruixin-precision.vercel.app',
      legalName:
        String(extra.legal_name ?? '').trim() ||
        'Suzhou Hong Ruixin Precision Technology Co., Ltd.',
      brandLockup:
        String(extra.brand_lockup ?? '').trim() ||
        'Hong Ruixin Precision Technology Co., LTD',
      siteTitle: resolveLocalizedText(
        data.site_title_i18n as Record<string, unknown>,
        'Suzhou Hong Ruixin Precision Technology Co., Ltd.',
        locale,
        defLang,
      ),
      siteTagline: resolveLocalizedText(
        data.site_tagline_i18n as Record<string, unknown>,
        'Precision Injection Molding & Mold Engineering',
        locale,
        defLang,
      ),
      siteDescription: resolveLocalizedText(
        data.site_description_i18n as Record<string, unknown>,
        'One-stop mold engineering, 50T–1000T precision injection molding and secondary finishing.',
        locale,
        defLang,
      ),
      seoTitle: resolveLocalizedText(
        data.seo_title_i18n as Record<string, unknown>,
        'Suzhou Hong Ruixin Precision Technology | Precision Injection Molding & Mold Engineering',
        locale,
        defLang,
      ),
      seoDescription: resolveLocalizedText(
        data.seo_description_i18n as Record<string, unknown>,
        'IATF 16949 precision injection molding and in-house mold engineering in Suzhou New District, China.',
        locale,
        defLang,
      ),
      seoKeywords: resolveLocalizedText(
        data.seo_keywords_i18n as Record<string, unknown>,
        'precision injection molding, OEM mold tooling, IATF 16949',
        locale,
        defLang,
      ),
      logoUrl:
        data.logo_url ||
        'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/hongruixin-precision/media/brand/logo-horizontal.png',
      faviconUrl:
        data.favicon_url ||
        'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/hongruixin-precision/media/brand/icon-192.png',
      contactEmail: data.public_contact_email || data.contact_email || 'chenli@hrxinj.com',
      contactPhone: data.contact_phone || '+86 158-0613-7196',
      contactAddress: resolveLocalizedText(
        data.contact_address_i18n as Record<string, unknown>,
        'Building 3, No. 18 Xijinzhi Road, Hushuguan Development Zone, Suzhou New District, Jiangsu, China',
        locale,
        defLang,
      ),
      contactAddressShort:
        data.contact_address_short || 'Suzhou New District, Jiangsu, China',
      uscc: String(extra.uscc ?? '91320505MA1MJ4AQX5'),
      established: String(extra.established_date ?? 'April 18, 2016'),
      capital: String(extra.registered_capital ?? 'RMB 6,000,000'),
      defaultLanguage: defLang,
      supportedLanguages: Array.isArray(data.supported_languages)
        ? data.supported_languages
        : ['en'],
    }
  },
  ['hrx-tenant-v1'],
  { revalidate: 60 },
)

export const getCategories = unstable_cache(
  async (locale = 'en'): Promise<StorefrontCategory[]> => {
    const id = tenantId()
    const sb = getAdminSupabase()
    const { data, error } = await sb
      .from('product_categories')
      .select(
        'id, slug, name, name_en, name_i18n, description, description_en, description_i18n, icon, sort_order, is_active, extra_data',
      )
      .eq('tenant_id', id)
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
    if (error) throw new Error(`Failed to fetch categories: ${error.message}`)
    return (data ?? []).map((row) => {
      const slug = row.slug as CategorySlug
      const extra = (row.extra_data ?? {}) as Record<string, unknown>
      return {
        id: row.id,
        slug,
        name: resolveLocalizedText(
          row.name_i18n as Record<string, unknown>,
          row.name_en || row.name,
          locale,
        ),
        short: SHORT_CATEGORY_LABELS[slug] ?? row.slug,
        description: resolveLocalizedText(
          row.description_i18n as Record<string, unknown>,
          row.description_en || row.description,
          locale,
        ),
        image: row.icon || '',
        materials: Array.isArray(extra.resins) ? extra.resins.map(String) : [],
        items: Array.isArray(extra.items) ? extra.items.map(String) : [],
        process: PROCESS_BY_CATEGORY[slug] ?? [],
        sortOrder: row.sort_order ?? 0,
      }
    })
  },
  ['hrx-categories-v1'],
  { revalidate: 60 },
)

function mapProductRow(row: Record<string, unknown>, locale: string): StorefrontProduct {
  const extra = (row.extra_data ?? {}) as Record<string, unknown>
  const specsObj = (row.specs ?? {}) as Record<string, unknown>
  const specsRows = Array.isArray(extra.specs_rows)
    ? (extra.specs_rows as [string, string][])
    : Object.entries(specsObj).map(([k, v]) => [k, String(v ?? '')] as [string, string])
  const rawGallery = Array.isArray(extra.gallery) ? extra.gallery.map(String) : []
  const primaryImage = String(row.image_url ?? '')
  const gallery = [
    ...(primaryImage ? [primaryImage] : []),
    ...rawGallery.filter((u) => u && u !== primaryImage),
  ]

  const seoTitleI18n = extra.seo_title_i18n as Record<string, unknown> | undefined
  const seoDescI18n = extra.seo_description_i18n as Record<string, unknown> | undefined

  return {
    id: String(row.id),
    slug: String(row.slug),
    productKey: String(extra.product_key ?? row.slug),
    name: resolveLocalizedText(
      row.name_i18n as Record<string, unknown>,
      String(row.name_en || row.name || ''),
      locale,
    ),
    model: String(row.model ?? 'Custom Injection Molded'),
    category: (row.category_slug || row.category || 'automotive') as CategorySlug,
    resin: (extra.resin_group || 'PC+ABS') as ResinGroup,
    image: primaryImage,
    gallery,
    fitment: Array.isArray(extra.fitment) ? extra.fitment.map(String) : [],
    description: resolveLocalizedText(
      row.description_i18n as Record<string, unknown>,
      String(row.description_en || row.description || ''),
      locale,
    ),
    overview: resolveLocalizedText(
      row.overview_i18n as Record<string, unknown>,
      String(row.overview_en || row.overview || ''),
      locale,
    ),
    specs: specsRows,
    features: resolveLocalizedList(row.features_i18n as Record<string, unknown>, row.features, locale),
    applications: resolveLocalizedList(
      row.applications_i18n as Record<string, unknown>,
      row.applications,
      locale,
    ),
    advantages: resolveLocalizedList(
      row.advantages_i18n as Record<string, unknown>,
      row.advantages,
      locale,
    ),
    variants: Array.isArray(extra.variants) ? (extra.variants as VariantRow[]) : [],
    seoTitle: seoTitleI18n
      ? resolveLocalizedText(seoTitleI18n, undefined, locale)
      : undefined,
    seoDescription: seoDescI18n
      ? resolveLocalizedText(seoDescI18n, undefined, locale)
      : undefined,
    sortOrder: Number(row.sort_order ?? 0),
  }
}

export const getProducts = unstable_cache(
  async (locale = 'en'): Promise<StorefrontProduct[]> => {
    const id = tenantId()
    const sb = getAdminSupabase()
    const { data, error } = await sb
      .from('products')
      .select(
        'id, slug, name, name_en, name_i18n, description, description_en, description_i18n, overview, overview_en, overview_i18n, model, category, category_slug, image_url, features, features_i18n, applications, applications_i18n, advantages, advantages_i18n, specs, sort_order, extra_data',
      )
      .eq('tenant_id', id)
      .eq('is_active', true)
      .order('sort_order', { ascending: true })
    if (error) throw new Error(`Failed to fetch products: ${error.message}`)
    return (data ?? []).map((row) => mapProductRow(row as Record<string, unknown>, locale))
  },
  ['hrx-products-v1'],
  { revalidate: 60 },
)

export const getProductBySlug = unstable_cache(
  async (slug: string, locale = 'en'): Promise<StorefrontProduct | null> => {
    const id = tenantId()
    const sb = getAdminSupabase()
    const { data, error } = await sb
      .from('products')
      .select(
        'id, slug, name, name_en, name_i18n, description, description_en, description_i18n, overview, overview_en, overview_i18n, model, category, category_slug, image_url, features, features_i18n, applications, applications_i18n, advantages, advantages_i18n, specs, sort_order, extra_data',
      )
      .eq('tenant_id', id)
      .eq('slug', slug)
      .eq('is_active', true)
      .maybeSingle()
    if (error) throw new Error(`Failed to fetch product ${slug}: ${error.message}`)
    return data ? mapProductRow(data as Record<string, unknown>, locale) : null
  },
  ['hrx-product-detail-v1'],
  { revalidate: 60 },
)

export const getArticles = unstable_cache(
  async (locale = 'en'): Promise<StorefrontArticle[]> => {
    const id = tenantId()
    const sb = getAdminSupabase()
    const { data, error } = await sb
      .from('articles')
      .select(
        'id, slug, title, title_en, title_i18n, excerpt, excerpt_en, excerpt_i18n, content, content_en, content_i18n, featured_image, published_at, sort_order, seo_title, seo_description, is_published, archived_at',
      )
      .eq('tenant_id', id)
      .eq('is_published', true)
      .is('archived_at', null)
      .order('sort_order', { ascending: true })
      .order('published_at', { ascending: false, nullsFirst: false })
      .order('id', { ascending: true })
    if (error) throw new Error(`Failed to fetch articles: ${error.message}`)
    return (data ?? []).map((row) => ({
      id: row.id,
      slug: row.slug,
      title: resolveLocalizedText(row.title_i18n as Record<string, unknown>, row.title_en || row.title, locale),
      excerpt: resolveLocalizedText(row.excerpt_i18n as Record<string, unknown>, row.excerpt_en || row.excerpt, locale),
      content: resolveLocalizedText(row.content_i18n as Record<string, unknown>, row.content_en || row.content, locale),
      featuredImage: row.featured_image ?? null,
      publishedAt: row.published_at ?? null,
      sortOrder: row.sort_order ?? 0,
      seoTitle: row.seo_title ?? undefined,
      seoDescription: row.seo_description ?? undefined,
    }))
  },
  ['hrx-articles-v1'],
  { revalidate: 60 },
)

export const getArticleBySlug = unstable_cache(
  async (slug: string, locale = 'en'): Promise<StorefrontArticle | null> => {
    const id = tenantId()
    const sb = getAdminSupabase()
    const { data, error } = await sb
      .from('articles')
      .select(
        'id, slug, title, title_en, title_i18n, excerpt, excerpt_en, excerpt_i18n, content, content_en, content_i18n, featured_image, published_at, sort_order, seo_title, seo_description',
      )
      .eq('tenant_id', id)
      .eq('slug', slug)
      .eq('is_published', true)
      .is('archived_at', null)
      .maybeSingle()
    if (error) throw new Error(`Failed to fetch article ${slug}: ${error.message}`)
    if (!data) return null
    return {
      id: data.id,
      slug: data.slug,
      title: resolveLocalizedText(data.title_i18n as Record<string, unknown>, data.title_en || data.title, locale),
      excerpt: resolveLocalizedText(data.excerpt_i18n as Record<string, unknown>, data.excerpt_en || data.excerpt, locale),
      content: resolveLocalizedText(data.content_i18n as Record<string, unknown>, data.content_en || data.content, locale),
      featuredImage: data.featured_image ?? null,
      publishedAt: data.published_at ?? null,
      sortOrder: data.sort_order ?? 0,
      seoTitle: data.seo_title ?? undefined,
      seoDescription: data.seo_description ?? undefined,
    }
  },
  ['hrx-article-detail-v1'],
  { revalidate: 60 },
)

export const getFacilityMedia = unstable_cache(
  async (locale = 'en'): Promise<FacilityMediaMap> => {
    const id = tenantId()
    const sb = getAdminSupabase()
    const { data, error } = await sb
      .from('media_assets')
      .select('id, url, object_key, alt_i18n, is_archived')
      .eq('tenant_id', id)
      .eq('is_archived', false)
      .order('object_key', { ascending: true })
    if (error) throw new Error(`Failed to fetch facility media: ${error.message}`)

    const banners: string[] = []
    const certs: {
      id: string
      title: string
      issuer: string
      detail: string
      image: string
      order: number
    }[] = []
    const map: Omit<FacilityMediaMap, 'banners' | 'certificates'> = {
      certificateWall: [],
      showroomVerticals: [],
      equipment: [],
      productionLine: [],
      moldBay: [],
      warehouse: [],
      qualityControl: [],
      office: [],
      exterior: [],
    }

    for (const row of data ?? []) {
      const rel = String(row.object_key ?? '').replace(
        /^site-assets\/hongruixin-precision\/media\//,
        '',
      )
      const caption = resolveLocalizedText(
        row.alt_i18n as Record<string, unknown>,
        'Hong Ruixin Precision manufacturing asset',
        locale,
      )
      const group = rel.split('/')[0] ?? ''
      const item: FacilityMediaItem = { id: row.id, url: row.url, caption, group }

      if (rel.startsWith('banners/')) banners.push(row.url)
      else if (certificateDescriptors[rel]) {
        const meta = certificateDescriptors[rel]
        certs.push({ ...meta, image: row.url })
      } else if (rel.startsWith('certification/')) map.certificateWall.push(item)
      else if (rel.startsWith('application/')) map.showroomVerticals.push(item)
      else if (rel.startsWith('equipment/')) map.equipment.push(item)
      else if (rel.startsWith('production_line/')) map.productionLine.push(item)
      else if (rel.startsWith('manufacturing/')) map.moldBay.push(item)
      else if (rel.startsWith('warehouse/')) map.warehouse.push(item)
      else if (rel.startsWith('quality_control/')) map.qualityControl.push(item)
      else if (rel.startsWith('office/')) map.office.push(item)
      else if (rel.startsWith('company_exterior/')) map.exterior.push(item)
    }

    banners.sort((a, b) => {
      const order = ['machining-bay', 'cavity-mold-inspection', 'automation']
      return order.findIndex((k) => a.includes(k)) - order.findIndex((k) => b.includes(k))
    })
    certs.sort((a, b) => a.order - b.order)

    return {
      banners,
      certificates: certs.map(({ order: _o, ...rest }) => rest),
      ...map,
    }
  },
  ['hrx-media-v1'],
  { revalidate: 300 },
)
