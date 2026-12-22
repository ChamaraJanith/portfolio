import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";

const OrbitalCore = () => {
  const outerRingRef = useRef();
  const innerRingRef = useRef();
  const gyroRingRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.28;
      outerRingRef.current.rotation.x = Math.sin(t * 0.4) * 0.25 + 0.6;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.y = -t * 0.45;
      innerRingRef.current.rotation.z = Math.cos(t * 0.35) * 0.4;
    }
    if (gyroRingRef.current) {
      gyroRingRef.current.rotation.x = t * 0.32;
      gyroRingRef.current.rotation.y = t * 0.22;
    }
  });

  return (
    <Float speed={2.2} rotationIntensity={0.35} floatIntensity={0.55}>
      <group>
        {/* Ultra-realistic obsidian metallic distorted core */}
        <mesh scale={1.15}>
          <icosahedronGeometry args={[1, 4]} />
          <MeshDistortMaterial
            color="#0b1b36"
            emissive="#00f0ff"
            emissiveIntensity={0.22}
            roughness={0.14}
            metalness={0.92}
            distort={0.32}
            speed={2.1}
          />
        </mesh>

        {/* Wireframe lattice envelope */}
        <mesh scale={1.36}>
          <icosahedronGeometry args={[1, 2]} />
          <meshBasicMaterial color="#00F0FF" wireframe transparent opacity={0.18} />
        </mesh>

        {/* Concentric Telemetry Rings */}
        <mesh ref={outerRingRef}>
          <torusGeometry args={[1.85, 0.014, 16, 100]} />
          <meshBasicMaterial color="#00F0FF" transparent opacity={0.55} />
        </mesh>

        <mesh ref={innerRingRef}>
          <torusGeometry args={[1.58, 0.01, 16, 100]} />
          <meshBasicMaterial color="#818CF8" transparent opacity={0.45} />
        </mesh>

        <mesh ref={gyroRingRef}>
          <torusGeometry args={[2.1, 0.008, 16, 100]} />
          <meshBasicMaterial color="#10B981" transparent opacity={0.35} />
        </mesh>

        <Sparkles count={45} scale={4.2} size={1.8} speed={0.4} color="#00F0FF" />
      </group>
    </Float>
  );
};

const HologramCanvas = () => {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.5], fov: 38 }}
      gl={{ alpha: true, antialias: true }}
      dpr={[1, 1.5]}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.45} />
        <directionalLight position={[5, 5, 5]} intensity={1.8} color="#00F0FF" />
        <directionalLight position={[-5, -3, -4]} intensity={1.2} color="#818CF8" />
        <pointLight position={[0, 2, 3]} intensity={1.5} color="#10B981" />
        <OrbitalCore />
      </Suspense>
    </Canvas>
  );
};

export default HologramCanvas;
