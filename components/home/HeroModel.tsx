"use client";

import {
  ContactShadows,
  Environment,
  Float,
  MeshReflectorMaterial,
  Sparkles,
} from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

/**
 * A luxury rotating couture mannequin wearing a black & gold gown.
 * Slow rotation, HDR lighting, reflection floor, mouse-driven lighting.
 */
function CoutureMannequin() {
  const mannequinRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (mannequinRef.current) {
      mannequinRef.current.rotation.y += delta * 0.16;
    }
  });

  return (
    <group ref={mannequinRef} position={[0, -0.2, 0]}>
      {/* Head */}
      <mesh castShadow position={[0, 1.75, 0]}>
        <sphereGeometry args={[0.58, 48, 48]} />
        <meshPhysicalMaterial
          color="#d6c4a0"
          metalness={0.32}
          roughness={0.28}
          clearcoat={0.42}
        />
      </mesh>

      {/* Neck */}
      <mesh castShadow position={[0, 0.96, 0]}>
        <cylinderGeometry args={[0.22, 0.25, 0.45, 32]} />
        <meshStandardMaterial color="#c8b284" metalness={0.48} roughness={0.34} />
      </mesh>

      {/* Torso / gown body */}
      <mesh castShadow position={[0, -0.25, 0]}>
        <cylinderGeometry args={[0.72, 0.52, 2.1, 48]} />
        <meshPhysicalMaterial
          color="#11100e"
          metalness={0.42}
          roughness={0.2}
          clearcoat={0.72}
        />
      </mesh>

      {/* Skirt (large cone) */}
      <mesh castShadow position={[0, -1.68, 0]}>
        <coneGeometry args={[1.72, 2.1, 64]} />
        <meshPhysicalMaterial
          color="#18120a"
          metalness={0.52}
          roughness={0.2}
          clearcoat={0.82}
        />
      </mesh>

      {/* Gold shimmer overlay on skirt */}
      <mesh castShadow position={[0, -1.7, 0.04]} scale={[1.03, 1, 1.03]}>
        <coneGeometry args={[1.72, 2.08, 64]} />
        <meshPhysicalMaterial
          color="#d8ad32"
          metalness={0.85}
          roughness={0.2}
          clearcoat={0.95}
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Left arm */}
      <mesh castShadow position={[-0.98, 0.25, 0]} rotation={[0, 0, -0.3]}>
        <cylinderGeometry args={[0.16, 0.18, 1.95, 24]} />
        <meshStandardMaterial color="#c8b284" metalness={0.43} roughness={0.35} />
      </mesh>

      {/* Right arm */}
      <mesh castShadow position={[0.98, 0.25, 0]} rotation={[0, 0, 0.3]}>
        <cylinderGeometry args={[0.16, 0.18, 1.95, 24]} />
        <meshStandardMaterial color="#c8b284" metalness={0.43} roughness={0.35} />
      </mesh>

      {/* Gold belt ring */}
      <mesh position={[0, 0.48, 0.59]}>
        <torusGeometry args={[0.58, 0.06, 16, 64]} />
        <meshStandardMaterial
          color="#ffd700"
          emissive="#7a5100"
          emissiveIntensity={0.7}
          metalness={0.92}
          roughness={0.18}
        />
      </mesh>

      {/* Gold pendant */}
      <mesh position={[0, 0.45, 0.73]}>
        <sphereGeometry args={[0.1, 24, 24]} />
        <meshStandardMaterial
          color="#fff1b3"
          emissive="#ffd700"
          emissiveIntensity={1.8}
          metalness={0.7}
          roughness={0.18}
        />
      </mesh>
    </group>
  );
}

/**
 * Mouse-driven gold lighting — the "spotlight" follows cursor.
 */
function PointerLight() {
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    if (lightRef.current) {
      lightRef.current.position.x = THREE.MathUtils.lerp(
        lightRef.current.position.x,
        state.pointer.x * 3.5,
        0.05
      );
      lightRef.current.position.y = THREE.MathUtils.lerp(
        lightRef.current.position.y,
        2.5 + state.pointer.y * 1.5,
        0.05
      );
    }
  });

  return (
    <pointLight
      ref={lightRef}
      position={[2, 3, 4]}
      intensity={42}
      color="#ffd700"
      distance={12}
      decay={2}
    />
  );
}

function Scene() {
  return (
    <>
      <color attach="background" args={["#050505"]} />

{/* HDR environment lighting for premium reflections */}
      <Environment preset="studio" />
      <Environment frames={1} resolution={256} background={false}>

        <ambientLight intensity={0.6} color="#fff4d1" />
        <pointLight position={[0, 3, 0]} intensity={8} color="#ffd700" />
        <pointLight position={[-4, 1, 2]} intensity={6} color="#ffffff" />
        <pointLight position={[4, 1, -2]} intensity={6} color="#8c5dff" />
      </Environment>

      <ambientLight intensity={1.35} color="#fff4d1" />
      <directionalLight
        castShadow
        position={[-4, 6, 4]}
        intensity={4.2}
        color="#fff7df"
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-4, 1.5, 2]} intensity={20} color="#8c5dff" distance={9} />
      <PointerLight />

      <Float
        speed={1.2}
        rotationIntensity={0.12}
        floatIntensity={0.55}
        floatingRange={[-0.15, 0.15]}
      >
        <CoutureMannequin />
      </Float>

      {/* Reflection floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.72, 0]} receiveShadow>
        <planeGeometry args={[18, 18]} />
        <MeshReflectorMaterial
          blur={[280, 80]}
          resolution={512}
          mixBlur={0.9}
          mixStrength={16}
          roughness={0.82}
          depthScale={1.1}
          minDepthThreshold={0.35}
          maxDepthThreshold={1.4}
          color="#090909"
          metalness={0.55}
        />
      </mesh>

      <ContactShadows
        position={[0, -2.7, 0]}
        opacity={0.8}
        scale={8}
        blur={2.8}
        far={4.8}
        color="#000000"
      />

      {/* Luxury floating gold dust */}
      <Sparkles
        count={100}
        scale={[11, 7, 8]}
        size={1.8}
        speed={0.24}
        color="#ffd700"
        opacity={0.5}
      />
    </>
  );
}

export default function HeroModel() {
  return (
    <div
      className="h-[420px] w-full sm:h-[520px] lg:h-[640px]"
      role="img"
      aria-label="A rotating couture mannequin wearing a luxury black and gold gown"
    >
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0.15, 9], fov: 33 }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.28,
        }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
