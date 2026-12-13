import * as THREE from 'three'
import type { PartId } from './stage-data'

export interface Mats {
  resin: THREE.MeshStandardMaterial
  steel: THREE.MeshStandardMaterial
  brass: THREE.MeshStandardMaterial
  accent: THREE.MeshStandardMaterial
  dark: THREE.MeshStandardMaterial
}

function mesh(geometry: THREE.BufferGeometry, material: THREE.Material) {
  const m = new THREE.Mesh(geometry, material)
  m.castShadow = true
  m.receiveShadow = true
  return m
}

function circlePath(x: number, y: number, r: number) {
  const p = new THREE.Path()
  p.absarc(x, y, r, 0, Math.PI * 2, true)
  return p
}

function gearGeometry(
  teeth: number,
  rTip: number,
  rRoot: number,
  holeR: number,
  depth: number,
  lightHoles = 0,
) {
  const shape = new THREE.Shape()
  const step = (Math.PI * 2) / teeth
  for (let i = 0; i < teeth; i++) {
    const a = i * step
    const pts: [number, number][] = [
      [rRoot, a],
      [rTip, a + step * 0.2],
      [rTip, a + step * 0.45],
      [rRoot, a + step * 0.65],
    ]
    pts.forEach(([r, t], j) => {
      const x = Math.cos(t) * r
      const y = Math.sin(t) * r
      if (i === 0 && j === 0) shape.moveTo(x, y)
      else shape.lineTo(x, y)
    })
  }
  shape.closePath()
  shape.holes.push(circlePath(0, 0, holeR))
  for (let k = 0; k < lightHoles; k++) {
    const ang = (k / lightHoles) * Math.PI * 2
    const rr = (rRoot + holeR) / 2
    shape.holes.push(circlePath(Math.cos(ang) * rr, Math.sin(ang) * rr, (rRoot - holeR) * 0.22))
  }
  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSize: 0.015,
    bevelThickness: 0.015,
    bevelSegments: 1,
    curveSegments: 24,
  })
}

function buildGear(m: Mats) {
  const g = new THREE.Group()
  const big = mesh(gearGeometry(30, 1.5, 1.34, 0.28, 0.42, 5), m.resin)
  const small = mesh(gearGeometry(14, 0.78, 0.64, 0.28, 0.5), m.resin)
  small.position.z = 0.42
  const shaft = mesh(new THREE.CylinderGeometry(0.2, 0.2, 1.3, 32), m.steel)
  shaft.rotation.x = Math.PI / 2
  shaft.position.z = 0.46
  g.add(big, small, shaft)
  g.rotation.x = -Math.PI / 2
  const wrap = new THREE.Group()
  wrap.add(g)
  return wrap
}

function buildImpeller(m: Mats) {
  const wrap = new THREE.Group()
  const hub = mesh(new THREE.CylinderGeometry(0.4, 0.46, 0.5, 40), m.resin)
  const cap = mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.56, 24), m.dark)
  wrap.add(hub, cap)

  const blade = new THREE.Shape()
  blade.moveTo(0.3, -0.22)
  blade.bezierCurveTo(0.8, -0.55, 1.35, -0.62, 1.6, -0.3)
  blade.bezierCurveTo(1.7, 0.1, 1.5, 0.45, 1.1, 0.5)
  blade.bezierCurveTo(0.75, 0.5, 0.45, 0.35, 0.3, 0.22)
  blade.closePath()
  const bladeGeo = new THREE.ExtrudeGeometry(blade, {
    depth: 0.07,
    bevelEnabled: true,
    bevelSize: 0.015,
    bevelThickness: 0.015,
    bevelSegments: 1,
    curveSegments: 20,
  })
  bladeGeo.rotateX(Math.PI / 2)
  for (let i = 0; i < 4; i++) {
    const holder = new THREE.Group()
    const b = mesh(bladeGeo, m.resin)
    b.rotation.x = 0.5
    holder.add(b)
    holder.rotation.y = (i * Math.PI) / 2
    wrap.add(holder)
  }
  return wrap
}

function buildValve(m: Mats) {
  const wrap = new THREE.Group()
  const along = (geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y = 0, flip = false) => {
    const o = mesh(geo, mat)
    o.rotation.z = flip ? Math.PI / 2 : -Math.PI / 2
    o.position.set(x, y, 0)
    return o
  }
  wrap.add(along(new THREE.CylinderGeometry(0.58, 0.58, 1.5, 48), m.resin, -0.75))
  wrap.add(along(new THREE.CylinderGeometry(0.95, 0.95, 0.12, 48), m.resin, 0.05))
  wrap.add(along(new THREE.CylinderGeometry(0.3, 0.3, 1.9, 32), m.resin, 1.0))
  ;[0.45, 0.95, 1.45].forEach((x) =>
    wrap.add(along(new THREE.CylinderGeometry(0.28, 0.5, 0.44, 32), m.resin, x)),
  )
  const lug = mesh(new THREE.BoxGeometry(0.9, 1.1, 0.44), m.resin)
  lug.position.set(-0.75, -0.9, 0)
  const lugRound = mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.44, 40), m.resin)
  lugRound.rotation.x = Math.PI / 2
  lugRound.position.set(-0.75, -1.45, 0)
  wrap.add(lug, lugRound)

  const nut = mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.48, 40), m.brass)
  nut.rotation.x = Math.PI / 2
  nut.position.set(-0.75, -1.4, 0)
  const bore = mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.5, 24), m.dark)
  bore.rotation.x = Math.PI / 2
  bore.position.copy(nut.position)
  wrap.add(nut, bore)
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2
    const knurl = mesh(new THREE.BoxGeometry(0.05, 0.05, 0.48), m.brass)
    knurl.position.set(-0.75 + Math.cos(a) * 0.31, -1.4 + Math.sin(a) * 0.31, 0)
    knurl.rotation.z = a
    wrap.add(knurl)
  }
  return wrap
}

function roundedRect(path: THREE.Path, x: number, y: number, w: number, h: number, r: number) {
  path.moveTo(x + r, y)
  path.lineTo(x + w - r, y)
  path.quadraticCurveTo(x + w, y, x + w, y + r)
  path.lineTo(x + w, y + h - r)
  path.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  path.lineTo(x + r, y + h)
  path.quadraticCurveTo(x, y + h, x, y + h - r)
  path.lineTo(x, y + r)
  path.quadraticCurveTo(x, y, x + r, y)
}

function buildMold(m: Mats) {
  const W = 3.2
  const H = 2.4
  const wrap = new THREE.Group()

  const plate = new THREE.Shape()
  plate.moveTo(-W / 2, -H / 2)
  plate.lineTo(W / 2, -H / 2)
  plate.lineTo(W / 2, H / 2)
  plate.lineTo(-W / 2, H / 2)
  plate.closePath()
  const pocket = new THREE.Path()
  roundedRect(pocket, -0.85, -0.6, 1.7, 1.2, 0.25)
  plate.holes.push(pocket)
  const corners: [number, number][] = [
    [-1.38, -0.95],
    [1.38, -0.95],
    [-1.38, 0.95],
    [1.38, 0.95],
  ]
  corners.forEach(([x, y]) => plate.holes.push(circlePath(x, y, 0.14)))

  const plateGeo = new THREE.ExtrudeGeometry(plate, { depth: 0.55, bevelEnabled: false })
  plateGeo.rotateX(-Math.PI / 2)
  wrap.add(mesh(plateGeo, m.steel))

  const base = mesh(new THREE.BoxGeometry(W, 0.3, H), m.steel)
  base.position.y = -0.15
  wrap.add(base)

  ;[corners[0], corners[3]].forEach(([x, z]) => {
    const pin = mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.95, 24), m.dark)
    pin.position.set(x, 0.38, -z)
    wrap.add(pin)
  })

  const part = new THREE.Shape()
  roundedRect(part, -0.65, -0.4, 1.3, 0.8, 0.18)
  const partGeo = new THREE.ExtrudeGeometry(part, {
    depth: 0.22,
    bevelEnabled: true,
    bevelSize: 0.03,
    bevelThickness: 0.03,
    bevelSegments: 2,
  })
  partGeo.rotateX(-Math.PI / 2)
  const molded = mesh(partGeo, m.resin)
  molded.position.y = 0.02
  wrap.add(molded)

  ;[-0.6, 0.6].forEach((z) => {
    const port = mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.3, 20), m.accent)
    port.rotation.z = Math.PI / 2
    port.position.set(-W / 2 - 0.12, 0.28, z)
    wrap.add(port)
  })
  const sprue = mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.4, 24), m.accent)
  sprue.position.set(0, 0.35, -H / 2 - 0.15)
  sprue.rotation.x = Math.PI / 2
  wrap.add(sprue)
  return wrap
}

export function buildPart(id: PartId, mats: Mats) {
  const group =
    id === 'gear'
      ? buildGear(mats)
      : id === 'impeller'
        ? buildImpeller(mats)
        : id === 'valve'
          ? buildValve(mats)
          : buildMold(mats)

  const box = new THREE.Box3().setFromObject(group)
  const size = box.getSize(new THREE.Vector3())
  group.scale.setScalar(3.2 / Math.max(size.x, size.y, size.z))
  box.setFromObject(group)
  group.position.sub(box.getCenter(new THREE.Vector3()))
  const root = new THREE.Group()
  root.add(group)
  return root
}
