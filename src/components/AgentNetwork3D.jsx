import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Html, Line, OrbitControls } from '@react-three/drei'
import { Suspense, useMemo, useRef, useState } from 'react'

const agents = [
  ['Disease', '94%', '#ef4444'], ['Fertilizer', 'N-P-K', '#10b981'], ['Weather', '32°C', '#38bdf8'],
  ['Irrigation', '25mm', '#14b8a6'], ['Market', 'PKR/kg', '#f59e0b'], ['Yield', '4.2t/ha', '#8b5cf6'],
]

function Node({ position, name, detail, color, active, setActive }) {
  const ref = useRef()
  useFrame((state) => { if (ref.current) ref.current.scale.setScalar(active ? 1.18 + Math.sin(state.clock.elapsedTime * 4) * 0.05 : 1) })
  return (
    <group position={position} ref={ref} onPointerOver={() => setActive(name)} onPointerOut={() => setActive('')}
      onClick={() => setActive(active ? '' : name)}>
      <mesh><sphereGeometry args={[0.24,24,24]} /><meshStandardMaterial color={color} emissive={color} emissiveIntensity={active ? 1.2 : 0.45} /></mesh>
      {active && <Html distanceFactor={6} position={[0,0.42,0]} center><div className="node-label"><strong>{name}</strong><small>{detail}</small></div></Html>}
    </group>
  )
}

function Network({ active, setActive }) {
  const points = useMemo(() => agents.map((_, i) => { const a = i * Math.PI / 3; return [Math.cos(a) * 2.1, Math.sin(a) * 1.25, Math.sin(a * 2) * 0.35] }), [])
  const core = useRef()
  useFrame((state) => { if (core.current) core.current.rotation.y = state.clock.elapsedTime * 0.12 })
  return <>
    <group ref={core}>
      <mesh><icosahedronGeometry args={[0.48,2]} /><meshStandardMaterial color="#14532d" emissive="#14532d" emissiveIntensity={0.5} wireframe={false} /></mesh>
      {points.map((p,i) => <Line key={i} points={[[0,0,0],p]} color={agents[i][2]} lineWidth={1.4} transparent opacity={0.72} />)}
      {agents.map((agent,i) => <Node key={agent[0]} position={points[i]} name={agent[0]} detail={agent[1]} color={agent[2]} active={active === agent[0]} setActive={setActive} />)}
    </group>
  </>
}

export default function AgentNetwork3D() {
  const [active,setActive] = useState('')
  return <div className="network-3d"><Canvas camera={{position:[0,1.5,6],fov:42}} dpr={[1,1.5]}>
    <ambientLight intensity={1.3} /><directionalLight position={[4,6,5]} intensity={2} />
    <Suspense fallback={null}><Network active={active} setActive={setActive} /><Environment preset="forest" /></Suspense>
    <OrbitControls enablePan={false} enableZoom={false} autoRotate={!active} autoRotateSpeed={0.45} />
  </Canvas></div>
}
