import { useEffect, useRef, type MutableRefObject } from 'react'
import * as THREE from 'three'
import { PROJECTS, type LutMode } from '../data/portfolio'

interface OrbitalGlassCanvasProps {
  lut: LutMode
  hoveredIndex: number | null
  anchorRefs: MutableRefObject<(HTMLButtonElement | null)[]>
}

export function OrbitalGlassCanvas({
  lut,
  hoveredIndex,
  anchorRefs,
}: OrbitalGlassCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const lutRef = useRef(lut)
  const hoveredRef = useRef(hoveredIndex)

  useEffect(() => {
    lutRef.current = lut
  }, [lut])

  useEffect(() => {
    hoveredRef.current = hoveredIndex
  }, [hoveredIndex])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100,
    )
    camera.position.set(0, 0, 11)

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)
    container.appendChild(renderer.domElement)

    // Studio lighting for crisp glass refraction
    const ambient = new THREE.AmbientLight(0xffffff, 1.35)
    scene.add(ambient)

    const keyLight = new THREE.DirectionalLight(0xfff4ea, 2.4)
    keyLight.position.set(6, 7, 8)
    scene.add(keyLight)

    const rimLight = new THREE.PointLight(0xff5a1f, 3.2, 24)
    rimLight.position.set(-5, -3, 5)
    scene.add(rimLight)

    // Faint orbital ring guide
    const ringGeo = new THREE.RingGeometry(4.18, 4.2, 96)
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x111113,
      transparent: true,
      opacity: 0.08,
      side: THREE.DoubleSide,
    })
    const orbitRing = new THREE.Mesh(ringGeo, ringMat)
    orbitRing.rotation.x = 0.24
    scene.add(orbitRing)

    // 6 3D Refractive Glass Lenses
    const sphereGeo = new THREE.SphereGeometry(0.62, 48, 48)
    const innerGeo = new THREE.TorusGeometry(0.36, 0.012, 12, 48)
    const lenses: {
      group: THREE.Group
      glassMat: THREE.MeshPhysicalMaterial
      innerMat: THREE.MeshBasicMaterial
      baseAngle: number
    }[] = []

    PROJECTS.forEach((_, idx) => {
      const group = new THREE.Group()
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transmission: 0.9,
        opacity: 1,
        transparent: true,
        roughness: 0.06,
        ior: 1.52,
        thickness: 1.4,
        clearcoat: 1,
        clearcoatRoughness: 0.05,
      })
      const sphere = new THREE.Mesh(sphereGeo, glassMat)
      group.add(sphere)

      const innerMat = new THREE.MeshBasicMaterial({
        color: 0xff5a1f,
        transparent: true,
        opacity: 0.45,
      })
      const innerRing = new THREE.Mesh(innerGeo, innerMat)
      innerRing.rotation.x = Math.PI * 0.35
      group.add(innerRing)

      scene.add(group)
      lenses.push({
        group,
        glassMat,
        innerMat,
        baseAngle: (idx / PROJECTS.length) * Math.PI * 2 - Math.PI / 2,
      })
    })

    const targetMouse = { x: 0, y: 0 }
    const currentMouse = { x: 0, y: 0 }

    const handlePointerMove = (e: PointerEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1
      targetMouse.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('resize', handleResize)

    const clock = new THREE.Clock()
    const tempVec = new THREE.Vector3()
    let rafId = 0

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const t = clock.getElapsedTime()

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.05
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.05

      camera.position.x = currentMouse.x * 0.55
      camera.position.y = currentMouse.y * 0.35
      camera.lookAt(0, 0, 0)

      const isDark = lutRef.current !== 'raw'
      ringMat.color.set(isDark ? '#ffffff' : '#111113')
      ringMat.opacity = isDark ? 0.1 : 0.07

      const rx = window.innerWidth < 1024 ? 3.2 : 4.35
      const ry = window.innerWidth < 1024 ? 2.2 : 2.55

      lenses.forEach((lens, idx) => {
        const isHovered = hoveredRef.current === idx
        const speed = hoveredRef.current !== null ? 0.035 : 0.11
        const angle = lens.baseAngle + t * speed

        const x = Math.cos(angle) * rx
        const y = Math.sin(angle) * ry
        const z = Math.sin(angle) * 1.15

        lens.group.position.set(x, y, z)
        lens.group.rotation.y = t * 0.35 + idx
        lens.group.rotation.x = t * 0.2

        const targetScale = isHovered ? 1.28 : 1.0
        lens.group.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12)
        lens.innerMat.opacity = isHovered ? 0.95 : 0.38

        // Project 3D position to screen coordinates for the HTML lens reticle pill
        const el = anchorRefs.current[idx]
        if (el) {
          tempVec.copy(lens.group.position).project(camera)
          const sx = (tempVec.x * 0.5 + 0.5) * window.innerWidth
          const sy = (-tempVec.y * 0.5 + 0.5) * window.innerHeight
          el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%)`
        }
      })

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('resize', handleResize)
      ringGeo.dispose()
      ringMat.dispose()
      sphereGeo.dispose()
      innerGeo.dispose()
      lenses.forEach((l) => {
        l.glassMat.dispose()
        l.innerMat.dispose()
      })
      renderer.dispose()
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [anchorRefs])

  return <div ref={containerRef} className="pointer-events-none fixed inset-0 z-10" />
}
