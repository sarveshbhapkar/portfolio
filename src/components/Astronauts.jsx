import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

function Astronaut({ position, rotation }) {
    const group = useRef()

    // Random slight movement for individual astronauts
    useFrame((state, delta) => {
        if (group.current) {
            group.current.rotation.y += delta * 0.1
            group.current.rotation.z += Math.sin(state.clock.elapsedTime) * 0.001
        }
    })

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5} position={position} rotation={rotation}>
            <group ref={group} scale={[0.5, 0.5, 0.5]}>
                {/* Head */}
                <mesh position={[0, 1.5, 0]}>
                    <sphereGeometry args={[0.6, 16, 16]} />
                    <meshStandardMaterial color="#00f3ff" roughness={0.2} metalness={0.9} emissive="#00f3ff" emissiveIntensity={0.2} wireframe />
                </mesh>

                {/* Body */}
                <mesh position={[0, 0.5, 0]}>
                    <boxGeometry args={[0.8, 1.2, 0.5]} />
                    <meshStandardMaterial color="#121212" roughness={0.4} metalness={0.6} />
                </mesh>

                {/* Arms */}
                <mesh position={[-0.6, 0.8, 0]} rotation={[0, 0, 0.2]}>
                    <cylinderGeometry args={[0.15, 0.15, 0.8]} />
                    <meshStandardMaterial color="#1a1a1a" />
                </mesh>
                <mesh position={[0.6, 0.8, 0]} rotation={[0, 0, -0.2]}>
                    <cylinderGeometry args={[0.15, 0.15, 0.8]} />
                    <meshStandardMaterial color="#1a1a1a" />
                </mesh>

                {/* Legs */}
                <mesh position={[-0.25, -0.6, 0]} rotation={[0, 0, -0.1]}>
                    <cylinderGeometry args={[0.18, 0.18, 0.9]} />
                    <meshStandardMaterial color="#1a1a1a" />
                </mesh>
                <mesh position={[0.25, -0.6, 0]} rotation={[0, 0, 0.1]}>
                    <cylinderGeometry args={[0.18, 0.18, 0.9]} />
                    <meshStandardMaterial color="#1a1a1a" />
                </mesh>

                {/* Backpack */}
                <mesh position={[0, 0.6, -0.4]}>
                    <boxGeometry args={[0.6, 0.8, 0.3]} />
                    <meshStandardMaterial color="#333" />
                </mesh>
            </group>
        </Float>
    )
}

export default function Astronauts({ count = 5 }) {
    const positions = useMemo(() => {
        const pos = []
        for (let i = 0; i < count; i++) {
            pos.push([
                (Math.random() - 0.5) * 15,
                (Math.random() - 0.5) * 15,
                (Math.random() - 0.5) * 10
            ])
        }
        return pos
    }, [count])

    // Generate random rotations once
    const rotations = useMemo(() => {
        const rot = []
        for (let i = 0; i < count; i++) {
            rot.push([Math.random() * Math.PI, Math.random() * Math.PI, 0])
        }
        return rot
    }, [count])

    return (
        <>
            {positions.map((pos, i) => (
                <Astronaut key={i} position={pos} rotation={rotations[i]} />
            ))}
        </>
    )
}
