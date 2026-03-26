"use client";

import { useRef, useState, memo } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";

type FD3DPatchProps = {
  id: string;
  letter: string;
  patchColor: string;
  textColor: string;
  position: [number, number, number];
  onClick: (id: string) => void;
};

// Individual patch mesh rendered on the 3D product surface.
// Memoized — only re-renders when its own props change, not on every frame.
function FD3DPatchInner({
  id,
  letter,
  patchColor,
  textColor,
  position,
  onClick,
}: FD3DPatchProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(() => {
    if (!meshRef.current) return;
    // Smooth scale interpolation on hover
    const target = hovered ? 1.15 : 1.0;
    meshRef.current.scale.lerp(
      new THREE.Vector3(target, target, target),
      0.15
    );
  });

  return (
    <group position={position} onClick={() => onClick(id)}>
      {/* Patch body */}
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={[0.28, 0.28, 0.04]} />
        <meshStandardMaterial
          color={patchColor}
          roughness={0.5}
          metalness={0.1}
        />
      </mesh>

      {/* Subtle border */}
      <mesh position={[0, 0, 0.001]}>
        <boxGeometry args={[0.3, 0.3, 0.02]} />
        <meshStandardMaterial
          color={textColor}
          roughness={0.7}
          opacity={0.3}
          transparent
        />
      </mesh>

      {/* Letter glyph */}
      <Text
        position={[0, 0, 0.025]}
        fontSize={0.18}
        color={textColor}
        font={undefined}
        anchorX="center"
        anchorY="middle"
        fontWeight={900}
      >
        {letter}
      </Text>
    </group>
  );
}

export const FD3DPatch = memo(FD3DPatchInner);
