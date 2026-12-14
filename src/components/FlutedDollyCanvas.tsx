import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import type { LutMode } from '../data/portfolio'

interface FlutedDollyCanvasProps {
  zDepth: number
  lut: LutMode
}

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const FRAGMENT_SHADER = `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uZ;
  uniform vec3 uBgColor;
  uniform vec3 uAccentColor;
  uniform float uIsLight;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    vec2 uv = vUv;
    // Vertical fluted glass ribs
    float ribs = 38.0;
    float flute = sin(uv.x * ribs * 6.28318 + uMouse.x * 2.2);
    float fluteSharp = pow(abs(flute), 1.6) * sign(flute);

    // Subtle optical distortion across ribs
    vec2 refractedUv = uv + vec2(fluteSharp * 0.014, cos(uv.y * 5.0 + uTime * 0.25) * 0.004);

    // Soft studio key light passing behind fluted glass
    vec2 lightPos = vec2(0.5 + uMouse.x * 0.25, 0.45 - uMouse.y * 0.2);
    float dist = length((refractedUv - lightPos) * vec2(1.4, 1.0));
    float glow = exp(-dist * 2.6);

    // Secondary rim light driven by dolly Z-depth
    float rim = exp(-length(refractedUv - vec2(0.2 + sin(uZ * 0.35) * 0.2, 0.7)) * 3.5) * 0.5;

    // Specular ridge along each glass flute
    float ridge = smoothstep(0.86, 1.0, abs(flute)) * (0.045 + glow * 0.08);

    vec3 col = uBgColor;
    float lightStrength = uIsLight > 0.5 ? 0.14 : 0.22;
    col = mix(col, uAccentColor, (glow * 0.55 + rim) * lightStrength);
    col += (uIsLight > 0.5 ? -1.0 : 1.0) * ridge * 0.35;

    // Subtle optical vignette
    float vig = smoothstep(1.15, 0.25, length(uv - 0.5));
    col = mix(uBgColor * 0.92, col, vig);

    // Micro grain
    col += (hash(uv * 400.0 + fract(uTime)) - 0.5) * 0.018;

    gl_FragColor = vec4(col, 1.0);
  }
`

export function FlutedDollyCanvas({ zDepth, lut }: FlutedDollyCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const zRef = useRef(zDepth)
  const lutRef = useRef(lut)

  useEffect(() => {
    zRef.current = zDepth
  }, [zDepth])

  useEffect(() => {
    lutRef.current = lut
  }, [lut])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(
      52,
      window.innerWidth / window.innerHeight,
      0.1,
      100,
    )
    camera.position.set(0, 0, 4)

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)
    container.appendChild(renderer.domElement)

    // Background fluted glass shader plane
    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uZ: { value: 0 },
      uBgColor: { value: new THREE.Color('#08080a') },
      uAccentColor: { value: new THREE.Color('#ff5a1f') },
      uIsLight: { value: 0 },
    }

    const bgGeo = new THREE.PlaneGeometry(36, 22)
    const bgMat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      depthWrite: false,
    })
    const bgMesh = new THREE.Mesh(bgGeo, bgMat)
    bgMesh.position.z = -18
    scene.add(bgMesh)

    // 3D Z-depth optical aperture gates along the dolly corridor
    const gateGroup = new THREE.Group()
    const gateMat = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.08,
    })
    const gateGeometries: THREE.BufferGeometry[] = []
    const gateCount = 9
    for (let i = 0; i < gateCount; i++) {
      const w = 6.4
      const h = 2.68 // 2.39:1 anamorphic gate ratio
      const rect = new THREE.EdgesGeometry(new THREE.PlaneGeometry(w, h))
      gateGeometries.push(rect)
      const line = new THREE.LineSegments(rect, gateMat)
      line.position.z = -i * 2.8
      gateGroup.add(line)
    }
    scene.add(gateGroup)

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
    let rafId = 0

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const elapsed = clock.getElapsedTime()

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.06
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.06

      uniforms.uTime.value = elapsed
      uniforms.uMouse.value.set(currentMouse.x, currentMouse.y)
      uniforms.uZ.value = zRef.current

      // Update LUT colors smoothly
      const activeLut = lutRef.current
      if (activeLut === 'raw') {
        uniforms.uBgColor.value.lerp(new THREE.Color('#f2f0eb'), 0.08)
        uniforms.uAccentColor.value.lerp(new THREE.Color('#ff5a1f'), 0.08)
        uniforms.uIsLight.value = 1
        gateMat.color.set('#111113')
        gateMat.opacity = 0.07
      } else if (activeLut === 'noir') {
        uniforms.uBgColor.value.lerp(new THREE.Color('#050505'), 0.08)
        uniforms.uAccentColor.value.lerp(new THREE.Color('#ffffff'), 0.08)
        uniforms.uIsLight.value = 0
        gateMat.color.set('#ffffff')
        gateMat.opacity = 0.1
      } else {
        uniforms.uBgColor.value.lerp(new THREE.Color('#08080a'), 0.08)
        uniforms.uAccentColor.value.lerp(new THREE.Color('#ff5a1f'), 0.08)
        uniforms.uIsLight.value = 0
        gateMat.color.set('#ffffff')
        gateMat.opacity = 0.07
      }

      // Dolly camera forward along Z-axis with gentle mouse parallax
      camera.position.z = 4 - zRef.current * 1.8
      camera.position.x = currentMouse.x * 0.32
      camera.position.y = currentMouse.y * 0.2
      camera.lookAt(0, 0, camera.position.z - 8)

      bgMesh.position.z = camera.position.z - 22

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('resize', handleResize)
      bgGeo.dispose()
      bgMat.dispose()
      gateGeometries.forEach((g) => g.dispose())
      gateMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return <div ref={containerRef} className="pointer-events-none fixed inset-0 z-0" />
}
