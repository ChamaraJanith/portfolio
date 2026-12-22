import React, { Suspense, useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float } from "@react-three/drei";
import * as THREE from "three";

const atmosphereVertexShader = `
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const atmosphereFragmentShader = `
  varying vec3 vNormal;
  void main() {
    float intensity = pow(0.66 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.2);
    gl_FragColor = vec4(0.0, 0.94, 1.0, 1.0) * intensity * 1.15;
  }
`;

const TelemetryEarth = () => {
  const globeRef = useRef();
  const satRing1Ref = useRef();
  const satRing2Ref = useRef();

  const atmosphereMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: atmosphereVertexShader,
        fragmentShader: atmosphereFragmentShader,
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        transparent: true,
      }),
    []
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (globeRef.current) {
      globeRef.current.rotation.y = t * 0.14;
    }
    if (satRing1Ref.current) {
      satRing1Ref.current.rotation.z = t * 0.38;
    }
    if (satRing2Ref.current) {
      satRing2Ref.current.rotation.z = -t * 0.28;
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.18} floatIntensity={0.35}>
      <group scale={1.85}>
        {/* Fresnel Atmospheric Rim Glow */}
        <mesh scale={1.16} material={atmosphereMaterial}>
          <sphereGeometry args={[1, 48, 48]} />
        </mesh>

        {/* Rotating Globe Assembly */}
        <group ref={globeRef}>
          {/* Dark Obsidian Core */}
          <mesh>
            <sphereGeometry args={[0.98, 48, 48]} />
            <meshPhysicalMaterial
              color="#071124"
              roughness={0.38}
              metalness={0.75}
              clearcoat={0.6}
              clearcoatRoughness={0.25}
            />
          </mesh>

          {/* Geospatial Latitude/Longitude Lattice */}
          <mesh scale={1.006}>
            <sphereGeometry args={[1, 32, 24]} />
            <meshBasicMaterial color="#00F0FF" wireframe transparent opacity={0.22} />
          </mesh>

          {/* Secondary Emerald Telemetry Shell */}
          <mesh scale={1.015}>
            <icosahedronGeometry args={[1, 2]} />
            <meshBasicMaterial color="#10B981" wireframe transparent opacity={0.12} />
          </mesh>

          {/* Colombo, Sri Lanka Telemetry Beacon (6.9271° N, 79.8612° E) */}
          <mesh position={[0.17, 0.12, 0.98]}>
            <sphereGeometry args={[0.042, 16, 16]} />
            <meshBasicMaterial color="#00F0FF" />
          </mesh>
          <mesh position={[0.17, 0.12, 0.98]}>
            <ringGeometry args={[0.06, 0.085, 24]} />
            <meshBasicMaterial color="#10B981" side={THREE.DoubleSide} transparent opacity={0.85} />
          </mesh>
        </group>

        {/* Orbital Satellite Rings */}
        <group rotation={[0.45, 0.3, 0.2]}>
          <mesh ref={satRing1Ref}>
            <torusGeometry args={[1.38, 0.008, 12, 90]} />
            <meshBasicMaterial color="#00F0FF" transparent opacity={0.45} />
            <mesh position={[1.38, 0, 0]}>
              <sphereGeometry args={[0.032, 12, 12]} />
              <meshBasicMaterial color="#00F0FF" />
            </mesh>
          </mesh>
        </group>

        <group rotation={[-0.6, -0.25, 0.4]}>
          <mesh ref={satRing2Ref}>
            <torusGeometry args={[1.54, 0.006, 12, 90]} />
            <meshBasicMaterial color="#818CF8" transparent opacity={0.35} />
            <mesh position={[-1.54, 0, 0]}>
              <sphereGeometry args={[0.028, 12, 12]} />
              <meshBasicMaterial color="#F59E0B" />
            </mesh>
          </mesh>
        </group>
      </group>
    </Float>
  );
};

const EarthCanvas = () => {
  return (
    <Canvas
      frameloop="always"
      gl={{ preserveDrawingBuffer: true, antialias: true, alpha: true }}
      camera={{
        fov: 42,
        near: 0.1,
        far: 100,
        position: [0, 0.6, 5.4],
      }}
      dpr={[1, 1.5]}
    >
      <Suspense fallback={null}>
        <OrbitControls
          autoRotate
          autoRotateSpeed={0.6}
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI * 0.75}
          minPolarAngle={Math.PI * 0.25}
        />
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 4, 5]} intensity={1.8} color="#00F0FF" />
        <directionalLight position={[-4, -3, -4]} intensity={1.1} color="#818CF8" />
        <TelemetryEarth />
      </Suspense>
    </Canvas>
  );
};

export default EarthCanvas;
