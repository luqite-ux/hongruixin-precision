export type CategorySlug = 'automotive' | 'smart-home' | 'oa-industrial' | 'medical-fluid'

export type ResinGroup =
  | 'PC+ABS'
  | 'PP / TPO'
  | 'ABS / MABS'
  | 'POM'
  | 'PA66+30%GF'
  | 'LSR / Silicone'

export const resinGroups: ResinGroup[] = [
  'PC+ABS',
  'PP / TPO',
  'ABS / MABS',
  'POM',
  'PA66+30%GF',
  'LSR / Silicone',
]

export interface VariantRow {
  tier: string
  material: string
  process: string
  application: string
}

export interface StorefrontProduct {
  id: string
  slug: string
  productKey: string
  name: string
  model: string
  category: CategorySlug
  resin: ResinGroup
  image: string
  gallery: string[]
  fitment: string[]
  description: string
  overview: string
  specs: [string, string][]
  features: string[]
  applications: string[]
  advantages: string[]
  variants: VariantRow[]
  seoTitle?: string
  seoDescription?: string
  sortOrder: number
}

export interface StorefrontCategory {
  id: string
  slug: CategorySlug
  name: string
  short: string
  description: string
  image: string
  materials: string[]
  items: string[]
  process: string[]
  sortOrder: number
}

export interface StorefrontArticle {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  featuredImage: string | null
  publishedAt: string | null
  sortOrder: number
  seoTitle?: string
  seoDescription?: string
}

export interface StorefrontTenant {
  id: string
  domain: string
  legalName: string
  brandLockup: string
  siteTitle: string
  siteTagline: string
  siteDescription: string
  seoTitle: string
  seoDescription: string
  seoKeywords: string
  logoUrl: string
  faviconUrl: string
  contactEmail: string
  contactPhone: string
  contactAddress: string
  contactAddressShort: string
  uscc: string
  established: string
  capital: string
  defaultLanguage: string
  supportedLanguages: string[]
}

export interface FacilityMediaItem {
  id: string
  url: string
  caption: string
  group: string
}

export interface FacilityMediaMap {
  banners: string[]
  certificates: {
    id: string
    title: string
    issuer: string
    detail: string
    image: string
  }[]
  certificateWall: FacilityMediaItem[]
  showroomVerticals: FacilityMediaItem[]
  equipment: FacilityMediaItem[]
  productionLine: FacilityMediaItem[]
  moldBay: FacilityMediaItem[]
  warehouse: FacilityMediaItem[]
  qualityControl: FacilityMediaItem[]
  office: FacilityMediaItem[]
  exterior: FacilityMediaItem[]
}

export interface NavItem {
  id?: string
  label: string
  href: string
  mega?: boolean
}

export const defaultNavLinks: NavItem[] = [
  { id: 'nav-home', label: 'Home', href: '/' },
  { id: 'nav-products', label: 'Products', href: '/products', mega: true },
  { id: 'nav-capabilities', label: 'Capabilities', href: '/capabilities' },
  { id: 'nav-industries', label: 'Industries', href: '/industries' },
  { id: 'nav-cases', label: 'Cases', href: '/cases' },
  { id: 'nav-certifications', label: 'Certifications', href: '/certifications' },
  { id: 'nav-about', label: 'About', href: '/about' },
  { id: 'nav-news', label: 'News', href: '/news' },
]

export const engineeringFacts = {
  pressRange: '50T–1000T',
  capacity: '20,000,000 pcs/month',
  moq: '2,000 pcs',
  batchLead: '7–10 days',
  toolingLead: '30–35 days',
  samples: 'Up to 5 custom samples',
} as const

export const milestones = [
  {
    title: 'Drawing and DFM review',
    text: 'Send 3D CAD and tolerances. Our engineers return manufacturability, draft angle and mold-flow feedback.',
  },
  {
    title: 'Tooling and T0 sampling',
    text: 'In-house mold engineering, CNC/EDM build and T0 trial in 30–35 days from drawing approval.',
  },
  {
    title: 'Sample approval',
    text: 'Up to 5 custom samples per signed agreement, accompanied by first-article inspection reports.',
  },
  {
    title: 'Volume delivery',
    text: 'Regular batches delivered in 7–10 days under IATF 16949 inspection with licensed export documentation.',
  },
] as const

export interface FaqCategory {
  id: string
  label: string
  items: { q: string; a: string }[]
}

export const faqCategories: FaqCategory[] = [
  {
    id: 'products-specs',
    label: 'Products & Specifications',
    items: [
      {
        q: 'What product specifications and tonnage capabilities do you support?',
        a: 'We manufacture automotive interior/key components, medical cleanroom housings, smart-home cleaning components and OA industrial housings across a 50T–1000T press fleet.',
      },
      {
        q: 'Do you support custom dimensions, resins, colours and secondary finishes?',
        a: 'Yes. We customize mold tool geometry, polymers, Pantone colour matching, ultrasonic welding, hot-melt staking, laser marking, pad printing, silk-screen printing and assembly.',
      },
      {
        q: 'Can you provide evaluation samples before mass production?',
        a: 'Yes. Up to 5 custom T0 trial samples can be supplied per project agreement.',
      },
      {
        q: 'Do you provide technical datasheets and inspection reports?',
        a: 'Yes. First-article inspection (FAI) reports, material lot data and dimension check sheets are supplied to match your OEM/ODM requirements.',
      },
      {
        q: 'Which core industries are your molded parts built for?',
        a: 'Our core production serves Automotive Precision, Smart Home & Floorcare Appliances, OA & Elevator Industrial Control, and Medical & Fluid Control systems.',
      },
      {
        q: 'Do you support OEM and ODM tooling contracts?',
        a: 'Yes. Both customer-print OEM molding and co-engineered ODM mold development are supported in-house.',
      },
      {
        q: 'How is long-term mold tooling stability and service life maintained?',
        a: 'Every tool undergoes scheduled in-house preventive servicing, cavity log tracking and spare-insert maintenance inside our tooling room to safeguard steady part consistency.',
      },
    ],
  },
  {
    id: 'moq-pricing',
    label: 'MOQ & Quotation',
    items: [
      {
        q: 'What is the minimum order quantity (MOQ)?',
        a: 'Our standard minimum order quantity is 2,000 pcs per part number.',
      },
      {
        q: 'Do you offer tiered volume pricing?',
        a: 'Yes. Quotations include tiered unit pricing scaled to batch volume and annual demand commitments.',
      },
      {
        q: 'Do unit quotes include packaging, freight and taxes?',
        a: 'Quotations itemize export cartons, dunnage, freight terms and applicable taxes based on your specified delivery location.',
      },
      {
        q: 'Can you support long-term agreement pricing or annual volume rebates?',
        a: 'Yes. Multi-quarter framework pricing is supported per confirmed written quotation terms.',
      },
      {
        q: 'Do quoted prices adjust with raw resin or foreign exchange swings?',
        a: 'Quotations clearly state validity windows and adjust only when engineering resin markets or exchange rates move significantly.',
      },
    ],
  },
  {
    id: 'samples-tooling',
    label: 'Samples & Tooling',
    items: [
      {
        q: 'Can custom T0 samples be shipped internationally?',
        a: 'Yes. International courier dispatch of evaluation samples is supported for customer engineering sign-off.',
      },
      {
        q: 'Are custom samples billed separately or covered by agreement?',
        a: 'Per signed project contract, up to 5 initial trial samples are supplied at zero additional sample charge once mold tooling is initiated.',
      },
      {
        q: 'What is the typical sample lead time for new tooling?',
        a: 'Mold machining and T0 sample delivery typically take 30–35 days after 3D/2D drawing approval.',
      },
      {
        q: 'Do you require buyer sample approval prior to mass production?',
        a: 'Yes. Mass production runs strictly after golden-sample sign-off and confirmed dimensional sign-off.',
      },
      {
        q: 'How do you ensure mass production matches approved samples?',
        a: 'Every production lot follows the signed golden sample standard, documented press setup sheets and repeatable in-line inspection gauges.',
      },
    ],
  },
  {
    id: 'production-leadtime',
    label: 'Production & Delivery',
    items: [
      {
        q: 'What is the production lead time after order placement?',
        a: 'Standard production cycles take 7–10 days covering resin allocation, auxiliary material prep, scheduling and dispatch.',
      },
      {
        q: 'How stable is batch delivery timing for volume programs?',
        a: 'Scheduled volume programs receive reserved press capacity and dedicated inventory staging, providing highly consistent lead times.',
      },
      {
        q: 'Do peak demand seasons lengthen normal lead times?',
        a: 'Multiple parallel presses across each tonnage bracket (50T–1000T) prevent single-machine scheduling bottlenecks.',
      },
      {
        q: 'Can you accommodate expedited rush orders?',
        a: 'Yes. Urgent schedules can be prioritized across standby tonnage presses by advance coordination.',
      },
      {
        q: 'Are production progress updates provided during runs?',
        a: 'Yes. Each confirmed purchase order is reviewed with locked milestone dates and regular production status updates.',
      },
    ],
  },
  {
    id: 'quality-inspection',
    label: 'Quality & Inspection',
    items: [
      {
        q: 'What quality management system governs manufacturing?',
        a: 'Operations are certified and managed under our IATF 16949:2016 automotive quality management system.',
      },
      {
        q: 'Do you permit third-party pre-shipment inspections?',
        a: 'Yes. Buyer representatives and accredited third-party inspectors may verify finished lots before shipping.',
      },
      {
        q: 'Do shipments include formal quality inspection documentation?',
        a: 'Yes. Lot inspection reports and outgoing pre-shipment verification sheets accompany deliveries.',
      },
      {
        q: 'How are quality escalations or corrective findings resolved?',
        a: 'Dedicated customer quality liaisons oversee root-cause corrective verification and containment responses.',
      },
      {
        q: 'How are pre-shipment quality standards and post-delivery technical support handled?',
        a: 'Every batch must pass pre-shipment acceptance checks, supported continuously by our dedicated post-delivery technical support engineers per project scope.',
      },
    ],
  },
]

export const featuredPriorityFaqs = [
  faqCategories[1].items[0],
  faqCategories[2].items[1],
  faqCategories[4].items[0],
  faqCategories[3].items[0],
  faqCategories[0].items[2],
  faqCategories[4].items[4],
]

export const partnerEcosystem = [
  { name: 'INVT', fitment: 'LM11-K1 elevator annunciator housing', category: 'OA & Industrial Control' },
  { name: 'Canny Elevator', fitment: 'Elevator CAN-bus enclosure compatibility', category: 'OA & Industrial Control' },
  { name: 'Dreame', fitment: 'Steam mite brush head & HEPA dust box', category: 'Smart Home & Cleaning' },
  { name: 'ECOVACS', fitment: 'Robot vacuum HEPA dust box', category: 'Smart Home & Cleaning' },
  { name: 'Roborock', fitment: 'Robot vacuum HEPA dust box', category: 'Smart Home & Cleaning' },
  { name: 'Narwal', fitment: 'Robot vacuum HEPA dust box', category: 'Smart Home & Cleaning' },
  { name: 'Mijia', fitment: 'Robot vacuum HEPA dust box', category: 'Smart Home & Cleaning' },
] as const

export const partnerCases = [
  {
    slug: 'invt-canny-can-bus-enclosures',
    title: 'INVT LM11-K1 & Canny Elevator CAN-Bus Enclosures',
    partners: ['INVT', 'Canny Elevator'],
    category: 'oa-industrial' as CategorySlug,
    productSlug: 'elevator-relay-voice-annunciator-housing',
    scope:
      'Flame-retardant relay and voice annunciator enclosure for elevator control systems, integrating acoustic vents, wall flanges and laser-etched CAN terminal markings.',
    engineering: [
      'Flame-retardant PC+ABS enclosure grade',
      'Keyhole wall-mount flange and acoustic chamber tooling',
      'Laser-marked terminal & status indicator legends',
    ],
  },
  {
    slug: 'dreame-steam-mite-nozzle-tooling',
    title: 'Dreame Steam Mite Nozzle Tooling',
    partners: ['Dreame'],
    category: 'smart-home' as CategorySlug,
    productSlug: 'steam-mite-brush-head',
    scope:
      'Multi-part steam mite brush head tooling with optically polished dust window, heat-resistant seal seat and verified Dreame latch engagement.',
    engineering: [
      'Polished optical cavity for transparent dust viewing window',
      'Snap-fit and sliding front bezel tolerances',
      'Pad-printed icons and temperature legends',
    ],
  },
  {
    slug: 'multi-platform-robot-vacuum-seal-systems',
    title: 'Multi-Platform Robot Vacuum Seal Systems',
    partners: ['ECOVACS', 'Roborock', 'Dreame', 'Narwal', 'Mijia'],
    category: 'smart-home' as CategorySlug,
    productSlug: 'robot-vacuum-hepa-dust-box',
    scope:
      'Smoky transparent MABS HEPA dust bins with flush sealing rims and platform-matched latch interfaces across five major floorcare platforms.',
    engineering: [
      'Platform-calibrated latch and filter frame seats',
      'Sealing-rim flatness and air-pressure leak check',
      'Pre-assembled HEPA filter and silicone gasket kit',
    ],
  },
  {
    slug: 'low-voc-automotive-interior-peps-enclosures',
    title: 'Low-VOC Automotive Interior & PEPS Smart Key Enclosures',
    partners: ['Automotive OEM & Tier-1 Programs'],
    category: 'automotive' as CategorySlug,
    productSlug: 'smart-peps-key-fob-shell',
    scope:
      'Smart PEPS key fob housings and large seat trim panels produced under IATF 16949 process controls using low-VOC interior automotive polymers.',
    engineering: [
      'Textured VDI cavity surfaces for consistent cabin grain',
      'Tight split-line control on multi-shot smart keys',
      'Pre-shipment IATF 16949 dimensional & VOC audit',
    ],
  },
] as const

export const certificateDescriptors: Record<
  string,
  { id: string; title: string; issuer: string; detail: string; order: number }
> = {
  'certificates/cert-iatf-16949-2016-quality-austria.webp': {
    id: 'iatf',
    title: 'IATF 16949:2016 Quality Management System',
    issuer: 'Quality Austria',
    detail: 'Automotive quality management certification governing injection molding and assembly.',
    order: 1,
  },
  'certificates/cert-jiangsu-gazelle-enterprise-2025.webp': {
    id: 'gazelle',
    title: '2025 Jiangsu Gazelle Enterprise',
    issuer: 'JSPC Jiangsu',
    detail: 'Provincial recognition awarded to high-growth innovative enterprises for 2025.',
    order: 2,
  },
  'certificates/cert-national-high-tech-enterprise.webp': {
    id: 'high-tech',
    title: 'High-Tech Enterprise Certificate',
    issuer: 'Issued December 12, 2023',
    detail: 'National High-Tech Enterprise accreditation recognized across China for three years.',
    order: 3,
  },
  'certificates/cert-unified-business-license.webp': {
    id: 'license',
    title: 'PRC Unified Business License',
    issuer: 'USCC 91320505MA1MJ4AQX5',
    detail: 'Registered capital RMB 6,000,000. Established April 18, 2016 with direct export authority.',
    order: 4,
  },
  'certificates/cert-jiangsu-private-tech-enterprise.webp': {
    id: 'private-tech',
    title: 'Jiangsu Private Technology Enterprise',
    issuer: 'Province of Jiangsu',
    detail: 'Provincial qualification honoring engineering R&D and proprietary tooling capabilities.',
    order: 5,
  },
  'certificates/cert-public-welfare-honor-plaque-2024.webp': {
    id: 'charity',
    title: '2024 Charity Honor Certificate',
    issuer: 'Community recognition',
    detail: '2024 honor certificate recognizing corporate relief support and community citizenship.',
    order: 6,
  },
}

export function resolveLocalizedText(
  i18n: Record<string, unknown> | null | undefined,
  fallback: string | null | undefined,
  locale = 'en',
  defaultLocale = 'en',
): string {
  const candidates = [locale, defaultLocale, 'en']
  if (i18n && typeof i18n === 'object') {
    for (const lang of candidates) {
      const val = i18n[lang]
      if (typeof val === 'string' && val.trim()) return val.trim()
    }
    for (const val of Object.values(i18n)) {
      if (typeof val === 'string' && val.trim()) return val.trim()
    }
  }
  return typeof fallback === 'string' ? fallback.trim() : ''
}

export function resolveLocalizedList(
  i18n: Record<string, unknown> | null | undefined,
  fallback: unknown,
  locale = 'en',
  defaultLocale = 'en',
): string[] {
  const candidates = [locale, defaultLocale, 'en']
  if (i18n && typeof i18n === 'object') {
    for (const lang of candidates) {
      const val = i18n[lang]
      if (Array.isArray(val) && val.length) {
        return val.map((x) => String(x).trim()).filter(Boolean)
      }
    }
  }
  return Array.isArray(fallback)
    ? fallback.map((x) => String(x).trim()).filter(Boolean)
    : []
}

export function stripTrailingDot(value: string): string {
  return value.replace(/\.+$/, '')
}
