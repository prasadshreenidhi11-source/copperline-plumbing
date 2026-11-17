import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

// Soft studio lighting built from light panels, so nothing is fetched at runtime.
function Studio() {
  return (
    <Environment resolution={256}>
      <color attach="background" args={['#8f8a92']} />
      <Lightformer intensity={2.2} position={[0, 5, 2]} rotation-x={-Math.PI / 2} scale={[9, 5, 1]} />
      <Lightformer intensity={1.3} position={[-5, 2, 3]} rotation-y={Math.PI / 2.5} scale={[3, 4, 1]} />
      <Lightformer intensity={0.9} position={[5, 2, 3]} rotation-y={-Math.PI / 2.5} scale={[3, 4, 1]} />
      {/* dark panels give the chrome something to reflect */}
      <Lightformer color="#1b1e2c" intensity={1} position={[-2.2, 1, 5]} scale={[1.2, 6, 1]} />
      <Lightformer color="#1b1e2c" intensity={1} position={[2.6, 1, 5]} scale={[1.6, 6, 1]} />
    </Environment>
  )
}

function useTileTexture() {
  return useMemo(() => {
    const c = document.createElement('canvas')
    c.width = 1024
    c.height = 1024
    const g = c.getContext('2d')
    g.fillStyle = '#b9b2b6'
    g.fillRect(0, 0, 1024, 1024)
    const tw = 256
    const th = 128
    const gap = 6
    for (let row = 0; row < 8; row++) {
      const off = row % 2 ? tw / 2 : 0
      for (let col = -1; col < 5; col++) {
        const v = 244 + Math.round(Math.random() * 9)
        g.fillStyle = `rgb(${v}, ${v - 2}, ${v - 1})`
        g.beginPath()
        g.roundRect(col * tw + off + gap / 2, row * th + gap / 2, tw - gap, th - gap, 5)
        g.fill()
      }
    }
    const t = new THREE.CanvasTexture(c)
    t.wrapS = t.wrapT = THREE.RepeatWrapping
    t.repeat.set(3.2, 2)
    t.colorSpace = THREE.SRGBColorSpace
    t.anisotropy = 8
    return t
  }, [])
}

const chrome = { color: '#e3e7ec', metalness: 1, roughness: 0.12 }

function Tap() {
  return (
    <group position={[0, 0, -0.95]}>
      <mesh position={[0, 0.03, 0]}>
        <cylinderGeometry args={[0.11, 0.12, 0.06, 40]} />
        <meshStandardMaterial {...chrome} />
      </mesh>
      <mesh position={[0, 0.53, 0]}>
        <cylinderGeometry args={[0.05, 0.055, 0.96, 32]} />
        <meshStandardMaterial {...chrome} />
      </mesh>
      {/* arched spout */}
      <mesh position={[0, 1.0, 0.42]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.42, 0.045, 24, 64, Math.PI]} />
        <meshStandardMaterial {...chrome} />
      </mesh>
      <mesh position={[0, 0.94, 0.84]}>
        <cylinderGeometry args={[0.055, 0.055, 0.14, 32]} />
        <meshStandardMaterial {...chrome} />
      </mesh>
      {/* lever */}
      <mesh position={[0.17, 0.62, 0]} rotation={[0, 0, Math.PI / 2.3]}>
        <cylinderGeometry args={[0.026, 0.026, 0.3, 20]} />
        <meshStandardMaterial {...chrome} />
      </mesh>
      <mesh position={[0.06, 0.56, 0]}>
        <sphereGeometry args={[0.07, 24, 24]} />
        <meshStandardMaterial {...chrome} />
      </mesh>
    </group>
  )
}

function Water() {
  const stream = useRef()
  const ripple = useRef()
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (stream.current) stream.current.scale.x = stream.current.scale.z = 1 + Math.sin(t * 9) * 0.08
    if (ripple.current) {
      const k = (t * 0.7) % 1
      ripple.current.scale.setScalar(0.3 + k * 1.4)
      ripple.current.material.opacity = 0.5 * (1 - k)
    }
  })
  return (
    <group position={[0, 0, -0.11]}>
      <mesh ref={stream} position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.02, 0.016, 0.76, 16]} />
        <meshStandardMaterial color="#9fd0f5" transparent opacity={0.75} roughness={0.05} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.115, 0.1]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.52, 48]} />
        <meshStandardMaterial color="#cfe6f7" transparent opacity={0.55} roughness={0.05} metalness={0.3} />
      </mesh>
      <mesh ref={ripple} position={[0, 0.12, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.15, 0.17, 48]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.5} />
      </mesh>
    </group>
  )
}

function Basin() {
  const points = useMemo(
    () =>
      [
        [0, 0],
        [0.5, 0],
        [0.72, 0.1],
        [0.79, 0.34],
        [0.73, 0.35],
        [0.66, 0.15],
        [0.46, 0.07],
        [0, 0.07],
      ].map(([x, y]) => new THREE.Vector2(x, y)),
    []
  )
  return (
    <mesh>
      <latheGeometry args={[points, 72]} />
      <meshStandardMaterial color="#ffffff" roughness={0.12} metalness={0.02} side={THREE.DoubleSide} />
    </mesh>
  )
}

function Room() {
  const tiles = useTileTexture()
  const rig = useRef()
  useFrame(({ pointer, camera }, dt) => {
    const k = 1 - Math.pow(0.02, dt)
    camera.position.x += (0.4 + pointer.x * 0.35 - camera.position.x) * k
    camera.position.y += (1.15 + pointer.y * 0.15 - camera.position.y) * k
    camera.lookAt(0, 0.55, -0.4)
  })
  return (
    <group ref={rig}>
      {/* tiled wall */}
      <mesh position={[0, 2, -1.5]}>
        <planeGeometry args={[12, 6]} />
        <meshStandardMaterial map={tiles} roughness={0.28} metalness={0.02} />
      </mesh>
      {/* stone bench */}
      <RoundedBox args={[12, 0.3, 3]} radius={0.04} position={[0, -0.15, 0]}>
        <meshStandardMaterial color="#d8cbc1" roughness={0.6} />
      </RoundedBox>

      <Basin />
      <Tap />
      <Water />

      {/* folded towels */}
      <RoundedBox args={[0.95, 0.15, 0.62]} radius={0.06} position={[-1.75, 0.075, -0.35]} rotation={[0, 0.25, 0]}>
        <meshStandardMaterial color="#F5C518" roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[0.9, 0.14, 0.58]} radius={0.06} position={[-1.72, 0.22, -0.35]} rotation={[0, 0.18, 0]}>
        <meshStandardMaterial color="#fbf7f2" roughness={0.95} />
      </RoundedBox>

      {/* soap dispenser */}
      <group position={[1.55, 0, -0.5]}>
        <mesh position={[0, 0.26, 0]}>
          <cylinderGeometry args={[0.15, 0.15, 0.52, 40]} />
          <meshStandardMaterial color="#161B30" roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.58, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.14, 16]} />
          <meshStandardMaterial {...chrome} />
        </mesh>
        <mesh position={[0, 0.66, 0.07]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.022, 0.022, 0.2, 16]} />
          <meshStandardMaterial {...chrome} />
        </mesh>
      </group>

      <ContactShadows position={[0, 0.002, 0]} opacity={0.32} scale={9} blur={2.6} far={2} resolution={512} color="#3a3340" />
    </group>
  )
}

export function BathScene({ active = true }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.75]} camera={{ position: [0.4, 1.15, 4.3], fov: 32 }} gl={{ antialias: true }}>
      <ambientLight intensity={0.18} />
      <directionalLight position={[3.5, 5, 4]} intensity={1.1} />
      <Studio />
      <Room />
    </Canvas>
  )
}

function Elbow() {
  const ref = useRef()
  const spin = useRef(0)
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    // tumbles with the page scroll, eased, on top of a slow idle sway
    spin.current += (window.scrollY * 0.0026 - spin.current) * 0.08
    ref.current.rotation.y = Math.sin(t * 0.5) * 0.5 + 0.4 + spin.current
    ref.current.rotation.x = Math.sin(t * 0.37) * 0.18 + 0.15 + Math.sin(spin.current * 0.7) * 0.35
    ref.current.rotation.z = Math.sin(spin.current * 0.5) * 0.4
    ref.current.position.y = Math.sin(t * 0.9) * 0.08
  })
  const enamel = { color: '#F7C81E', roughness: 0.22, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.15 }
  return (
    <group ref={ref}>
      <group position={[-0.3, -0.3, 0]} rotation={[0, 0, 0]}>
        <mesh>
          <torusGeometry args={[0.6, 0.22, 32, 64, Math.PI / 2]} />
          <meshPhysicalMaterial {...enamel} />
        </mesh>
        {/* collars */}
        <mesh position={[0.6, -0.13, 0]}>
          <cylinderGeometry args={[0.27, 0.27, 0.26, 48]} />
          <meshPhysicalMaterial {...enamel} />
        </mesh>
        <mesh position={[-0.13, 0.6, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.27, 0.27, 0.26, 48]} />
          <meshPhysicalMaterial {...enamel} />
        </mesh>
        {/* hex nuts */}
        <mesh position={[0.6, -0.34, 0]}>
          <cylinderGeometry args={[0.33, 0.33, 0.18, 6]} />
          <meshStandardMaterial {...chrome} />
        </mesh>
        <mesh position={[-0.34, 0.6, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.33, 0.33, 0.18, 6]} />
          <meshStandardMaterial {...chrome} />
        </mesh>
      </group>
    </group>
  )
}

export function ElbowScene({ active = true }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.75]} camera={{ position: [0, 0, 4.2], fov: 32 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[2, 4, 5]} intensity={1.6} />
      <Environment resolution={128}>
        <Lightformer intensity={3} position={[0, 5, 2]} rotation-x={-Math.PI / 2} scale={[10, 6, 1]} />
        <Lightformer intensity={2} position={[-4, 1, 3]} rotation-y={Math.PI / 2.5} scale={[5, 4, 1]} />
        <Lightformer intensity={1.5} position={[4, 1, 3]} rotation-y={-Math.PI / 2.5} scale={[5, 4, 1]} />
        <Lightformer intensity={1.2} position={[0, 0, 6]} scale={[8, 8, 1]} />
        <Lightformer intensity={1} position={[0, -5, 0]} rotation-x={Math.PI / 2} scale={[8, 8, 1]} />
      </Environment>
      <Elbow />
    </Canvas>
  )
}

function PropLights() {
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[2, 4, 5]} intensity={1.6} />
      <Environment resolution={128}>
        <Lightformer intensity={3} position={[0, 5, 2]} rotation-x={-Math.PI / 2} scale={[10, 6, 1]} />
        <Lightformer intensity={2} position={[-4, 1, 3]} rotation-y={Math.PI / 2.5} scale={[5, 4, 1]} />
        <Lightformer intensity={1.5} position={[4, 1, 3]} rotation-y={-Math.PI / 2.5} scale={[5, 4, 1]} />
        <Lightformer intensity={1.2} position={[0, 0, 6]} scale={[8, 8, 1]} />
        <Lightformer intensity={1} position={[0, -5, 0]} rotation-x={Math.PI / 2} scale={[8, 8, 1]} />
      </Environment>
    </>
  )
}

// Yellow gate-valve hand wheel on a chrome stem.
function Valve() {
  const ref = useRef()
  const wheel = useRef()
  const spin = useRef(0)
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    spin.current += (window.scrollY * 0.004 - spin.current) * 0.08
    wheel.current.rotation.z = spin.current + t * 0.15
    ref.current.rotation.x = -0.55 + Math.sin(t * 0.5) * 0.08
    ref.current.rotation.y = 0.5 + Math.sin(t * 0.4) * 0.2
    ref.current.position.y = Math.sin(t * 0.8) * 0.06
  })
  const enamel = { color: '#F7C81E', roughness: 0.25, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.15 }
  const navy = { color: '#161B30', roughness: 0.35, metalness: 0.2 }
  return (
    <group ref={ref}>
      <group ref={wheel}>
        <mesh>
          <torusGeometry args={[0.78, 0.1, 24, 72]} />
          <meshPhysicalMaterial {...enamel} />
        </mesh>
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} rotation={[0, 0, (i * Math.PI * 2) / 5]} position={[Math.cos((i * Math.PI * 2) / 5 + Math.PI / 2) * 0.39, Math.sin((i * Math.PI * 2) / 5 + Math.PI / 2) * 0.39, 0]}>
            <cylinderGeometry args={[0.055, 0.055, 0.78, 16]} />
            <meshPhysicalMaterial {...enamel} />
          </mesh>
        ))}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.2, 0.2, 0.2, 32]} />
          <meshPhysicalMaterial {...enamel} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.12]}>
          <cylinderGeometry args={[0.1, 0.1, 0.1, 6]} />
          <meshStandardMaterial {...chrome} />
        </mesh>
      </group>
      {/* stem and body */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.42]}>
        <cylinderGeometry args={[0.07, 0.07, 0.7, 24]} />
        <meshStandardMaterial {...chrome} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.85]}>
        <cylinderGeometry args={[0.3, 0.36, 0.3, 6]} />
        <meshStandardMaterial {...navy} />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 2]} position={[0, 0, -1.08]}>
        <cylinderGeometry args={[0.26, 0.26, 1.5, 32]} />
        <meshStandardMaterial {...navy} />
      </mesh>
    </group>
  )
}

export function ValveScene({ active = true }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.75]} camera={{ position: [0, 0, 4.6], fov: 32 }} gl={{ antialias: true, alpha: true }}>
      <PropLights />
      <Valve />
    </Canvas>
  )
}

/* ---------- floating shower head that sprinkles ---------- */
const DROPS = 46
const SPRAY_DIR = new THREE.Vector3(-0.78, -0.62, 0)

function Shower() {
  const ref = useRef()
  const drops = useRef()
  const spin = useRef(0)
  const lastY = useRef(0)
  const flow = useRef(0.35)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const seeds = useMemo(
    () => Array.from({ length: DROPS }, (_, i) => ({ phase: i / DROPS, a: Math.random() * Math.PI * 2, r: Math.sqrt(Math.random()) * 0.4, speed: 0.75 + Math.random() * 0.5 })),
    []
  )
  const enamel = { color: '#F7C81E', roughness: 0.22, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.12 }

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    const sy = window.scrollY
    const vel = Math.min(Math.abs(sy - lastY.current) / 28, 1)
    lastY.current = sy
    flow.current += (Math.max(0.3, vel) - flow.current) * 0.06
    spin.current += (sy * 0.0012 - spin.current) * 0.08
    ref.current.rotation.z = Math.sin(spin.current) * 0.28 + Math.sin(t * 0.6) * 0.05
    ref.current.rotation.y = -0.35 + Math.sin(t * 0.45) * 0.18
    ref.current.position.y = 0.25 + Math.sin(t * 0.9) * 0.06

    seeds.forEach((d, i) => {
      const life = (t * 0.55 * d.speed + d.phase) % 1
      const on = d.phase < flow.current ? 1 : 0
      const spread = d.r * (0.9 + life * 1.3)
      dummy.position.set(
        -0.12 + SPRAY_DIR.x * (0.2 + life * 1.5) + Math.cos(d.a) * spread * 0.62,
        0.42 + SPRAY_DIR.y * (0.2 + life * 1.5) - life * life * 0.7 - Math.cos(d.a) * spread * 0.78,
        Math.sin(d.a) * spread
      )
      const sc = on * Math.sin(Math.min(life * 6, 1) * Math.PI * 0.5) * (1 - life * 0.75)
      dummy.scale.set(sc, sc * 1.7, sc)
      dummy.rotation.z = -0.7
      dummy.updateMatrix()
      drops.current.setMatrixAt(i, dummy.matrix)
    })
    drops.current.instanceMatrix.needsUpdate = true
  })

  return (
    <group ref={ref} position={[0.45, 0.25, 0]}>
      {/* handle */}
      <mesh position={[0.12, -0.55, 0]} rotation={[0, 0, 0.12]}>
        <capsuleGeometry args={[0.13, 1.25, 12, 32]} />
        <meshPhysicalMaterial {...enamel} />
      </mesh>
      <mesh position={[0.2, -1.27, 0]} rotation={[0, 0, 0.12]}>
        <cylinderGeometry args={[0.15, 0.15, 0.16, 32]} />
        <meshStandardMaterial {...chrome} />
      </mesh>
      <mesh position={[0.045, 0.1, 0]} rotation={[0, 0, 0.12]}>
        <cylinderGeometry args={[0.145, 0.145, 0.1, 32]} />
        <meshStandardMaterial {...chrome} />
      </mesh>
      {/* head, facing down and to the left */}
      <group position={[-0.12, 0.42, 0]} rotation={[0, 0, -0.9]}>
        <mesh position={[0, 0.16, 0]}>
          <sphereGeometry args={[0.3, 40, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshPhysicalMaterial {...enamel} />
        </mesh>
        <mesh position={[0, 0.03, 0]}>
          <cylinderGeometry args={[0.3, 0.56, 0.28, 56]} />
          <meshPhysicalMaterial {...enamel} />
        </mesh>
        <mesh position={[0, -0.13, 0]}>
          <cylinderGeometry args={[0.58, 0.58, 0.07, 56]} />
          <meshStandardMaterial {...chrome} />
        </mesh>
        <mesh position={[0, -0.172, 0]}>
          <cylinderGeometry args={[0.5, 0.5, 0.02, 56]} />
          <meshStandardMaterial color="#161B30" roughness={0.4} metalness={0.3} />
        </mesh>
      </group>
      <instancedMesh ref={drops} args={[null, null, DROPS]} frustumCulled={false}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshPhysicalMaterial color="#cdeaff" roughness={0.05} metalness={0} clearcoat={1} emissive="#9fd4ff" emissiveIntensity={0.25} />
      </instancedMesh>
    </group>
  )
}

export function ShowerScene({ active = true }) {
  return (
    <Canvas frameloop={active ? 'always' : 'never'} dpr={[1, 1.75]} camera={{ position: [0, 0, 5.4], fov: 32 }} gl={{ antialias: true, alpha: true }}>
      <PropLights />
      <Shower />
    </Canvas>
  )
}
