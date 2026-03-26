"use client";

import { Canvas } from "@react-three/fiber";
import { FD3DScene } from "./FD3DScene";
import { useCustomizerStore } from "@/store/useCustomizerStore";
import { GEOMETRY_REGISTRY } from "@/data/productGeometry";

// ─── FD3D Canvas ───
// Drop-in 3D viewer that reads its own state from the store.
// Mount this anywhere — homepage hero, product page, cart preview.
// All customization state is managed externally via Zustand.
export function FD3DCanvas({ className }: { className?: string }) {
  const productType = useCustomizerStore((s) => s.activeProduct.type);
  const config = GEOMETRY_REGISTRY[productType];
  const cameraConfig = config?.camera ?? {
    position: [0, 1.2, 5] as [number, number, number],
    fov: 45,
  };

  return (
    <div
      className={className}
      style={{
        background: "linear-gradient(145deg, #1e1b38 0%, #2d2060 100%)",
        border: "2px solid rgba(147,51,234,0.3)",
        borderRadius: "1.5rem",
        overflow: "hidden",
        height: 460,
      }}
    >
      <Canvas
        camera={{
          position: cameraConfig.position,
          fov: cameraConfig.fov,
        }}
        shadows
        gl={{ antialias: true }}
      >
        <FD3DScene />
      </Canvas>
    </div>
  );
}
