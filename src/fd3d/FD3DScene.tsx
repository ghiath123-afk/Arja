"use client";

import { useRef, Suspense } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { FD3DLighting } from "./FD3DLighting";
import { FD3DControls } from "./FD3DControls";
import { CapMesh } from "./meshes/CapMesh";
import { useCustomizerStore } from "@/store/useCustomizerStore";
import { GEOMETRY_REGISTRY } from "@/data/productGeometry";
import type { ProductType, ProductGeometryConfig, PatchData, AnchorZone } from "./types";

// ─── Product Mesh Router ───
// Renders the correct mesh component based on product type.
// Adding a new product = adding a new mesh component + geometry config.
function ProductMesh({
  type,
  color,
  patches,
  zones,
  onPatchClick,
}: {
  type: ProductType;
  color: string;
  patches: PatchData[];
  zones: AnchorZone[];
  onPatchClick: (id: string) => void;
}) {
  switch (type) {
    case "cap":
      return (
        <CapMesh
          color={color}
          patches={patches}
          zone={zones[0]}
          onPatchClick={onPatchClick}
        />
      );
    // Future product types:
    // case "hoodie": return <HoodieMesh ... />;
    // case "bag": return <BagMesh ... />;
    default:
      return null;
  }
}

// ─── FD3D Scene ───
// The core 3D scene. Reads directly from Zustand store.
// Re-renders only when relevant slices change (product color, patches, etc.)
export function FD3DScene() {
  const groupRef = useRef<THREE.Group>(null!);

  // Subscribe to specific store slices to minimize re-renders
  const activeProduct = useCustomizerStore((s) => s.activeProduct);
  const patches = useCustomizerStore((s) => s.patches);
  const autoRotate = useCustomizerStore((s) => s.autoRotate);
  const renderMode = useCustomizerStore((s) => s.renderMode);
  const removePatch = useCustomizerStore((s) => s.removePatch);

  const geometryConfig = GEOMETRY_REGISTRY[activeProduct.type];
  if (!geometryConfig) return null;

  const displayPatches = renderMode === "plain" ? [] : patches;

  return (
    <FD3DSceneInner
      groupRef={groupRef}
      autoRotate={autoRotate}
      geometryConfig={geometryConfig}
      productType={activeProduct.type}
      productColor={activeProduct.color}
      patches={displayPatches}
      onPatchClick={removePatch}
    />
  );
}

// Separated to keep hooks valid (no early returns before hooks)
function FD3DSceneInner({
  groupRef,
  autoRotate,
  geometryConfig,
  productType,
  productColor,
  patches,
  onPatchClick,
}: {
  groupRef: React.RefObject<THREE.Group>;
  autoRotate: boolean;
  geometryConfig: ProductGeometryConfig;
  productType: ProductType;
  productColor: string;
  patches: PatchData[];
  onPatchClick: (id: string) => void;
}) {
  useFrame((_, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.4;
    }
  });

  return (
    <>
      <FD3DLighting />
      <FD3DControls geometryConfig={geometryConfig as any} />

      <group ref={groupRef}>
        <Suspense fallback={null}>
          <ProductMesh
            type={productType}
            color={productColor}
            patches={patches}
            zones={geometryConfig.zones}
            onPatchClick={onPatchClick}
          />
        </Suspense>
      </group>
    </>
  );
}
