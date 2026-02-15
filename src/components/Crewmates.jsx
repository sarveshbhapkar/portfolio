import { useRef, useMemo, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

// Official Among Us Colors
const CREWMATE_COLORS = [
    "#C51111", // Red
    "#132ED1", // Blue
    "#117F2D", // Green
    "#ED54BA", // Pink
    "#EF7D0D", // Orange
    "#F5F557", // Yellow
    "#D6E0F0", // White
    "#6B2FBB", // Purple
    "#38FEDC", // Cyan
    "#50EF39", // Lime
]

function Crewmate({ position, rotation, color }) {
    const group = useRef()
    const [hovered, setHover] = useState(false)
    const [active, setActive] = useState(false)

    // Random slight movement + Interactive rotation
    useFrame((state, delta) => {
        if (group.current) {
            // Base Rotation
            group.current.rotation.y += delta * (hovered ? 2 : 0.2)
            group.current.rotation.x += delta * (hovered ? 0.5 : 0.1)
            group.current.rotation.z += Math.sin(state.clock.elapsedTime) * 0.002

            // Float up when active (clicked)
            if (active) {
                group.current.position.y += delta * 1
            }
        }
    })

    // Material props for visibility
    const materialProps = {
        color: active ? "#ffffff" : color,
        roughness: 0.2,
        metalness: 0.1,
        emissive: color,
        emissiveIntensity: hovered ? 0.5 : 0.1
    }

    return (
        <Float
            speed={hovered ? 5 : 2}
            rotationIntensity={hovered ? 2 : 1}
            floatIntensity={hovered ? 2 : 1}
            position={position}
            rotation={rotation}
        >
            <group
                ref={group}
                scale={hovered ? 1.2 : 1} // Scale up on hover
                onClick={(e) => {
                    e.stopPropagation()
                    setActive(!active)
                }}
                onPointerOver={(e) => {
                    e.stopPropagation()
                    document.body.style.cursor = 'pointer'
                    setHover(true)
                }}
                onPointerOut={(e) => {
                    document.body.style.cursor = 'auto'
                    setHover(false)
                }}
            >
                <group scale={[0.8, 0.8, 0.8]}> {/* Increased base scale */}
                    {/* Main Body */}
                    <mesh position={[0, 0, 0]}>
                        <cylinderGeometry args={[0.5, 0.5, 1, 16]} />
                        <meshStandardMaterial {...materialProps} />
                    </mesh>
                    <mesh position={[0, 0.5, 0]}>
                        <sphereGeometry args={[0.5, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
                        <meshStandardMaterial {...materialProps} />
                    </mesh>
                    <mesh position={[0, -0.5, 0]}>
                        <sphereGeometry args={[0.5, 16, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
                        <meshStandardMaterial {...materialProps} />
                    </mesh>

                    {/* Visor */}
                    <mesh position={[0, 0.2, 0.35]} rotation={[0, 0, 0]}>
                        <capsuleGeometry args={[0.25, 0.3, 4, 8]} />
                        <meshStandardMaterial color="#71D4EC" roughness={0.1} metalness={0.9} emissive="#71D4EC" emissiveIntensity={0.2} />
                    </mesh>

                    {/* Backpack */}
                    <mesh position={[0, 0.1, -0.4]}>
                        <boxGeometry args={[0.4, 0.7, 0.25]} />
                        <meshStandardMaterial {...materialProps} />
                    </mesh>

                    {/* Legs */}
                    <mesh position={[-0.2, -0.7, 0]}>
                        <cylinderGeometry args={[0.15, 0.15, 0.4, 16]} />
                        <meshStandardMaterial {...materialProps} />
                    </mesh>
                    <mesh position={[-0.2, -0.9, 0]}>
                        <sphereGeometry args={[0.15, 16, 16]} />
                        <meshStandardMaterial {...materialProps} />
                    </mesh>

                    <mesh position={[0.2, -0.7, 0]}>
                        <cylinderGeometry args={[0.15, 0.15, 0.4, 16]} />
                        <meshStandardMaterial {...materialProps} />
                    </mesh>
                    <mesh position={[0.2, -0.9, 0]}>
                        <sphereGeometry args={[0.15, 16, 16]} />
                        <meshStandardMaterial {...materialProps} />
                    </mesh>
                </group>
            </group>
        </Float>
    )
}

export default function Crewmates({ count = 12 }) {
    // Generate random data
    const data = useMemo(() => {
        return new Array(count).fill().map(() => ({
            position: [
                (Math.random() - 0.5) * 14,
                (Math.random() - 0.5) * 14,
                (Math.random() - 0.5) * 6 // Kept them closer in Z-depth
            ],
            rotation: [Math.random() * Math.PI, Math.random() * Math.PI, 0],
            color: CREWMATE_COLORS[Math.floor(Math.random() * CREWMATE_COLORS.length)]
        }))
    }, [count])

    return (
        <>
            {data.map((props, i) => (
                <Crewmate key={i} {...props} />
            ))}
        </>
    )
}
