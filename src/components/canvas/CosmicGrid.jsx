import { useRef, Suspense, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Preload, Float } from "@react-three/drei";
import * as THREE from "three";

const scrollState = {
  progress: 0,
  velocity: 0,
  lastY: 0,
};

const ScrollTracker = () => {
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollState.velocity = THREE.MathUtils.clamp((y - scrollState.lastY) * 0.015, -1.5, 1.5);
      scrollState.lastY = y;
      scrollState.progress = THREE.MathUtils.clamp(y / maxScroll, 0, 1);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return null;
};

const ParticleField = ({ color, size, count, speed, spread = 20 }) => {
  const pointsRef = useRef();

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * spread;
      pos[i * 3 + 1] = (Math.random() - 0.5) * spread;
      pos[i * 3 + 2] = (Math.random() - 0.5) * spread;
    }
    return pos;
  }, [count, spread]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    // Bidirectional scroll-linked rotation & subtle warp
    const scrollBoost = scrollState.progress * 1.4;
    pointsRef.current.rotation.y = THREE.MathUtils.lerp(
      pointsRef.current.rotation.y,
      t * speed + scrollBoost + state.pointer.x * 0.1,
      0.06
    );
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      Math.sin(t * 0.08) * 0.12 + scrollState.progress * 0.55 + state.pointer.y * 0.06,
      0.06
    );
    // Decay scroll velocity smoothly
    scrollState.velocity = THREE.MathUtils.lerp(scrollState.velocity, 0, Math.min(1, delta * 4));
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color={color}
        size={size}
        sizeAttenuation
        depthWrite={false}
        opacity={0.82}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
};

const CameraRig = () => {
  useFrame((state) => {
    // Scroll down flies forward (z: 8.2 -> 3.6); scroll up pulls smoothly back
    const targetZ = 8.2 - scrollState.progress * 4.4;
    const targetY = -scrollState.progress * 1.4 + state.pointer.y * 0.35;
    const targetX = state.pointer.x * 0.5;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.045);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.045);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, 0.05);
    state.camera.lookAt(0, -scrollState.progress * 0.6, 0);
  });
  return null;
};

const StructuralMesh = () => {
  const groupRef = useRef();

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      t * 0.05 + scrollState.progress * 1.8,
      0.05
    );
    groupRef.current.rotation.z = Math.cos(t * 0.12) * 0.15 + scrollState.progress * 0.4;
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <sphereGeometry args={[9.5, 36, 36]} />
        <meshBasicMaterial color="#00F0FF" wireframe transparent opacity={0.04} />
      </mesh>
      <Float speed={1.5} rotationIntensity={0.6} floatIntensity={0.6}>
        <mesh position={[0, 0, -2.5]}>
          <icosahedronGeometry args={[5.4, 1]} />
          <meshBasicMaterial color="#3B82F6" wireframe transparent opacity={0.035} />
        </mesh>
      </Float>
    </group>
  );
};

const CosmicGridCanvas = () => {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -1,
        pointerEvents: "none",
        background:
          "radial-gradient(ellipse 80% 55% at 50% -10%, rgba(0, 240, 255, 0.1) 0%, rgba(59, 130, 246, 0.045) 38%, #04070f 76%)",
      }}
    >
      <ScrollTracker />
      <Canvas camera={{ position: [0, 0, 8.2], fov: 58 }} dpr={[1, 1.5]}>
        <Suspense fallback={null}>
          <CameraRig />
          <ambientLight intensity={0.4} />
          <ParticleField color="#00F0FF" size={0.017} count={2600} speed={0.025} spread={20} />
          <ParticleField color="#3B82F6" size={0.014} count={1400} speed={-0.018} spread={18} />
          <ParticleField color="#10B981" size={0.012} count={900} speed={0.014} spread={16} />
          <StructuralMesh />
        </Suspense>
        <Preload all />
      </Canvas>
    </div>
  );
};

export default CosmicGridCanvas;
