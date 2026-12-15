import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, OrbitControls, Sparkles } from '@react-three/drei'
import { Suspense, useRef } from 'react'
import * as THREE from 'three'

function CropRow({ x, z, count = 7 }) {
  return Array.from({ length: count }).map((_, i) => (
    <group key={i} position={[x, 0.22, z - i * 0.28]}>
      <mesh position={[0, 0.12, 0]}><coneGeometry args={[0.09, 0.32, 5]} /><meshStandardMaterial color="#7cb342" /></mesh>
      <mesh position={[0.05, 0.07, 0]} rotation={[0, 0, 0.5]}><coneGeometry args={[0.07, 0.28, 5]} /><meshStandardMaterial color="#a8c46a" /></mesh>
    </group>
  ))
}

function Island() {
  const group = useRef()
  useFrame((state) => {
    if (group.current) group.current.rotation.y = state.pointer.x * 0.12 + Math.sin(state.clock.elapsedTime * 0.25) * 0.08
  })
  return (
    <Float speed={1.4} rotationIntensity={0.12} floatIntensity={0.25}>
      <group ref={group} rotation={[0.12, -0.35, 0]}>
        <mesh position={[0, -0.38, 0]} castShadow><cylinderGeometry args={[2.05, 1.55, 0.55, 8]} /><meshStandardMaterial color="#806a42" roughness={0.9} /></mesh>
        <mesh position={[0, -0.08, 0]} receiveShadow><cylinderGeometry args={[2.12, 2.05, 0.22, 8]} /><meshStandardMaterial color="#8bb85e" /></mesh>
        {[-1.05, -0.52, 0, 0.52, 1.05].map((x) => <CropRow key={x} x={x} z={1.25} />)}
        <mesh position={[1.45, 0.28, 0.25]} castShadow><cylinderGeometry args={[0.12, 0.12, 0.65, 10]} /><meshStandardMaterial color="#68755d" /></mesh>
        <mesh position={[1.45, 0.66, 0.25]}><sphereGeometry args={[0.22, 16, 16]} /><meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.5} /></mesh>
        {[[-1.55,0.8,-0.7], [0.2,1.15,-1], [1.25,0.95,-0.5]].map((p,i) => (
          <mesh key={i} position={p}><sphereGeometry args={[0.055,12,12]} /><meshBasicMaterial color="#f59e0b" /></mesh>
        ))}
      </group>
    </Float>
  )
}

export default function Hero3D() {
  return (
    <div className="hero-3d" aria-label="Interactive smart farmland visualization">
      <Canvas shadows camera={{ position: [4.4, 3.2, 5], fov: 38 }} dpr={[1, 1.6]} gl={{ antialias: true }}>
        <color attach="background" args={["#edf7ef"]} />
        <ambientLight intensity={1.15} />
        <directionalLight position={[5, 8, 5]} intensity={2.1} castShadow />
        <Suspense fallback={null}><Island /><Environment preset="sunset" /><Sparkles count={30} scale={[5,3,5]} size={1.5} speed={0.25} color="#f59e0b" /></Suspense>
        <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI / 1.7} />
      </Canvas>
      <div className="scene-status"><span /> AI field mesh active</div>
    </div>
  )
}
