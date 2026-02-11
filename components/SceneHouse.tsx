"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, RoundedBox } from "@react-three/drei";
import { Group, MathUtils } from "three";
import { useMemo, useRef, type MutableRefObject } from "react";

export type Vec3State = {
  x: number;
  y: number;
  z: number;
};

type SceneHouseProps = {
  cameraPositionRef: MutableRefObject<Vec3State>;
  cameraTargetRef: MutableRefObject<Vec3State>;
  accentRef: MutableRefObject<{
    light: number;
    rotation: number;
  }>;
  isMobile: boolean;
};

function CameraRig({
  cameraPositionRef,
  cameraTargetRef,
}: Pick<SceneHouseProps, "cameraPositionRef" | "cameraTargetRef">) {
  useFrame(({ camera }) => {
    const cameraPosition = cameraPositionRef.current;
    const cameraTarget = cameraTargetRef.current;
    camera.position.set(cameraPosition.x, cameraPosition.y, cameraPosition.z);
    camera.lookAt(cameraTarget.x, cameraTarget.y, cameraTarget.z);
  });

  return null;
}

function HouseGeometry({ accentRef }: Pick<SceneHouseProps, "accentRef">) {
  const group = useRef<Group>(null);
  const blocks = useMemo(() => Array.from({ length: 7 }, (_, i) => i), []);

  useFrame(({ clock }) => {
    if (!group.current) return;
    group.current.position.y = MathUtils.lerp(
      group.current.position.y,
      Math.sin(clock.elapsedTime * 0.4) * 0.06,
      0.025,
    );
    group.current.rotation.y = MathUtils.lerp(group.current.rotation.y, accentRef.current.rotation, 0.06);
  });

  return (
    <group ref={group} position={[-2, 0, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[21, -0.02, 0]} receiveShadow={false}>
        <planeGeometry args={[120, 40]} />
        <meshStandardMaterial color="#0c1224" metalness={0.08} roughness={0.96} />
      </mesh>

      {blocks.map((idx) => (
        <group key={idx} position={[idx * 7, 0, 0]}>
          <RoundedBox args={[4.6, 2.2, 4.4]} radius={0.22} smoothness={4} position={[0, 1.1, 0]}>
            <meshStandardMaterial color="#1e2a4e" metalness={0.2} roughness={0.58} />
          </RoundedBox>
          <RoundedBox args={[3.2, 1.5, 0.1]} radius={0.1} smoothness={4} position={[0, 1.3, 2.25]}>
            <meshStandardMaterial color="#5eead4" emissive="#0d9488" emissiveIntensity={0.28} />
          </RoundedBox>
          <Float speed={1.1} rotationIntensity={0.06} floatIntensity={0.14}>
            <mesh position={[0, 2.9, 0]}>
              <icosahedronGeometry args={[0.34, 0]} />
              <meshStandardMaterial color="#a5b4fc" emissive="#4f46e5" emissiveIntensity={0.5} />
            </mesh>
          </Float>
        </group>
      ))}
    </group>
  );
}

function DynamicLights({ accentRef }: Pick<SceneHouseProps, "accentRef">) {
  useFrame(({ scene }) => {
    const [ambient, directional, point] = scene.children.filter(
      (child) => child.type === "AmbientLight" || child.type === "DirectionalLight" || child.type === "PointLight",
    );

    if (ambient && "intensity" in ambient) ambient.intensity = 0.65 + accentRef.current.light * 0.25;
    if (directional && "intensity" in directional) directional.intensity = 0.38 + accentRef.current.light * 0.3;
    if (point && "intensity" in point) point.intensity = 0.22 + accentRef.current.light * 0.28;
  });

  return null;
}

export function SceneHouse({ cameraPositionRef, cameraTargetRef, accentRef, isMobile }: SceneHouseProps) {
  return (
    <div className="absolute inset-0">
      <Canvas dpr={isMobile ? [0.8, 1.1] : [1, 1.5]} camera={{ position: [0, 2.2, 10], fov: 48 }}>
        <color attach="background" args={["#070b14"]} />
        <fog attach="fog" args={["#070b14", 14, 72]} />

        <ambientLight intensity={0.72} />
        <directionalLight intensity={0.5} position={[6, 10, 8]} castShadow={false} />
        <pointLight intensity={0.3} position={[12, 4, 6]} color="#22d3ee" />

        <Environment preset="city" />
        <HouseGeometry accentRef={accentRef} />
        <CameraRig cameraPositionRef={cameraPositionRef} cameraTargetRef={cameraTargetRef} />
        <DynamicLights accentRef={accentRef} />
      </Canvas>
    </div>
  );
}
