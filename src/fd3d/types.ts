import * as THREE from "three";

// ─── Product Types ───
// FD3D supports multiple product geometries. Each product type defines
// its own anchor zone layout and mesh generation strategy.

export type ProductType = "cap" | "hoodie" | "bag" | "tee";

export type AnchorZone = {
  id: string;
  label: string;
  // Position on the 3D surface where patches can be placed
  position: THREE.Vector3;
  // Normal vector pointing outward from the surface at this anchor
  normal: THREE.Vector3;
  // Maximum number of patches this zone supports
  maxPatches: number;
  // Spacing between patches in this zone
  spacing: number;
};

export type ProductGeometryConfig = {
  type: ProductType;
  // Anchor zones define where patches can be placed on this product
  zones: AnchorZone[];
  // Camera defaults for this product type
  camera: {
    position: [number, number, number];
    fov: number;
    minDistance: number;
    maxDistance: number;
  };
};

// ─── Patch/Sticker Types ───

export type PatchData = {
  id: string;
  letter: string;
  patchColor: string;
  textColor: string;
  zoneId: string;
  // Index within the zone (determines position via zone spacing)
  slotIndex: number;
};

// ─── Rendering State ───

export type RenderMode = "plain" | "custom";

// ─── Cart Configuration ───
// Serializable snapshot of the current customization, ready for cart/checkout.

export type CartConfiguration = {
  productId: string;
  productType: ProductType;
  baseColor: string;
  patches: {
    letter: string;
    patchColor: string;
    textColor: string;
    zoneId: string;
    slotIndex: number;
  }[];
  totalPrice: number;
};

// ─── FD3D Scene Props ───

export type FD3DSceneProps = {
  autoRotate: boolean;
  onPatchClick: (patchId: string) => void;
};
