import * as THREE from "three";
import type { ProductGeometryConfig, AnchorZone } from "@/fd3d/types";

// ─── Cap Geometry Configuration ───
// The cap has one primary zone: "front-panel"
// Patches are arranged horizontally across the front crown.
// Position is calculated relative to the sphere surface (r=1.0).

const CAP_FRONT_ZONE: AnchorZone = {
  id: "front-panel",
  label: "Front Panel",
  // Center of the front panel on the crown sphere
  position: new THREE.Vector3(0, 0.22, 1.01),
  // Normal pointing outward from sphere center at the front
  normal: new THREE.Vector3(0, 0, 1).normalize(),
  maxPatches: 5,
  spacing: 0.32,
};

export const CAP_GEOMETRY: ProductGeometryConfig = {
  type: "cap",
  zones: [CAP_FRONT_ZONE],
  camera: {
    position: [0, 1.2, 5],
    fov: 45,
    minDistance: 3,
    maxDistance: 7,
  },
};

// ─── Hoodie Geometry Configuration (future) ───

const HOODIE_CHEST_ZONE: AnchorZone = {
  id: "chest",
  label: "Chest",
  position: new THREE.Vector3(0, 0.3, 0.52),
  normal: new THREE.Vector3(0, 0, 1).normalize(),
  maxPatches: 4,
  spacing: 0.35,
};

const HOODIE_BACK_ZONE: AnchorZone = {
  id: "back",
  label: "Back",
  position: new THREE.Vector3(0, 0.3, -0.52),
  normal: new THREE.Vector3(0, 0, -1).normalize(),
  maxPatches: 4,
  spacing: 0.35,
};

export const HOODIE_GEOMETRY: ProductGeometryConfig = {
  type: "hoodie",
  zones: [HOODIE_CHEST_ZONE, HOODIE_BACK_ZONE],
  camera: {
    position: [0, 0.5, 3.5],
    fov: 50,
    minDistance: 2,
    maxDistance: 6,
  },
};

// ─── Registry ───
// Maps product types to their geometry configs.
// Adding a new product type = adding a new config + mesh component.

export const GEOMETRY_REGISTRY: Record<string, ProductGeometryConfig> = {
  cap: CAP_GEOMETRY,
  hoodie: HOODIE_GEOMETRY,
};

// ─── Anchor Position Calculator ───
// Given a zone and the number of patches in it, computes world positions
// for each patch. This is the core of the snapping system.

export function computePatchPositions(
  zone: AnchorZone,
  patchCount: number
): [number, number, number][] {
  if (patchCount === 0) return [];

  const positions: [number, number, number][] = [];
  const startX = -((patchCount - 1) / 2) * zone.spacing;

  for (let i = 0; i < patchCount; i++) {
    const x = startX + i * zone.spacing;
    const baseY = zone.position.y;
    const baseZ = zone.position.z;

    // For spherical surfaces (cap), project x offset onto the sphere
    // to keep patches flush against the curved surface.
    if (zone.id === "front-panel") {
      const r = baseZ; // radius at this point
      const z = Math.sqrt(Math.max(0, r * r - x * x - baseY * baseY));
      positions.push([x, baseY, z]);
    } else {
      // Flat surface placement (hoodie chest, bag, etc.)
      positions.push([
        zone.position.x + x,
        baseY,
        zone.position.z,
      ]);
    }
  }

  return positions;
}
