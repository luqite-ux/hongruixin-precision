export type PartId = 'gear' | 'impeller' | 'valve' | 'mold'

export interface StagePart {
  id: PartId
  name: string
  material: string
  note: string
  params: [string, string][]
}

export const stageParts: StagePart[] = [
  {
    id: 'gear',
    name: 'Coaxial POM Compound Gear',
    material: 'POM',
    note: 'Large and small gear molded as one body for compact, low-noise reduction trains.',
    params: [
      ['Material', 'POM'],
      ['Tooth form tolerance', '±0.02 mm'],
      ['Press range', '50T–150T'],
    ],
  },
  {
    id: 'impeller',
    name: '4-Blade PP Cooling Impeller',
    material: 'PP',
    note: 'Balanced four-blade geometry with a press-fit hub for motor shafts.',
    params: [
      ['Material', 'PP'],
      ['Hub bore tolerance', '±0.05 mm'],
      ['MOQ', '2,000 pcs'],
    ],
  },
  {
    id: 'valve',
    name: 'PA66+30%GF Fluid Valve Connector',
    material: 'PA66+30%GF',
    note: 'Stepped barb body with a knurled brass nut insert molded in place.',
    params: [
      ['Material', 'PA66+30%GF'],
      ['Barb tolerance', '±0.05 mm'],
      ['Insert', 'Knurled brass nut'],
    ],
  },
  {
    id: 'mold',
    name: 'Split Injection Mold Cavity Half',
    material: 'Tool steel',
    note: 'Cavity half with guide pin bores, cooling ports and a molded part seated in the pocket.',
    params: [
      ['Tooling and T0', '30–35 days'],
      ['Press range', '50T–1000T'],
      ['Samples', 'Up to 5'],
    ],
  },
]

export const resinSwatches = [
  { id: 'natural', label: 'Natural white', color: '#F1F4F7' },
  { id: 'cobalt', label: 'Cobalt blue', color: '#1F6FD0' },
  { id: 'graphite', label: 'Graphite', color: '#3A4553' },
  { id: 'amber', label: 'Amber', color: '#E0A23B' },
] as const

export type ResinId = (typeof resinSwatches)[number]['id']
