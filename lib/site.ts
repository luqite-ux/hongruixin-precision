const R2 =
  'https://pub-c7a22068052144a5805830c30d280128.r2.dev/site-assets/hongruixin-precision/v0-input'

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.hrxinj.com'

export const assets = {
  logoHorizontal: `${R2}/01-logo-horizontal.png`,
  favicon: `${R2}/03-favicon-hrx.png`,
  banner1: `${R2}/04-banner-1.jpg`,
  banner2: `${R2}/05-banner-2.jpg`,
  banner3: `${R2}/06-banner-3.jpg`,
  keyFob: `${R2}/07-product-car-key-fob.png`,
  seatPanel: `${R2}/08-product-seat-side-panel.png`,
  miteBrush: `${R2}/09-product-mite-brush-head.png`,
  dustBox: `${R2}/10-product-robot-dust-box.png`,
  relayHousing: `${R2}/11-product-relay-housing.png`,
  valveConnector: `${R2}/12-product-valve-connector.png`,
  certIatf: `${R2}/13-cert-iatf-16949.jpg`,
  certGazelle: `${R2}/14-cert-jiangsu-gazelle.jpg`,
  certHighTech: `${R2}/15-cert-high-tech.jpg`,
  certLicense: `${R2}/16-cert-business-license.jpg`,
  certPrivateTech: '/images/certs/cert-jiangsu-private-tech.jpg',
  certCharity: '/images/certs/cert-honor-charity-2024.jpg',
  moldingLine: `${R2}/17-factory-molding-line.jpg`,
  moldBay: `${R2}/18-factory-mold-bay.jpg`,
  lobby: `${R2}/19-factory-lobby-wall.jpg`,
} as const

export const company = {
  legalName: 'Suzhou Hong Ruixin Precision Technology Co., Ltd.',
  brandLockup: 'Hong Ruixin Precision Technology Co., LTD',
  established: 'April 18, 2016',
  establishedYear: '2016',
  capital: 'RMB 6,000,000',
  uscc: '91320505MA1MJ4AQX5',
  address:
    'Building 3, No. 18 Xijinzhi Road, Hushuguan Development Zone, Suzhou New District, Jiangsu, China',
  phone: '+86 158-0613-7196',
  phoneHref: 'tel:+8615806137196',
  email: 'chenli@hrxinj.com',
  emailHref: 'mailto:chenli@hrxinj.com',
} as const

export const facts = {
  pressRange: '50T–1000T',
  capacity: '20,000,000 pcs/month',
  moq: '2,000 pcs',
  batchLead: '7–10 days',
  toolingLead: '30–35 days',
  samples: 'Up to 5',
} as const

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products', mega: true },
  { label: 'Capabilities', href: '/capabilities' },
  { label: 'Industries', href: '/industries' },
  { label: 'Cases', href: '/cases' },
  { label: 'Certifications', href: '/certifications' },
  { label: 'About', href: '/about' },
  { label: 'News', href: '/news' },
] as const
