"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { FD3DPatch } from "../FD3DPatch";
import type { PatchData } from "../types";
import { computePatchPositions } from "@/data/productGeometry";
import type { AnchorZone } from "../types";

type CapMeshProps = {
  color: string;
  patches: PatchData[];
  zone: AnchorZone;
  onPatchClick: (id: string) => void;
};

// Procedural baseball cap geometry.
// In production this would be replaced with a GLTF model per product,
// but the patch attachment system remains identical.
export function CapMesh({ color, patches, zone, onPatchClick }: CapMeshProps) {
  const capMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color,
        roughness: 0.8,
        metalness: 0.05,
      }),
    [color]
  );

  const darkMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#111111", roughness: 0.9 }),
    []
  );

  const brimMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color,
        roughness: 0.75,
        metalness: 0.0,
        side: THREE.DoubleSide,
      }),
    [color]
  );

  const brimGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-1.0, 0);
    shape.absarc(0, 0, 1.45, Math.PI, 0, true);
    shape.lineTo(1.0, 0);
    shape.lineTo(-1.0, 0);
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.07,
      bevelEnabled: true,
      bevelSize: 0.015,
      bevelThickness: 0.01,
      bevelSegments: 2,
    });
  }, []);

  // Compute world positions for patches in the front-panel zone
  const zonePatches = patches.filter((p) => p.zoneId === zone.id);
  const positions = useMemo(
    () => computePatchPositions(zone, zonePatches.length),
    [zone, zonePatches.length]
  );

  return (
    <group>
      {/* Crown dome */}
      <mesh material={capMat} castShadow>
        <sphereGeometry args={[1, 48, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
      </mesh>

      {/* Side band */}
      <mesh position={[0, -0.18, 0]} material={capMat} castShadow>
        <cylinderGeometry args={[1, 1.02, 0.38, 48, 1, true]} />
      </mesh>

      {/* Bottom rim */}
      <mesh position={[0, -0.38, 0]} material={darkMat} castShadow>
        <torusGeometry args={[1.01, 0.035, 8, 48]} />
      </mesh>

      {/* Top button */}
      <mesh position={[0, 1.04, 0]} material={darkMat}>
        <cylinderGeometry args={[0.07, 0.07, 0.06, 16]} />
      </mesh>

      {/* Front seam */}
      <mesh position={[0, 0.25, 0.99]}>
        <boxGeometry args={[0.03, 0.5, 0.01]} />
        <meshStandardMaterial
          color={color === "#F5F5F5" ? "#cccccc" : "#ffffff"}
          opacity={0.15}
          transparent
        />
      </mesh>

      {/* Brim */}
      <mesh
        geometry={brimGeo}
        position={[0, -0.38, 0]}
        rotation={[-Math.PI / 2 - 0.18, 0, 0]}
        material={brimMat}
        castShadow
      />

      {/* Back strap */}
      <mesh position={[0, -0.25, -0.99]}>
        <boxGeometry args={[0.35, 0.12, 0.04]} />
        <meshStandardMaterial color="#111111" roughness={0.9} />
      </mesh>
      <mesh position={[0, -0.25, -0.98]}>
        <boxGeometry args={[0.12, 0.04, 0.02]} />
        <meshStandardMaterial color="#888888" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Patches — dynamically positioned via anchor zone system */}
      {zonePatches.map((patch, i) => {
        const pos = positions[i];
        if (!pos) return null;
        return (
          <FD3DPatch
            key={patch.id}
            id={patch.id}
            letter={patch.letter}
            patchColor={patch.patchColor}
            textColor={patch.textColor}
            position={pos}
            onClick={onPatchClick}
          />
        );
      })}
    </group>
  );
}
