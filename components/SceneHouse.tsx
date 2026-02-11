"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, RoundedBox } from "@react-three/drei";
import { Group, MathUtils, Vector3 } from "three";
import { useMemo, useRef } from "react";

type SceneHouseProps = {
  progress: number;
  reducedMotion: boolean;
};

const roomPoints = [
  new Vector3(0, 2.2, 10),
  new Vector3(7, 2, 8),
  new Vector3(14, 2, 6.7),
  new Vector3(21, 2.3, 8),
  new Vector3(28, 2, 7.5),
  new Vector3(35, 2.3, 8.5),
  new Vector3(42, 2.4, 10),
];

function CameraRig({ progress, reducedMotion }: SceneHouseProps) {
  useFrame(({ camera }) => {
    const targetIndex = Math.min(6, Math.round(progress * 6));
    const targetPos = reducedMotion ? roomPoints[0] : roomPoints[targetIndex];

    camera.position.lerp(targetPos, reducedMotion ? 0.12 : 0.08);
    const lookAhead = reducedMotion
      ? new Vector3(0, 1.5, 0)
      : new Vector3(targetPos.x, 1.5, targetPos.z - 8);
    camera.lookAt(lookAhead);
  });

  return null;
}

function HouseGeometry() {
  const group = useRef<Group>(null);
  const blocks = useMemo(() => Array.from({ length: 7 }, (_, i) => i), []);

  useFrame(({ clock }) => {
    if (!group.current) return;
    group.current.position.y = MathUtils.lerp(
      group.current.position.y,
      Math.sin(clock.elapsedTime * 0.4) * 0.08,
      0.03,
    );
  });

  return (
    <group ref={group} position={[-2, 0, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[21, -0.02, 0]} receiveShadow={false}>
        <planeGeometry args={[120, 40]} />
        <meshStandardMaterial color="#0c1224" metalness={0.1} roughness={0.95} />
      </mesh>

      {blocks.map((idx) => (
        <group key={idx} position={[idx * 7, 0, 0]}>
          <RoundedBox args={[4.6, 2.2, 4.4]} radius={0.22} smoothness={4} position={[0, 1.1, 0]}>
            <meshStandardMaterial color="#1e2a4e" metalness={0.25} roughness={0.5} />
          </RoundedBox>
          <RoundedBox args={[3.2, 1.5, 0.1]} radius={0.1} smoothness={4} position={[0, 1.3, 2.25]}>
            <meshStandardMaterial color="#5eead4" emissive="#0d9488" emissiveIntensity={0.35} />
          </RoundedBox>
          <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.18}>
            <mesh position={[0, 2.9, 0]}>
              <icosahedronGeometry args={[0.38, 0]} />
              <meshStandardMaterial color="#a5b4fc" emissive="#4f46e5" emissiveIntensity={0.6} />
            </mesh>
          </Float>
        </group>
      ))}
    </group>
  );
}

export function SceneHouse({ progress, reducedMotion }: SceneHouseProps) {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 2.2, 10], fov: 48 }}>
        <color attach="background" args={["#070b14"]} />
        <fog attach="fog" args={["#070b14", 14, 72]} />
        <ambientLight intensity={0.8} />
        <directionalLight intensity={0.6} position={[6, 10, 8]} />
        <pointLight intensity={0.4} position={[12, 4, 6]} color="#22d3ee" />
        <Environment preset="city" />

        <HouseGeometry />
        <CameraRig progress={progress} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
