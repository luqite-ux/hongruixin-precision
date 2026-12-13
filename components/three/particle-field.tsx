'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

function dotTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 32
  const ctx = c.getContext('2d')!
  ctx.beginPath()
  ctx.arc(16, 16, 14, 0, Math.PI * 2)
  ctx.fillStyle = '#fff'
  ctx.fill()
  return new THREE.CanvasTexture(c)
}

export function ParticleField() {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false })
    } catch {
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    renderer.setClearColor(0x000000, 0)
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 50)
    camera.position.z = 9

    const texture = dotTexture()
    const layers = [
      { count: 90, color: 0x00a8e8, size: 4.5, opacity: 0.28 },
      { count: 40, color: 0x0077c8, size: 3.0, opacity: 0.2 },
    ].map(({ count, color, size, opacity }) => {
      const positions = new Float32Array(count * 3)
      const speeds = new Float32Array(count)
      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 22
        positions[i * 3 + 1] = (Math.random() - 0.5) * 13
        positions[i * 3 + 2] = (Math.random() - 0.5) * 8
        speeds[i] = 0.002 + Math.random() * 0.006
      }
      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      const mat = new THREE.PointsMaterial({
        color,
        size,
        sizeAttenuation: false,
        map: texture,
        transparent: true,
        opacity,
        depthWrite: false,
      })
      const points = new THREE.Points(geo, mat)
      scene.add(points)
      return { points, positions, speeds, count, geo, mat }
    })

    const resize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight)
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
    }
    resize()
    window.addEventListener('resize', resize)

    const pointer = { x: 0, y: 0 }
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    let raf = 0
    let lastTick = 0
    const tick = (now = 0) => {
      raf = requestAnimationFrame(tick)
      if (document.hidden || now - lastTick < 32) return
      lastTick = now
      layers.forEach((l, li) => {
        for (let i = 0; i < l.count; i++) {
          l.positions[i * 3 + 1] += l.speeds[i]
          if (l.positions[i * 3 + 1] > 6.5) l.positions[i * 3 + 1] = -6.5
        }
        l.geo.attributes.position.needsUpdate = true
        l.points.rotation.y += (pointer.x * 0.06 * (li + 1) - l.points.rotation.y) * 0.03
        l.points.rotation.x += (pointer.y * 0.04 * (li + 1) - l.points.rotation.x) * 0.03
      })
      renderer.render(scene, camera)
    }
    tick()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      layers.forEach((l) => {
        l.geo.dispose()
        l.mat.dispose()
      })
      texture.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  )
}
