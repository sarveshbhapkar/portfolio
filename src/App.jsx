import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import Scene from './components/Scene'
import Interface from './components/Interface'
import Loader from './components/Loader'

export default function App() {
  return (
    <div className="relative w-full h-screen bg-void-dark overflow-hidden">
      <Suspense fallback={<Loader />}>
        <Interface />
        <Canvas
          camera={{ position: [0, 0, 5], fov: 45 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: false }}
        >
          <color attach="background" args={['#050505']} />
          <Scene />
        </Canvas>
      </Suspense>
    </div>
  )
}
