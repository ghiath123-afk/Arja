"use client";

import { OrbitControls } from "@react-three/drei";
import type { ProductGeometryConfig } from "./types";

type FD3DControlsProps = {
  geometryConfig: ProductGeometryConfig;
};

// Orbit controls configured per product type's camera constraints
export function FD3DControls({ geometryConfig }: FD3DControlsProps) {
  const { minDistance, maxDistance } = geometryConfig.camera;
  return (
    <OrbitControls
      enablePan={false}
      minDistance={minDistance}
      maxDistance={maxDistance}
      enableDamping
      dampingFactor={0.05}
    />
  );
}
