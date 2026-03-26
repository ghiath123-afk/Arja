"use client";

// Shared lighting rig for all FD3D scenes.
// Consistent across product types for brand-coherent rendering.
export function FD3DLighting() {
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 8, 5]} intensity={1.8} castShadow />
      <directionalLight position={[-4, 3, -3]} intensity={0.5} />
      <pointLight position={[0, 4, 4]} intensity={1.0} color="#c084fc" />
      <pointLight position={[2, 2, 3]} intensity={0.6} color="#FFD700" />
    </>
  );
}
