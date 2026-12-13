'use client'

import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { Box, Grid3x3, Move3d } from 'lucide-react'
import { cn } from '@/lib/utils'
import { buildPart, type Mats } from './stage-models'
import { PartFallback } from './part-fallback'
import { resinSwatches, stageParts, type PartId, type ResinId } from './stage-data'

interface Api {
  rebuild: () => void
  appearance: () => void
}

export function ThreeStage() {
  const [part, setPart] = useState<PartId>('gear')
  const [wire, setWire] = useState(false)
  const [resin, setResin] = useState<ResinId>('cobalt')
  const [reduced, setReduced] = useState<boolean | null>(null)
  const [optIn, setOptIn] = useState(false)
  const [failed, setFailed] = useState(false)

  const hostRef = useRef<HTMLDivElement>(null)
  const apiRef = useRef<Api | null>(null)
  const stateRef = useRef({ part, wire, resin })
  stateRef.current = { part, wire, resin }

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  const use3d = reduced !== null && (!reduced || optIn) && !failed
  const resinColor = resinSwatches.find((r) => r.id === resin)?.color ?? '#F1F4F7'
  const active = stageParts.find((p) => p.id === part)!

  useEffect(() => {
    if (!use3d) return
    const host = hostRef.current
    if (!host) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
        preserveDrawingBuffer: true,
      })
    } catch {
      setFailed(true)
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    renderer.setClearColor(0xffffff, 1)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.shadowMap.autoUpdate = false
    host.appendChild(renderer.domElement)
    renderer.domElement.style.display = 'block'

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0xffffff)
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100)
    camera.position.set(4.6, 3.2, 5.6)

    scene.add(new THREE.HemisphereLight(0xffffff, 0xdbe6f0, 1.15))
    const key = new THREE.DirectionalLight(0xffffff, 2.1)
    key.position.set(4, 7, 5)
    key.castShadow = true
    key.shadow.mapSize.set(512, 512)
    key.shadow.camera.left = -4
    key.shadow.camera.right = 4
    key.shadow.camera.top = 4
    key.shadow.camera.bottom = -4
    key.shadow.radius = 4
    scene.add(key)
    const fill = new THREE.DirectionalLight(0xcfe8ff, 0.7)
    fill.position.set(-5, 2, -3)
    scene.add(fill)

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(30, 30),
      new THREE.ShadowMaterial({ opacity: 0.22 }),
    )
    ground.rotation.x = -Math.PI / 2
    ground.receiveShadow = true
    scene.add(ground)

    const mats: Mats = {
      resin: new THREE.MeshStandardMaterial({ roughness: 0.5, metalness: 0.05 }),
      steel: new THREE.MeshStandardMaterial({ color: 0xaeb8c4, roughness: 0.38, metalness: 0.7 }),
      brass: new THREE.MeshStandardMaterial({ color: 0xc8963e, roughness: 0.3, metalness: 0.85 }),
      accent: new THREE.MeshStandardMaterial({ color: 0x00a8e8, roughness: 0.4, metalness: 0.2 }),
      dark: new THREE.MeshStandardMaterial({ color: 0x1b2433, roughness: 0.6 }),
    }

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.enablePan = false
    controls.minDistance = 4
    controls.maxDistance = 12
    controls.maxPolarAngle = Math.PI / 2 - 0.05
    controls.autoRotate = !reduced
    controls.autoRotateSpeed = 1.1
    controls.listenToKeyEvents(host)
    controls.addEventListener('start', () => {
      controls.autoRotate = false
    })

    let current: THREE.Object3D | null = null
    const disposeCurrent = () => {
      if (!current) return
      scene.remove(current)
      current.traverse((o) => {
        if (o instanceof THREE.Mesh) o.geometry.dispose()
      })
      current = null
    }

    const api: Api = {
      rebuild() {
        disposeCurrent()
        current = buildPart(stateRef.current.part, mats)
        scene.add(current)
        const box = new THREE.Box3().setFromObject(current)
        ground.position.y = box.min.y - 0.01
        renderer.shadowMap.needsUpdate = true
        api.appearance()
      },
      appearance() {
        const { wire: w, resin: r } = stateRef.current
        const swatch = resinSwatches.find((s) => s.id === r)!
        mats.resin.color.set(w ? '#0077C8' : swatch.color)
        mats.steel.color.set(w ? '#0A1628' : '#AEB8C4')
        mats.brass.color.set(w ? '#00A8E8' : '#C8963E')
        ;[mats.resin, mats.steel, mats.brass].forEach((m) => {
          m.wireframe = w
          m.needsUpdate = true
        })
        controls.update()
        renderer.render(scene, camera)
      },
    }
    apiRef.current = api
    api.rebuild()

    const resize = () => {
      const w = host.clientWidth
      const h = host.clientHeight
      if (!w || !h) return
      renderer.setSize(w, h, false)
      renderer.domElement.style.width = '100%'
      renderer.domElement.style.height = '100%'
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      controls.update()
      renderer.render(scene, camera)
    }
    const ro = new ResizeObserver(resize)
    ro.observe(host)
    resize()

    let visible = true
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
    })
    io.observe(host)

    let raf = 0
    let lastTick = 0
    const tick = (now = 0) => {
      raf = requestAnimationFrame(tick)
      if (!visible || document.hidden) return
      if (now - lastTick < 32) return
      lastTick = now
      controls.update()
      renderer.render(scene, camera)
    }
    tick()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      controls.dispose()
      disposeCurrent()
      Object.values(mats).forEach((m) => m.dispose())
      ground.geometry.dispose()
      ;(ground.material as THREE.Material).dispose()
      renderer.dispose()
      renderer.domElement.remove()
      apiRef.current = null
    }
  }, [use3d, reduced])

  useEffect(() => {
    apiRef.current?.rebuild()
  }, [part])
  useEffect(() => {
    apiRef.current?.appearance()
  }, [wire, resin])

  const btn = (on: boolean) =>
    cn(
      'inline-flex min-h-11 items-center gap-2 rounded-md border px-3.5 text-sm font-medium transition-colors',
      on
        ? 'border-primary bg-primary text-primary-foreground'
        : 'border-border hover:border-primary hover:text-primary',
    )

  return (
    <div className="grid overflow-hidden rounded-xl border border-border bg-background lg:h-[560px] lg:grid-cols-[1fr_340px]">
      <div className="relative h-[340px] min-h-0 overflow-hidden border-b border-border bg-background sm:h-[420px] lg:h-full lg:border-b-0 lg:border-r">
        {use3d ? (
          <div
            ref={hostRef}
            tabIndex={0}
            role="application"
            aria-label={`Interactive 3D model of ${active.name}. Drag to orbit, scroll to zoom, use arrow keys to rotate.`}
            className="size-full cursor-grab outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 active:cursor-grabbing"
          />
        ) : (
          <div className="flex size-full min-h-0 items-center justify-center p-8">
            <PartFallback part={part} wire={wire} color={resinColor} />
          </div>
        )}
        <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 font-mono text-xs text-muted-foreground">
          <Move3d className="size-3.5 text-primary" aria-hidden="true" />
          {use3d ? 'Drag to orbit · Scroll to zoom' : 'Illustrated view'}
        </div>
        {reduced && !optIn && !failed && (
          <button
            type="button"
            onClick={() => setOptIn(true)}
            className="absolute bottom-4 left-4 min-h-11 rounded-md border border-border bg-background px-3.5 text-sm font-medium hover:border-primary hover:text-primary"
          >
            Switch to interactive 3D
          </button>
        )}
      </div>

      <div className="flex min-h-0 flex-col gap-3.5 overflow-y-auto overscroll-contain p-4 md:p-5">
        <div role="group" aria-label="Select component" className="grid gap-1.5">
          {stageParts.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={part === p.id}
              onClick={() => setPart(p.id)}
              className={cn(
                'flex min-h-11 items-center justify-between rounded-md border px-3 text-left text-sm font-medium transition-colors',
                part === p.id
                  ? 'border-primary bg-primary/5 text-foreground'
                  : 'border-border hover:border-primary',
              )}
            >
              <span>{p.name}</span>
              <span className="ml-2.5 shrink-0 font-mono text-xs text-primary">{p.material}</span>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Display mode">
          <button type="button" aria-pressed={!wire} onClick={() => setWire(false)} className={btn(!wire)}>
            <Box className="size-4" aria-hidden="true" /> Solid
          </button>
          <button type="button" aria-pressed={wire} onClick={() => setWire(true)} className={btn(wire)}>
            <Grid3x3 className="size-4" aria-hidden="true" /> Wireframe
          </button>
        </div>

        <div>
          <p className="mb-1.5 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
            Resin colour
          </p>
          <div className="flex gap-2" role="group" aria-label="Resin colour">
            {resinSwatches.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={resin === s.id}
                aria-label={s.label}
                title={s.label}
                onClick={() => setResin(s.id)}
                className={cn(
                  'flex size-10 items-center justify-center rounded-full border-2',
                  resin === s.id ? 'border-primary' : 'border-border',
                )}
              >
                <span
                  className="size-5 rounded-full border border-border"
                  style={{ backgroundColor: s.color }}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="mt-auto border-t border-border pt-3" aria-live="polite">
          <h3 className="text-sm font-semibold">{active.name}</h3>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{active.note}</p>
          <dl className="mt-2.5 grid gap-1">
            {active.params.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-3 text-xs">
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="font-mono">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}
