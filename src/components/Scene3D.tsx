import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Float, MeshDistortMaterial, GradientTexture, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";

const Terrain = () => {
    const meshRef = useRef<THREE.Mesh>(null);

    // Animate the terrain slightly
    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.z = state.clock.getElapsedTime() * 0.05;
        }
    });

    return (
        <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
            <planeGeometry args={[100, 100, 50, 50]} />
            <MeshDistortMaterial
                color="#1F3D2B"
                speed={1}
                distort={0.4}
                radius={1}
            >
                <GradientTexture
                    stops={[0, 0.5, 1]}
                    colors={['#0E1626', '#1F3D2B', '#2B2E34']}
                    size={1024}
                />
            </MeshDistortMaterial>
        </mesh>
    );
};

const FloatingMotif = ({ position, color }: { position: [number, number, number], color: string }) => {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.5;
            meshRef.current.position.y += Math.sin(state.clock.getElapsedTime() + position[0]) * 0.002;
        }
    });

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
            <mesh ref={meshRef} position={position}>
                <octahedronGeometry args={[0.5, 0]} />
                <meshStandardMaterial color={color} wireframe />
            </mesh>
        </Float>
    );
};

const Scene3D = () => {
    return (
        <div className="absolute inset-0 z-0">
            <Canvas shadows dpr={[1, 2]}>
                <PerspectiveCamera makeDefault position={[0, 5, 20]} fov={50} />

                <color attach="background" args={["#0E1626"]} />
                <fog attach="fog" args={["#0E1626", 10, 50]} />

                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} color="#D4A017" />
                <spotLight position={[-10, 20, 10]} angle={0.15} penumbra={1} intensity={2} color="#B65C3A" />

                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

                <Terrain />

                {/* Floating Abstract Motifs */}
                <FloatingMotif position={[-5, 2, 5]} color="#D4A017" />
                <FloatingMotif position={[6, 4, -2]} color="#B65C3A" />
                <FloatingMotif position={[2, 6, 8]} color="#F5F7F6" />

                {/* Dynamic Light for mouse follow effect could be added here */}
            </Canvas>
        </div>
    );
};

export default Scene3D;
