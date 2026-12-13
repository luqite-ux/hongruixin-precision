import { assets } from './site'

export type CategorySlug =
  | 'automotive'
  | 'smart-home'
  | 'oa-industrial'
  | 'medical-fluid'

export type ResinGroup =
  | 'PC+ABS'
  | 'PP / TPO'
  | 'ABS / MABS'
  | 'POM'
  | 'PA66+30%GF'
  | 'LSR / Silicone'

export interface Category {
  slug: CategorySlug
  name: string
  short: string
  blurb: string
  items: string[]
  image: string
  materials: string[]
  process: string[]
}

export const categories: Category[] = [
  {
    slug: 'automotive',
    name: 'Automotive Precision Parts',
    short: 'Automotive',
    blurb:
      'Interior trim and smart-entry enclosures molded for low-VOC performance, consistent grain and tight assembly fit.',
    items: ['Smart PEPS Key Fob Shell', 'Right Seat Outer Side Trim Panel'],
    image: assets.keyFob,
    materials: ['PC+ABS', 'PP', 'PP+EPDM', 'TPO'],
    process: [
      'Part and drawing review with mold-flow feedback',
      'Tooling with textured cavity surfaces',
      'T0 sampling and dimensional report',
      'Volume molding with in-line inspection',
      'Pre-shipment IATF 16949 inspection and export packing',
    ],
  },
  {
    slug: 'smart-home',
    name: 'Smart Home & Cleaning Appliances',
    short: 'Smart Home',
    blurb:
      'Housings, dust management parts and airflow components for robot vacuums, steam cleaners and home robotics platforms.',
    items: [
      'Steam Mite Brush Head',
      'Robot Vacuum HEPA Dust Box',
      'Cyclone Dust Cup',
      'Robot Vacuum Upper Main Housing',
      'Gimbal Robotics Rear Housing',
      '4-Blade PP Cooling Fan',
    ],
    image: assets.dustBox,
    materials: ['PC+ABS', 'MABS', 'ABS', 'PP'],
    process: [
      'Fitment study against the target appliance platform',
      'Tooling with sealing-face and snap-fit refinement',
      'T0 sampling and assembly trial',
      'Volume molding with ultrasonic welding or laser marking',
      'Pre-shipment inspection and export packing',
    ],
  },
  {
    slug: 'oa-industrial',
    name: 'OA & Industrial Control Parts',
    short: 'OA & Industrial',
    blurb:
      'Flame-retardant enclosures, display chassis and motion components for elevator control, commercial display and office automation.',
    items: [
      'Elevator Relay Voice Annunciator Housing',
      'UL94-V0 Commercial Display Rear Chassis Plate',
      'POM Compound Reduction Gear',
      'Conductive LSR / Silicone Carrier Keypad',
    ],
    image: assets.relayHousing,
    materials: ['Flame-retardant PC+ABS', 'POM', 'LSR / Silicone'],
    process: [
      'Drawing review and flame-rating confirmation',
      'Tooling with ventilation, label and boss detail',
      'T0 sampling with functional fit trial',
      'Volume molding and secondary processing',
      'Pre-shipment inspection and export packing',
    ],
  },
  {
    slug: 'medical-fluid',
    name: 'Medical & Fluid Control Components',
    short: 'Medical & Fluid',
    blurb:
      'Cleanroom-ready housings and insert-molded fluid connectors where sealing geometry and clean surfaces matter.',
    items: [
      'Medical-Grade ABS Cleanroom Equipment Housing',
      'PA66+30%GF Brass-Insert Valve Connector',
    ],
    image: assets.valveConnector,
    materials: ['Medical-grade ABS', 'PA66+30%GF', 'Brass inserts'],
    process: [
      'Drawing review and insert specification',
      'Tooling with insert-loading and venting design',
      'T0 sampling and insert pull-out evaluation',
      'Volume insert molding with automated loading',
      'Pre-shipment inspection and export packing',
    ],
  },
]

export const categoryBySlug = (slug: string) =>
  categories.find((c) => c.slug === slug)

export interface Variant {
  tier: string
  configuration: string
  material: string
  finish: string
  typicalUse: string
}

export interface Product {
  slug: string
  name: string
  category: CategorySlug
  resin: ResinGroup
  materialLabel: string
  image?: string
  summary: string
  fitment?: string[]
  specs: [string, string][]
  variants?: Variant[]
  highlights: string[]
  applications: string[]
  options: string[]
}

const commonOptions = [
  'Colour matching to a supplied swatch or color code',
  'Surface texture, gloss level or polished finish',
  'Laser marking, pad printing or silk-screen printing',
  'Ultrasonic welding, hot-melt staking and precision assembly',
  'Custom export packing and labelling',
]

export const products: Product[] = [
  {
    slug: 'smart-peps-key-fob-shell',
    name: 'Automotive Smart PEPS Key Fob Shell',
    category: 'automotive',
    resin: 'PC+ABS',
    materialLabel: 'PC+ABS',
    image: assets.keyFob,
    summary:
      'Two-shot style key fob shell for passive entry and push-start systems, molded in PC+ABS with a clean split line and button-ready geometry.',
    specs: [
      ['Material', 'PC+ABS'],
      ['Process', 'Precision injection molding, secondary assembly'],
      ['Typical tolerance band', '±0.05 mm on critical features'],
      ['Press range', '50T–1000T fleet'],
      ['MOQ', '2,000 pcs'],
      ['Tooling and T0 sampling', '30–35 days'],
    ],
    variants: [
      {
        tier: 'Tier 1',
        configuration: '3-button shell',
        material: 'PC+ABS',
        finish: 'Fine texture',
        typicalUse: 'Standard passive entry',
      },
      {
        tier: 'Tier 2',
        configuration: '4-button shell with emblem window',
        material: 'PC+ABS',
        finish: 'Gloss with pad-printed icon',
        typicalUse: 'Push-start systems',
      },
      {
        tier: 'Tier 3',
        configuration: 'Shell with metallic-look trim ring',
        material: 'PC+ABS',
        finish: 'Trim surface prepared for plating',
        typicalUse: 'Premium trim levels',
      },
    ],
    highlights: [
      'Tight split-line control for a clean, flush assembly',
      'Button-guide ribs and battery cavity molded to drawing',
      'Pad-printed or laser-marked icons on request',
    ],
    applications: ['Passenger vehicle smart keys', 'Aftermarket key shells', 'Fleet access fobs'],
    options: commonOptions,
  },
  {
    slug: 'right-seat-outer-side-trim-panel',
    name: 'Automotive Right Seat Outer Side Panel',
    category: 'automotive',
    resin: 'PP / TPO',
    materialLabel: 'PP / PP+EPDM / TPO',
    image: assets.seatPanel,
    summary:
      'Curved interior seat trim panel molded in polypropylene families with consistent wall thickness and low-VOC material selection.',
    specs: [
      ['Material', 'PP, PP+EPDM or TPO'],
      ['Process', 'Precision injection molding'],
      ['Surface', 'Fine grain or matte texture'],
      ['Typical tolerance band', '±0.1 mm on mounting features'],
      ['MOQ', '2,000 pcs'],
      ['Tooling and T0 sampling', '30–35 days'],
    ],
    variants: [
      {
        tier: 'Tier 1',
        configuration: 'Rigid panel',
        material: 'PP',
        finish: 'Matte grain',
        typicalUse: 'Cost-focused trim levels',
      },
      {
        tier: 'Tier 2',
        configuration: 'Impact-modified panel',
        material: 'PP+EPDM',
        finish: 'Fine grain',
        typicalUse: 'Mid-range interiors',
      },
      {
        tier: 'Tier 3',
        configuration: 'Soft-touch low-gloss panel',
        material: 'TPO',
        finish: 'Low-gloss leather grain',
        typicalUse: 'Premium interiors',
      },
    ],
    highlights: [
      'Warpage controlled through gate and cooling design',
      'Clip and boss locations held to assembly drawing',
      'Low-VOC material options for interior use',
    ],
    applications: ['Seat side trim', 'Interior cover panels', 'Cabin trim assemblies'],
    options: commonOptions,
  },
  {
    slug: 'steam-mite-brush-head',
    name: 'Steam Mite Removal Brush Head',
    category: 'smart-home',
    resin: 'PC+ABS',
    materialLabel: 'PC+ABS',
    image: assets.miteBrush,
    fitment: ['Dreame'],
    summary:
      'Housing and nozzle body for steam mite removal cleaners with a transparent dust window, sliding trim and verified Dreame fitment.',
    specs: [
      ['Material', 'PC+ABS'],
      ['Process', 'Injection molding, plating-ready trim, assembly'],
      ['Verified fitment', 'Dreame'],
      ['Typical tolerance band', '±0.05 mm on sealing faces'],
      ['MOQ', '2,000 pcs'],
      ['Tooling and T0 sampling', '30–35 days'],
    ],
    highlights: [
      'Multi-part housing designed for clean snap-fit assembly',
      'Transparent window section molded with polished cavity',
      'Logo and trim details finished by pad printing or laser',
    ],
    applications: ['Handheld mite removal cleaners', 'Steam cleaning accessories', 'Bedding care appliances'],
    options: commonOptions,
  },
  {
    slug: 'robot-vacuum-hepa-dust-box',
    name: 'Robot Vacuum HEPA Dust Box',
    category: 'smart-home',
    resin: 'ABS / MABS',
    materialLabel: 'Smoky MABS',
    image: assets.dustBox,
    fitment: ['ECOVACS', 'Roborock', 'Dreame', 'Narwal', 'Mijia'],
    summary:
      'Smoky MABS dust box with a framed HEPA filter window, designed for multi-platform robot vacuum fitment and clean sealing faces.',
    specs: [
      ['Material', 'Smoky MABS'],
      ['Process', 'Injection molding, filter frame assembly'],
      ['Verified fitment', 'ECOVACS, Roborock, Dreame, Narwal, Mijia'],
      ['Typical tolerance band', '±0.05 mm on sealing faces'],
      ['MOQ', '2,000 pcs'],
      ['Tooling and T0 sampling', '30–35 days'],
    ],
    highlights: [
      'Smoky transparent body for fill-level visibility',
      'Filter frame and seal seat molded to drawing',
      'Platform-specific latch and guide geometry',
    ],
    applications: ['Robot vacuum cleaners', 'Self-emptying dock replacement parts', 'Smart home cleaning platforms'],
    options: commonOptions,
  },
  {
    slug: 'cyclone-dust-cup',
    name: 'Cyclone Dust Cup',
    category: 'smart-home',
    resin: 'PC+ABS',
    materialLabel: 'PC+ABS',
    summary:
      'Cyclone separation dust cup with smooth internal airflow paths and sealing rims for handheld and stick cleaners.',
    specs: [
      ['Material', 'PC+ABS'],
      ['Process', 'Injection molding, ultrasonic welding'],
      ['Typical tolerance band', '±0.08 mm on sealing rims'],
      ['MOQ', '2,000 pcs'],
      ['Tooling and T0 sampling', '30–35 days'],
    ],
    highlights: [
      'Polished airflow surfaces for low turbulence',
      'Sealing rims designed for consistent compression',
      'Ultrasonic welded sub-assemblies available',
    ],
    applications: ['Handheld cleaners', 'Stick vacuums', 'Commercial wet-dry units'],
    options: commonOptions,
  },
  {
    slug: 'robot-vacuum-upper-main-housing',
    name: 'Robot Vacuum Upper Main Housing',
    category: 'smart-home',
    resin: 'ABS / MABS',
    materialLabel: 'ABS / MABS',
    summary:
      'Large cosmetic upper housing for robot vacuums with controlled flatness, sensor window openings and hidden snap-fit features.',
    specs: [
      ['Material', 'ABS or MABS'],
      ['Process', 'Injection molding, painting-ready surface'],
      ['Typical tolerance band', '±0.1 mm on flatness-critical areas'],
      ['MOQ', '2,000 pcs'],
      ['Tooling and T0 sampling', '30–35 days'],
    ],
    highlights: [
      'Cosmetic surface quality suitable for coating or in-mold colour',
      'Sensor and button openings held to drawing',
      'Warpage management through cooling layout',
    ],
    applications: ['Robot vacuums', 'Mopping robots', 'Home service robots'],
    options: commonOptions,
  },
  {
    slug: 'gimbal-robotics-rear-housing',
    name: 'Gimbal Robotics Rear Housing',
    category: 'smart-home',
    resin: 'PC+ABS',
    materialLabel: 'PC+ABS',
    summary:
      'Compact rear housing for gimbal and robotics modules with screw bosses, cable pass-throughs and heat-vent detail.',
    specs: [
      ['Material', 'PC+ABS'],
      ['Process', 'Injection molding, heat-stake and screw assembly'],
      ['Typical tolerance band', '±0.05 mm on boss positions'],
      ['MOQ', '2,000 pcs'],
      ['Tooling and T0 sampling', '30–35 days'],
    ],
    highlights: [
      'Boss and rib structure designed for repeatable assembly',
      'Cable pass-through and vent features integrated',
      'Matte or fine-texture cosmetic finishes',
    ],
    applications: ['Gimbal stabilisers', 'Camera robotics', 'Compact motion modules'],
    options: commonOptions,
  },
  {
    slug: 'four-blade-pp-cooling-fan',
    name: '4-Blade PP Cooling Fan',
    category: 'smart-home',
    resin: 'PP / TPO',
    materialLabel: 'PP',
    summary:
      'Four-blade polypropylene cooling impeller with balanced geometry and a press-fit hub for motor shafts.',
    specs: [
      ['Material', 'PP'],
      ['Process', 'Injection molding'],
      ['Blade count', '4'],
      ['Typical tolerance band', '±0.05 mm on hub bore'],
      ['MOQ', '2,000 pcs'],
      ['Tooling and T0 sampling', '30–35 days'],
    ],
    highlights: [
      'Balanced blade geometry for low vibration',
      'Hub bore sized for press-fit shaft mounting',
      'Fast cycle times in multi-cavity tooling',
    ],
    applications: ['Appliance cooling', 'Air purifiers', 'Small enclosure ventilation'],
    options: commonOptions,
  },
  {
    slug: 'elevator-relay-voice-annunciator-housing',
    name: 'Elevator Relay Voice Annunciator Housing',
    category: 'oa-industrial',
    resin: 'PC+ABS',
    materialLabel: 'Flame-Retardant PC+ABS',
    image: assets.relayHousing,
    fitment: ['INVT LM11-K1', 'Canny Elevator'],
    summary:
      'Flame-retardant enclosure for elevator relay and voice annunciator electronics, with vent slots, wall-mount flanges and CAN-bus terminal labelling.',
    specs: [
      ['Material', 'Flame-retardant PC+ABS'],
      ['Process', 'Injection molding, laser marking'],
      ['Verified fitment', 'INVT LM11-K1, Canny Elevator'],
      ['Typical tolerance band', '±0.05 mm on PCB mounting bosses'],
      ['MOQ', '2,000 pcs'],
      ['Tooling and T0 sampling', '30–35 days'],
    ],
    highlights: [
      'Speaker vent slots and keyhole mounting flanges molded in',
      'Terminal and indicator labelling by laser or pad print',
      'Flame-retardant resin selected for control cabinet use',
    ],
    applications: ['Elevator controllers', 'CAN-bus annunciators', 'Industrial relay modules'],
    options: commonOptions,
  },
  {
    slug: 'ul94-v0-display-rear-chassis-plate',
    name: 'UL94-V0 Commercial Display Rear Chassis Plate',
    category: 'oa-industrial',
    resin: 'PC+ABS',
    materialLabel: 'UL94-V0 PC+ABS',
    summary:
      'Rear chassis plate for commercial displays in UL94-V0 flame-rated resin, with ventilation patterns and mounting structure.',
    specs: [
      ['Material', 'UL94-V0 flame-rated PC+ABS'],
      ['Process', 'Injection molding'],
      ['Typical tolerance band', '±0.1 mm on mounting features'],
      ['MOQ', '2,000 pcs'],
      ['Tooling and T0 sampling', '30–35 days'],
    ],
    highlights: [
      'Flame-rated resin documented before tooling release',
      'Large-format flatness managed through gate design',
      'Vent and cable management features integrated',
    ],
    applications: ['Commercial displays', 'Digital signage', 'Office automation equipment'],
    options: commonOptions,
  },
  {
    slug: 'pom-compound-reduction-gear',
    name: 'POM Compound Reduction Gear',
    category: 'oa-industrial',
    resin: 'POM',
    materialLabel: 'POM',
    summary:
      'Coaxial compound gear in POM for low-noise reduction trains, molded with stable tooth form and low friction.',
    specs: [
      ['Material', 'POM'],
      ['Process', 'Precision injection molding'],
      ['Typical tolerance band', '±0.02 mm on tooth form'],
      ['MOQ', '2,000 pcs'],
      ['Tooling and T0 sampling', '30–35 days'],
    ],
    highlights: [
      'Coaxial large and small gear on a single molded body',
      'Low friction and low noise in reduction trains',
      'Gate location chosen to protect tooth roundness',
    ],
    applications: ['Printer and copier drives', 'Small actuators', 'Appliance gear trains'],
    options: commonOptions,
  },
  {
    slug: 'conductive-lsr-silicone-carrier-keypad',
    name: 'Conductive LSR / Silicone Carrier Keypad',
    category: 'oa-industrial',
    resin: 'LSR / Silicone',
    materialLabel: 'LSR / Silicone',
    summary:
      'Silicone keypad on a rigid carrier with conductive pill options for control panels and handheld devices.',
    specs: [
      ['Material', 'LSR / silicone with rigid carrier'],
      ['Process', 'Liquid silicone molding, carrier assembly'],
      ['Typical tolerance band', 'Confirmed per drawing'],
      ['MOQ', '2,000 pcs'],
      ['Tooling and T0 sampling', '30–35 days'],
    ],
    variants: [
      {
        tier: 'Tier 1',
        configuration: 'Standard keypad, no conductive pill',
        material: 'Silicone',
        finish: 'Matte with printed legends',
        typicalUse: 'Mechanical-dome panels',
      },
      {
        tier: 'Tier 2',
        configuration: 'Keypad with conductive carbon pills',
        material: 'LSR + conductive pill',
        finish: 'Matte with laser-etched legends',
        typicalUse: 'PCB contact panels',
      },
      {
        tier: 'Tier 3',
        configuration: 'Keypad bonded to rigid carrier',
        material: 'LSR + PC carrier',
        finish: 'Soft-touch with hard frame',
        typicalUse: 'Handheld controllers',
      },
    ],
    highlights: [
      'Tactile response tuned through web and dome geometry',
      'Conductive pill option for PCB contact',
      'Laser-etched or printed legends',
    ],
    applications: ['Control panels', 'Handheld devices', 'Remote controllers'],
    options: commonOptions,
  },
  {
    slug: 'medical-grade-abs-cleanroom-equipment-housing',
    name: 'Medical-Grade ABS Cleanroom Equipment Housing',
    category: 'medical-fluid',
    resin: 'ABS / MABS',
    materialLabel: 'Medical-Grade ABS',
    summary:
      'Smooth-surface equipment housing in medical-grade ABS, molded and packed to cleanroom handling practices.',
    specs: [
      ['Material', 'Medical-grade ABS'],
      ['Process', 'Injection molding, clean packing'],
      ['Surface', 'Fine, low-particle finish'],
      ['Typical tolerance band', '±0.1 mm on mating faces'],
      ['MOQ', '2,000 pcs'],
      ['Tooling and T0 sampling', '30–35 days'],
    ],
    highlights: [
      'Smooth, wipe-friendly surfaces',
      'Resin lot traceability maintained through production',
      'Clean packing options for downstream assembly',
    ],
    applications: ['Diagnostic equipment', 'Portable medical devices', 'Cleanroom instruments'],
    options: commonOptions,
  },
  {
    slug: 'pa66-gf30-brass-insert-valve-connector',
    name: 'Insert-Molded Fluid Valve Connector',
    category: 'medical-fluid',
    resin: 'PA66+30%GF',
    materialLabel: 'PA66+30%GF with brass insert',
    image: assets.valveConnector,
    summary:
      'Right-angle barbed connector in PA66+30%GF with a knurled brass nut insert molded in place for repeatable thread strength.',
    specs: [
      ['Material', 'PA66+30%GF with knurled brass nut'],
      ['Process', 'Insert molding with automated loading'],
      ['Typical tolerance band', '±0.05 mm on barb and bore'],
      ['MOQ', '2,000 pcs'],
      ['Tooling and T0 sampling', '30–35 days'],
    ],
    variants: [
      {
        tier: 'Tier 1',
        configuration: 'Single barb, M-thread brass nut',
        material: 'PA66+30%GF',
        finish: 'Natural black',
        typicalUse: 'General fluid lines',
      },
      {
        tier: 'Tier 2',
        configuration: 'Multi-step barb, flanged body',
        material: 'PA66+30%GF',
        finish: 'Natural black',
        typicalUse: 'Hose connections under pressure',
      },
      {
        tier: 'Tier 3',
        configuration: 'Barb with mounting lug and brass nut',
        material: 'PA66+30%GF + brass',
        finish: 'Knurled brass insert',
        typicalUse: 'Panel-mounted valve assemblies',
      },
    ],
    highlights: [
      'Knurled brass insert resists pull-out and torque',
      'Stepped barb profile for secure hose retention',
      'Glass-filled nylon for stiffness and heat resistance',
    ],
    applications: ['Fluid control valves', 'Appliance water paths', 'Medical fluid assemblies'],
    options: commonOptions,
  },
]

export const productBySlug = (slug: string) =>
  products.find((p) => p.slug === slug)

export const resinGroups: ResinGroup[] = [
  'PC+ABS',
  'PP / TPO',
  'ABS / MABS',
  'POM',
  'PA66+30%GF',
  'LSR / Silicone',
]

export interface Certificate {
  id: string
  title: string
  issuer: string
  detail: string
  image?: string
}

export const certificates: Certificate[] = [
  {
    id: 'iatf',
    title: 'IATF 16949:2016 Quality Management System',
    issuer: 'Quality Austria',
    detail: 'Automotive quality management certification covering our production system.',
    image: assets.certIatf,
  },
  {
    id: 'gazelle',
    title: '2025 Jiangsu Gazelle Enterprise',
    issuer: 'JSPC',
    detail: 'Recognition as a high-growth Jiangsu enterprise for 2025.',
    image: assets.certGazelle,
  },
  {
    id: 'high-tech',
    title: 'High-Tech Enterprise Certificate',
    issuer: 'Issued December 12, 2023',
    detail: 'National high-tech enterprise status, valid for three years.',
    image: assets.certHighTech,
  },
  {
    id: 'license',
    title: 'PRC Business License',
    issuer: 'USCC 91320505MA1MJ4AQX5',
    detail: 'Registered capital RMB 6,000,000. Established April 18, 2016.',
    image: assets.certLicense,
  },
  {
    id: 'private-tech',
    title: 'Jiangsu Private Technology Enterprise',
    issuer: 'Province of Jiangsu',
    detail: 'Provincial recognition for technology-driven private manufacturing.',
    image: assets.certPrivateTech,
  },
  {
    id: 'charity',
    title: '2024 Charity Honor Certificate',
    issuer: 'Community recognition',
    detail: 'Honored in 2024 for local community and public welfare contributions.',
    image: assets.certCharity,
  },
]

export interface CaseStudy {
  slug: string
  title: string
  partners: string[]
  category: CategorySlug
  image: string
  scope: string
  engineering: string[]
  productSlug: string
}

export const cases: CaseStudy[] = [
  {
    slug: 'invt-canny-can-bus-enclosures',
    title: 'INVT LM11-K1 & Canny Elevator CAN-Bus Enclosures',
    partners: ['INVT', 'Canny Elevator'],
    category: 'oa-industrial',
    image: assets.relayHousing,
    scope:
      'Flame-retardant relay and voice annunciator housing for elevator control, with vent slots, wall-mount flanges and terminal labelling.',
    engineering: [
      'Flame-retardant PC+ABS selection',
      'Keyhole flange and vent-slot tooling',
      'Laser-marked terminal and indicator legends',
    ],
    productSlug: 'elevator-relay-voice-annunciator-housing',
  },
  {
    slug: 'dreame-steam-mite-nozzle-tooling',
    title: 'Dreame Steam Mite Nozzle Tooling',
    partners: ['Dreame'],
    category: 'smart-home',
    image: assets.miteBrush,
    scope:
      'Multi-part steam mite brush head tooling with a transparent dust window, sliding trim and verified Dreame fitment.',
    engineering: [
      'Polished cavity for the transparent window',
      'Snap-fit and slide-trim assembly study',
      'Pad-printed and laser-marked branding details',
    ],
    productSlug: 'steam-mite-brush-head',
  },
  {
    slug: 'multi-platform-robot-vacuum-seal-systems',
    title: 'Multi-Platform Robot Vacuum Seal Systems',
    partners: ['ECOVACS', 'Roborock', 'Dreame', 'Narwal', 'Mijia'],
    category: 'smart-home',
    image: assets.dustBox,
    scope:
      'HEPA dust box and filter-frame systems molded in smoky MABS with sealing faces matched to multiple robot vacuum platforms.',
    engineering: [
      'Platform-specific latch and guide geometry',
      'Sealing face flatness management',
      'Filter frame assembly and inspection',
    ],
    productSlug: 'robot-vacuum-hepa-dust-box',
  },
  {
    slug: 'low-voc-automotive-interior-peps-enclosures',
    title: 'Low-VOC Automotive Interior & PEPS Smart Key Enclosures',
    partners: ['Automotive interior programs'],
    category: 'automotive',
    image: assets.keyFob,
    scope:
      'Smart key fob shells and seat trim panels produced under our IATF 16949 quality system with low-VOC material selection.',
    engineering: [
      'Textured cavity surfaces for consistent grain',
      'Split-line control for key fob assembly',
      'Pre-shipment IATF 16949 inspection',
    ],
    productSlug: 'smart-peps-key-fob-shell',
  },
]

export const ecosystem = [
  { name: 'INVT', fitment: 'LM11-K1 elevator annunciator housing', category: 'OA & Industrial Control' },
  { name: 'Canny Elevator', fitment: 'Elevator CAN-bus enclosure compatibility', category: 'OA & Industrial Control' },
  { name: 'Dreame', fitment: 'Steam mite brush head, HEPA dust box', category: 'Smart Home & Cleaning' },
  { name: 'ECOVACS', fitment: 'Robot vacuum HEPA dust box', category: 'Smart Home & Cleaning' },
  { name: 'Roborock', fitment: 'Robot vacuum HEPA dust box', category: 'Smart Home & Cleaning' },
  { name: 'Narwal', fitment: 'Robot vacuum HEPA dust box', category: 'Smart Home & Cleaning' },
  { name: 'Mijia', fitment: 'Robot vacuum HEPA dust box', category: 'Smart Home & Cleaning' },
]

export const faqs = [
  {
    q: 'What is the minimum order quantity?',
    a: 'Our MOQ is 2,000 pcs per part number. For multi-cavity or insert-molded programs we confirm the working quantity at quotation stage.',
  },
  {
    q: 'How many custom samples can I request?',
    a: 'Up to 5 custom samples are supported per agreement. Samples come from the T0 trial after tooling is complete, typically 30–35 days from drawing approval.',
  },
  {
    q: 'How is quality checked before parts ship?',
    a: 'Every shipment passes a pre-shipment inspection under our IATF 16949:2016 quality system. A dedicated post-delivery quality support team stays in contact with your engineers after parts arrive.',
  },
  {
    q: 'What are your standard lead times?',
    a: 'Standard batch delivery is 7–10 days. New tooling with T0 sampling takes 30–35 days.',
  },
  {
    q: 'What drawing formats can you work from?',
    a: 'We work from 3D CAD files with 2D drawings. Send STEP or equivalent files with material, colour and quantity targets, and our engineers will respond with design-for-manufacturing feedback.',
  },
  {
    q: 'Do you handle export shipping?',
    a: 'Yes. We hold direct import and export authority and prepare export packing, labelling and documentation for each shipment.',
  },
]

export const milestones = [
  {
    title: 'Drawing and DFM review',
    text: 'Send 3D files and targets. Our engineers return manufacturability and mold-flow feedback.',
  },
  {
    title: 'Tooling and T0 sampling',
    text: 'Mold design, build and first trial in 30–35 days from approval.',
  },
  {
    title: 'Sample approval',
    text: 'Up to 5 custom samples per agreement, with dimensional report on request.',
  },
  {
    title: 'Volume delivery',
    text: 'Batch delivery in 7–10 days with pre-shipment IATF 16949 inspection and export packing.',
  },
]
