import { Suspense } from 'react'
import { PresentationControls } from '@react-three/drei'
import Particles from './Particles'
import Crewmates from './Crewmates'

export default function Scene() {
    return (
        <>
            <ambientLight intensity={0.1} />
            <spotLight
                position={[10, 10, 10]}
                angle={0.15}
                penumbra={1}
                intensity={1}
                castShadow
            />
            <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00f3ff" />

            <PresentationControls
                global
                config={{ mass: 2, tension: 500 }}
                snap={{ mass: 4, tension: 1500 }}
                rotation={[0, 0.3, 0]}
                polar={[-Math.PI / 3, Math.PI / 3]}
                azimuth={[-Math.PI / 1.4, Math.PI / 2]}
            >
                <Crewmates count={8} />
            </PresentationControls>

            <Particles />
        </>
    )
}
