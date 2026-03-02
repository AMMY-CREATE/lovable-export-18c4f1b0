import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Float as DreiFloat } from "@react-three/drei";
import * as THREE from "three";

const SpiritParticle = ({ position, color }: { position: [number, number, number], color: string }) => {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.position.y += Math.sin(state.clock.getElapsedTime() + position[0]) * 0.005;
            meshRef.current.position.x += Math.cos(state.clock.getElapsedTime() + position[1]) * 0.005;
        }
    });

    return (
        <mesh ref={meshRef} position={position}>
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshBasicMaterial color={color} transparent opacity={0.6} />
        </mesh>
    );
};

const FloatingElements = () => {
    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-40">
            <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
                <ambientLight intensity={0.5} />

                {/* Abstract Tribal Geometric Shapes */}
                <DreiFloat speed={1.5} rotationIntensity={2} floatIntensity={2}>
                    <mesh position={[-8, 4, 0]} rotation={[Math.PI / 4, 0, 0]}>
                        <torusGeometry args={[1, 0.02, 16, 100]} />
                        <meshBasicMaterial color="#D4A017" wireframe />
                    </mesh>
                </DreiFloat>

                <DreiFloat speed={2} rotationIntensity={1} floatIntensity={3}>
                    <mesh position={[7, -5, -2]} rotation={[0, Math.PI / 4, 0]}>
                        <boxGeometry args={[1.5, 1.5, 1.5]} />
                        <meshBasicMaterial color="#B65C3A" wireframe />
                    </mesh>
                </DreiFloat>

                {/* Spirit Particles */}
                {Array.from({ length: 20 }).map((_, i) => (
                    <SpiritParticle
                        key={i}
                        position={[
                            (Math.random() - 0.5) * 20,
                            (Math.random() - 0.5) * 20,
                            (Math.random() - 0.5) * 10
                        ]}
                        color={i % 2 === 0 ? "#F5F7F6" : "#1F3D2B"}
                    />
                ))}
            </Canvas>
        </div>
    );
};

export default FloatingElements;
