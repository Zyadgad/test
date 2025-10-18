import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, OrbitControls, PerspectiveCamera, RoundedBox } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import { Suspense, useMemo, useRef } from 'react'
import * as THREE from 'three'

function OrbitingIcon({ speed = 1, radius = 2.2, color = '#FF6A00', texture }) {
  const meshRef = useRef()
  const angleOffset = useMemo(() => Math.random() * Math.PI * 2, [])

  useFrame(({ clock }) => {
    if (meshRef.current) {
      const elapsed = clock.getElapsedTime()
      const angle = elapsed * speed + angleOffset
      meshRef.current.position.x = Math.cos(angle) * radius
      meshRef.current.position.z = Math.sin(angle) * radius
      meshRef.current.rotation.y = angle
      meshRef.current.rotation.x = Math.sin(angle * 1.4) * 0.2
    }
  })

  return (
    <group ref={meshRef}>
      <Float speed={2} rotationIntensity={1} floatIntensity={1.2}>
        <RoundedBox args={[0.7, 0.7, 0.15]} radius={0.25} smoothness={6}>
          <meshStandardMaterial color={'#141414'} roughness={0.2} metalness={0.6} envMapIntensity={0.8} />
        </RoundedBox>
        <mesh position={[0, 0, 0.09]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[0.68, 0.68]} />
          <meshStandardMaterial map={texture} transparent color={color} />
        </mesh>
      </Float>
    </group>
  )
}

function GlowingRing() {
  const ringRef = useRef()
  useFrame(({ clock }) => {
    if (ringRef.current) {
      const t = clock.getElapsedTime()
      ringRef.current.rotation.x = Math.sin(t * 0.4) * 0.1
      ringRef.current.rotation.z = Math.cos(t * 0.5) * 0.12
    }
  })

  return (
    <mesh ref={ringRef}>
      <torusGeometry args={[3.4, 0.05, 48, 160]} />
      <meshStandardMaterial color="#FF6A00" emissive="#FF6A00" emissiveIntensity={1.4} transparent opacity={0.18} />
    </mesh>
  )
}

function ParticleField() {
  const count = 400
  const positions = useMemo(() => {
    const posArray = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const radius = THREE.MathUtils.randFloat(2.2, 5.5)
      const angle = Math.random() * Math.PI * 2
      const height = THREE.MathUtils.randFloatSpread(1.6)
      posArray[i * 3] = Math.cos(angle) * radius
      posArray[i * 3 + 1] = height
      posArray[i * 3 + 2] = Math.sin(angle) * radius
    }
    return posArray
  }, [count])

  const speeds = useMemo(() => new Float32Array(count).map(() => THREE.MathUtils.randFloat(0.1, 0.6)), [count])

  const pointsRef = useRef()

  useFrame((state, delta) => {
    if (!pointsRef.current) return
    const positionsAttribute = pointsRef.current.geometry.attributes.position
    for (let i = 0; i < count; i++) {
      const idx = i * 3
      positionsAttribute.array[idx + 1] += delta * speeds[i]
      if (positionsAttribute.array[idx + 1] > 1.2) {
        positionsAttribute.array[idx + 1] = -1.2
      }
    }
    positionsAttribute.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.06} transparent opacity={0.5} color="#FF7B00" depthWrite={false} sizeAttenuation />
    </points>
  )
}

function LookAtRobot({ pointer }) {
  const rootRef = useRef()
  const headRef = useRef()
  const leftPupilRef = useRef()
  const rightPupilRef = useRef()
  const antennaRef = useRef()
  const smoothedPointer = useRef([0, 0])
  const lookTarget = useMemo(() => new THREE.Vector3(), [])

  useFrame((state) => {
    const [px, py] = pointer.current
    smoothedPointer.current[0] = THREE.MathUtils.lerp(smoothedPointer.current[0], px, 0.12)
    smoothedPointer.current[1] = THREE.MathUtils.lerp(smoothedPointer.current[1], py, 0.12)
    const [sx, sy] = smoothedPointer.current
    const time = state.clock.getElapsedTime()

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, sx * 0.55, 0.08)
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, sy * -0.15, 0.08)
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, Math.sin(time * 1.6) * 0.18, 0.08)
    }

    if (headRef.current) {
      lookTarget.set(sx * 2.4, 1.6 + sy * 1.5, -2.4)
      headRef.current.lookAt(lookTarget)
      headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, 0, 0.2)
    }

    const clampX = THREE.MathUtils.clamp(sx * 0.14, -0.16, 0.16)
    const clampY = THREE.MathUtils.clamp(sy * 0.14, -0.12, 0.12)

    if (leftPupilRef.current) {
      leftPupilRef.current.position.set(-0.28 + clampX, 0.08 + clampY, 0.18)
    }

    if (rightPupilRef.current) {
      rightPupilRef.current.position.set(0.28 + clampX, 0.08 + clampY, 0.18)
    }

    if (antennaRef.current) {
      antennaRef.current.rotation.z = Math.sin(time * 2.4) * 0.25
    }
  })

  return (
    <group ref={rootRef}>
      <Float speed={1.15} rotationIntensity={0.3} floatIntensity={0.55}>
        <group>
          <group ref={headRef} position={[0, 1.5, 0]}>
            <RoundedBox args={[1.4, 1.1, 1]} radius={0.35} smoothness={10}>
              <meshStandardMaterial color="#1a1a1a" roughness={0.25} metalness={0.9} envMapIntensity={1} />
            </RoundedBox>

            <mesh position={[0, 0.05, 0.48]}>
              <planeGeometry args={[1.2, 0.7]} />
              <meshStandardMaterial color="#0f0f0f" emissive="#FF6A00" emissiveIntensity={0.4} roughness={0.1} metalness={0.8} />
            </mesh>

            <group position={[0, 0.08, 0.5]}>
              <mesh position={[-0.28, 0.06, 0]} scale={[1, 1, 0.6]}>
                <sphereGeometry args={[0.2, 32, 32]} />
                <meshStandardMaterial color="#f4f4f4" metalness={0.1} roughness={0.6} />
              </mesh>
              <mesh position={[0.28, 0.06, 0]} scale={[1, 1, 0.6]}>
                <sphereGeometry args={[0.2, 32, 32]} />
                <meshStandardMaterial color="#f4f4f4" metalness={0.1} roughness={0.6} />
              </mesh>
              <mesh ref={leftPupilRef} position={[-0.28, 0.08, 0.18]} scale={[1, 1, 0.6]}>
                <sphereGeometry args={[0.1, 16, 16]} />
                <meshStandardMaterial color="#101010" emissive="#FFB347" emissiveIntensity={0.5} />
              </mesh>
              <mesh ref={rightPupilRef} position={[0.28, 0.08, 0.18]} scale={[1, 1, 0.6]}>
                <sphereGeometry args={[0.1, 16, 16]} />
                <meshStandardMaterial color="#101010" emissive="#FFB347" emissiveIntensity={0.5} />
              </mesh>
            </group>

            <group ref={antennaRef} position={[0, 0.72, 0]}>
              <mesh position={[0, 0.32, 0]}>
                <sphereGeometry args={[0.11, 16, 16]} />
                <meshStandardMaterial color="#FFB347" emissive="#FFB347" emissiveIntensity={1.2} />
              </mesh>
              <mesh>
                <cylinderGeometry args={[0.05, 0.05, 0.7, 16]} />
                <meshStandardMaterial color="#FF6A00" emissive="#FF6A00" emissiveIntensity={0.8} />
              </mesh>
            </group>

            <mesh position={[0, -0.75, 0]}>
              <cylinderGeometry args={[0.18, 0.26, 0.4, 24]} />
              <meshStandardMaterial color="#FF6A00" emissive="#FF6A00" emissiveIntensity={0.4} />
            </mesh>
          </group>

          <RoundedBox position={[0, 0.45, 0]} args={[1.6, 1.8, 1.1]} radius={0.4} smoothness={12}>
            <meshStandardMaterial color="#121212" metalness={0.85} roughness={0.28} envMapIntensity={1.2} />
          </RoundedBox>

          <mesh position={[0, 0.88, 0.56]}>
            <planeGeometry args={[0.9, 0.6]} />
            <meshStandardMaterial color="#0a0a0a" emissive="#FF6A00" emissiveIntensity={0.6} transparent opacity={0.92} />
          </mesh>

          <mesh position={[0, -0.35, 0]}>
            <cylinderGeometry args={[0.45, 0.58, 0.6, 32]} />
            <meshStandardMaterial color="#FF6A00" emissive="#FF6A00" emissiveIntensity={0.3} />
          </mesh>

          <group position={[-0.95, 0.3, 0]}>
            <Float speed={2} rotationIntensity={0.4} floatIntensity={0.4}>
              <RoundedBox args={[0.45, 1.2, 0.45]} radius={0.2} smoothness={8}>
                <meshStandardMaterial color="#1b1b1b" metalness={0.7} roughness={0.3} />
              </RoundedBox>
              <mesh position={[0, -0.8, 0]}>
                <sphereGeometry args={[0.24, 20, 20]} />
                <meshStandardMaterial color="#FF7B00" emissive="#FF7B00" emissiveIntensity={0.5} />
              </mesh>
            </Float>
          </group>

          <group position={[0.95, 0.3, 0]}>
            <Float speed={2} rotationIntensity={0.4} floatIntensity={0.4}>
              <RoundedBox args={[0.45, 1.2, 0.45]} radius={0.2} smoothness={8}>
                <meshStandardMaterial color="#1b1b1b" metalness={0.7} roughness={0.3} />
              </RoundedBox>
              <mesh position={[0, -0.8, 0]}>
                <sphereGeometry args={[0.24, 20, 20]} />
                <meshStandardMaterial color="#FF7B00" emissive="#FF7B00" emissiveIntensity={0.5} />
              </mesh>
            </Float>
          </group>

          <group position={[-0.5, -1.3, 0]}>
            <RoundedBox args={[0.5, 1.4, 0.6]} radius={0.2} smoothness={6}>
              <meshStandardMaterial color="#1a1a1a" metalness={0.75} roughness={0.32} />
            </RoundedBox>
            <mesh position={[0, -0.75, 0]}>
              <boxGeometry args={[0.55, 0.3, 0.8]} />
              <meshStandardMaterial color="#FF6A00" emissive="#FF6A00" emissiveIntensity={0.4} />
            </mesh>
          </group>

          <group position={[0.5, -1.3, 0]}>
            <RoundedBox args={[0.5, 1.4, 0.6]} radius={0.2} smoothness={6}>
              <meshStandardMaterial color="#1a1a1a" metalness={0.75} roughness={0.32} />
            </RoundedBox>
            <mesh position={[0, -0.75, 0]}>
              <boxGeometry args={[0.55, 0.3, 0.8]} />
              <meshStandardMaterial color="#FF6A00" emissive="#FF6A00" emissiveIntensity={0.4} />
            </mesh>
          </group>
        </group>
      </Float>
    </group>
  )
}

function HeroSceneContent({ textures, pointer }) {
  const cameraRef = useRef()
  const cameraGoal = useMemo(() => new THREE.Vector3(), [])
  const cameraFocus = useMemo(() => new THREE.Vector3(0, 0.9, 0), [])

  useFrame((state) => {
    if (!cameraRef.current) return
    const [px, py] = pointer.current

    cameraGoal.set(px * 1.1, 0.9 + py * 0.6, 6.4 + py * -0.7)
    cameraRef.current.position.lerp(cameraGoal, 0.07)
    cameraRef.current.lookAt(cameraFocus)
  })

  return (
    <group>
      <PerspectiveCamera ref={cameraRef} makeDefault position={[0, 0.9, 6.6]} fov={60} />

      <ambientLight intensity={0.4} />
      <spotLight position={[4, 8, 6]} angle={0.6} intensity={1.4} penumbra={0.6} castShadow color="#FF7B00" />
      <directionalLight position={[-4, 5, -4]} intensity={0.9} color="#67E8F9" />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.2, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#050505" roughness={0.9} metalness={0.1} />
      </mesh>

      <GlowingRing />
      <ParticleField />

      {textures.map((texture) => (
        <OrbitingIcon key={texture.id} texture={texture.map} speed={texture.speed} radius={texture.radius} />
      ))}

      <LookAtRobot pointer={pointer} />
    </group>
  )
}

function HeroScene({ textures }) {
  const pointer = useRef([0, 0])

  const updatePointerFromEvent = (clientX, clientY, target) => {
    const rect = target.getBoundingClientRect()
    const x = ((clientX - rect.left) / rect.width) * 2 - 1
    const y = ((clientY - rect.top) / rect.height) * 2 - 1
    pointer.current = [THREE.MathUtils.clamp(x, -1, 1), THREE.MathUtils.clamp(y, -1, 1)]
  }

  const handleMouseMove = (event) => {
    updatePointerFromEvent(event.clientX, event.clientY, event.currentTarget)
  }

  const handleTouchMove = (event) => {
    if (event.touches.length === 0) return
    const { clientX, clientY } = event.touches[0]
    updatePointerFromEvent(clientX, clientY, event.currentTarget)
  }

  const resetPointer = () => {
    pointer.current = [0, 0]
  }

  return (
    <div
      className="h-[520px] w-full overflow-hidden rounded-[32px] border border-white/5 bg-black/30"
      onMouseMove={handleMouseMove}
      onMouseLeave={resetPointer}
      onTouchMove={handleTouchMove}
      onTouchEnd={resetPointer}
    >
      <Canvas shadows dpr={[1, 2]}>
        <Suspense fallback={null}>
          <HeroSceneContent textures={textures} pointer={pointer} />
          <EffectComposer>
            <Bloom intensity={1.2} luminanceThreshold={0.4} luminanceSmoothing={0.35} mipmapBlur />
          </EffectComposer>
          <Environment preset="city" />
          <OrbitControls
            enablePan={false}
            enableZoom
            enableRotate
            minDistance={4.5}
            maxDistance={9}
            maxPolarAngle={Math.PI / 1.8}
            target={[0, 0.9, 0]}
            enableDamping
            dampingFactor={0.1}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}

export default HeroScene