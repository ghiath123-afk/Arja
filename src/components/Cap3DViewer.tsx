"use client";

import { useRef, useState, useMemo, useCallback, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Text } from "@react-three/drei";
import * as THREE from "three";

/* ─── Constants ─── */
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const CAP_COLORS = [
  { label: "White", value: "#F5F5F5", accent: "#6B21A8" },
  { label: "Black", value: "#1a1a1a", accent: "#FFD700" },
  { label: "Navy", value: "#1a2a4a", accent: "#FFD700" },
  { label: "Purple", value: "#6B21A8", accent: "#FFD700" },
  { label: "Yellow", value: "#FFD700", accent: "#1a1a1a" },
  { label: "Gray", value: "#888888", accent: "#FFD700" },
];
const PATCH_BG_COLORS = [
  "#FFD700", "#6B21A8", "#F5F5F5", "#1a1a1a",
  "#dc2626", "#2563eb", "#16a34a", "#f97316",
];
const MAX_PATCHES = 5;

/* ─── Letter Patch Component ─── */
function LetterPatch({
  letter,
  patchColor,
  textColor,
  position,
  onClick,
}: {
  letter: string;
  patchColor: string;
  textColor: string;
  position: [number, number, number];
  onClick: () => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.scale.setScalar(hovered ? 1.15 : 1.0);
    }
  });

  return (
    <group position={position} onClick={onClick}>
      {/* Patch backing */}
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={[0.28, 0.28, 0.04]} />
        <meshStandardMaterial color={patchColor} roughness={0.5} metalness={0.1} />
      </mesh>
      {/* Patch border */}
      <mesh position={[0, 0, 0.001]}>
        <boxGeometry args={[0.3, 0.3, 0.02]} />
        <meshStandardMaterial color={textColor} roughness={0.7} opacity={0.3} transparent />
      </mesh>
      {/* Letter */}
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

/* ─── Baseball Cap Mesh ─── */
function BaseballCap({
  capColor,
  patches,
  onPatchClick,
}: {
  capColor: string;
  patches: { letter: string; patchColor: string; textColor: string }[];
  onPatchClick: (i: number) => void;
}) {
  const capMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: capColor, roughness: 0.8, metalness: 0.05 }),
    [capColor]
  );
  const darkMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#111111", roughness: 0.9 }),
    []
  );
  const brimMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: capColor,
        roughness: 0.75,
        metalness: 0.0,
        side: THREE.DoubleSide,
      }),
    [capColor]
  );

  // Brim geometry: front half-disc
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

  // Compute patch positions on cap front
  const patchPositions = useMemo<[number, number, number][]>(() => {
    const n = patches.length;
    if (n === 0) return [];
    const spacing = 0.32;
    const startX = -((n - 1) / 2) * spacing;
    return patches.map((_, i) => {
      const x = startX + i * spacing;
      const y = 0.22;
      const r = 1.01;
      const z = Math.sqrt(Math.max(0, r * r - x * x - y * y));
      return [x, y, z];
    });
  }, [patches]);

  return (
    <group>
      {/* Crown (dome) */}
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

      {/* Front seam line */}
      <mesh position={[0, 0.25, 0.99]}>
        <boxGeometry args={[0.03, 0.5, 0.01]} />
        <meshStandardMaterial
          color={capColor === "#F5F5F5" ? "#cccccc" : "#ffffff"}
          opacity={0.15}
          transparent
        />
      </mesh>

      {/* Brim (front bill) */}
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

      {/* Letter patches on the front */}
      {patchPositions.map((pos, i) => (
        <LetterPatch
          key={i}
          letter={patches[i].letter}
          patchColor={patches[i].patchColor}
          textColor={patches[i].textColor}
          position={pos}
          onClick={() => onPatchClick(i)}
        />
      ))}
    </group>
  );
}

/* ─── Scene ─── */
function Scene({
  capColor,
  patches,
  onPatchClick,
  autoRotate,
}: {
  capColor: string;
  patches: { letter: string; patchColor: string; textColor: string }[];
  onPatchClick: (i: number) => void;
  autoRotate: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.4;
    }
  });

  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 8, 5]} intensity={1.8} castShadow />
      <directionalLight position={[-4, 3, -3]} intensity={0.5} />
      <pointLight position={[0, 4, 4]} intensity={1.0} color="#c084fc" />
      <pointLight position={[2, 2, 3]} intensity={0.6} color="#FFD700" />

      <OrbitControls
        enablePan={false}
        minDistance={3}
        maxDistance={7}
        enableDamping
        dampingFactor={0.05}
        onStart={() => {}}
      />

      <group ref={groupRef} position={[0, 0, 0]}>
        <Suspense fallback={null}>
          <BaseballCap
            capColor={capColor}
            patches={patches}
            onPatchClick={onPatchClick}
          />
        </Suspense>
      </group>
    </>
  );
}

/* ─── Main Component ─── */
export default function Cap3DViewer() {
  const [selectedCapColor, setSelectedCapColor] = useState(CAP_COLORS[0]);
  const [patches, setPatches] = useState<{ letter: string; patchColor: string; textColor: string }[]>([]);
  const [selectedPatchColor, setSelectedPatchColor] = useState(PATCH_BG_COLORS[0]);
  const [autoRotate, setAutoRotate] = useState(true);

  const addPatch = useCallback(
    (letter: string) => {
      if (patches.length >= MAX_PATCHES) return;
      const isDark =
        selectedPatchColor === "#1a1a1a" ||
        selectedPatchColor === "#6B21A8" ||
        selectedPatchColor === "#dc2626" ||
        selectedPatchColor === "#2563eb" ||
        selectedPatchColor === "#16a34a" ||
        selectedPatchColor === "#f97316";
      setPatches((prev) => [
        ...prev,
        {
          letter,
          patchColor: selectedPatchColor,
          textColor: isDark ? "#FFD700" : "#1a1a1a",
        },
      ]);
    },
    [patches.length, selectedPatchColor]
  );

  const removePatch = useCallback((index: number) => {
    setPatches((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const clearAll = () => setPatches([]);

  return (
    <section className="py-20" style={{ background: "#0f0e1a" }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-modu-yellow/10 border border-modu-yellow/30 rounded-full px-4 py-1.5 mb-4">
            <span className="text-modu-yellow text-xs font-bold tracking-widest">✦ FD3D FEATURE</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white">
            Swap — Collect — <span className="text-modu-yellow">Share</span>
          </h2>
          <div className="section-divider mx-auto mt-3" />
          <p className="text-gray-400 mt-4 max-w-lg mx-auto">
            Build your own cap live in 3D. Click any letter below to add it as a patch. Click patches on the cap to remove them.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* 3D Canvas */}
          <div className="relative">
            <div
              className="rounded-3xl overflow-hidden"
              style={{
                background: "linear-gradient(145deg, #1e1b38 0%, #2d2060 100%)",
                border: "2px solid rgba(147,51,234,0.3)",
                height: 460,
              }}
            >
              <Canvas
                camera={{ position: [0, 1.2, 5], fov: 45 }}
                shadows
                gl={{ antialias: true }}
              >
                <Scene
                  capColor={selectedCapColor.value}
                  patches={patches}
                  onPatchClick={removePatch}
                  autoRotate={autoRotate}
                />
              </Canvas>
            </div>

            {/* Controls overlay */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between px-2">
              <button
                onClick={() => setAutoRotate((v) => !v)}
                className={`text-xs font-bold px-3 py-1.5 rounded-full border transition-all ${
                  autoRotate
                    ? "bg-modu-purple border-modu-purple text-white"
                    : "border-white/20 text-white/60 hover:border-white/40"
                }`}
              >
                {autoRotate ? "⟳ Auto Rotate ON" : "⟳ Auto Rotate OFF"}
              </button>
              <span className="text-white/40 text-xs">Drag to rotate</span>
            </div>

            {/* FD3D Badge */}
            <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm border border-modu-yellow/40 rounded-lg px-3 py-1.5">
              <span className="text-modu-yellow text-xs font-black tracking-widest">FD3D</span>
            </div>

            {/* Patch counter */}
            <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white/70">
              Patches: <span className="text-modu-yellow font-bold">{patches.length}/{MAX_PATCHES}</span>
            </div>
          </div>

          {/* Controls Panel */}
          <div className="space-y-6">
            {/* Cap color selector */}
            <div className="card-gradient rounded-2xl p-5">
              <h3 className="text-white font-bold mb-3 text-sm tracking-wide uppercase">
                Cap Color
              </h3>
              <div className="flex flex-wrap gap-3">
                {CAP_COLORS.map((c) => (
                  <button
                    key={c.value}
                    onClick={() => setSelectedCapColor(c)}
                    title={c.label}
                    className="relative w-10 h-10 rounded-full border-2 transition-all hover:scale-110"
                    style={{
                      background: c.value,
                      borderColor:
                        selectedCapColor.value === c.value
                          ? "#FFD700"
                          : "rgba(255,255,255,0.15)",
                      boxShadow:
                        selectedCapColor.value === c.value
                          ? "0 0 0 3px rgba(255,215,0,0.3)"
                          : "none",
                    }}
                  >
                    {selectedCapColor.value === c.value && (
                      <span className="absolute inset-0 flex items-center justify-center text-xs">
                        ✓
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Patch color selector */}
            <div className="card-gradient rounded-2xl p-5">
              <h3 className="text-white font-bold mb-3 text-sm tracking-wide uppercase">
                Patch Color
              </h3>
              <div className="flex flex-wrap gap-2">
                {PATCH_BG_COLORS.map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedPatchColor(c)}
                    className="w-8 h-8 rounded-lg border-2 transition-all hover:scale-110"
                    style={{
                      background: c,
                      borderColor:
                        selectedPatchColor === c ? "#FFD700" : "rgba(255,255,255,0.1)",
                      boxShadow: selectedPatchColor === c ? "0 0 0 2px rgba(255,215,0,0.4)" : "none",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Letter palette */}
            <div className="card-gradient rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-white font-bold text-sm tracking-wide uppercase">
                  Add Letter Patch
                </h3>
                {patches.length > 0 && (
                  <button
                    onClick={clearAll}
                    className="text-xs text-red-400 hover:text-red-300 transition-colors font-medium"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {patches.length >= MAX_PATCHES && (
                <div className="mb-3 bg-modu-yellow/10 border border-modu-yellow/30 rounded-lg px-3 py-2 text-modu-yellow text-xs font-medium">
                  Max {MAX_PATCHES} patches reached. Click a patch on the cap to remove it.
                </div>
              )}

              <div className="grid grid-cols-9 gap-1.5">
                {ALPHABET.map((letter) => (
                  <button
                    key={letter}
                    onClick={() => addPatch(letter)}
                    disabled={patches.length >= MAX_PATCHES}
                    className="aspect-square rounded-lg font-black text-sm flex items-center justify-center transition-all hover:scale-110 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{
                      background: selectedPatchColor,
                      color:
                        selectedPatchColor === "#F5F5F5" ||
                        selectedPatchColor === "#FFD700"
                          ? "#0f0e1a"
                          : "#FFD700",
                    }}
                  >
                    {letter}
                  </button>
                ))}
              </div>

              {/* Current patches */}
              {patches.length > 0 && (
                <div className="mt-4 pt-4 border-t border-white/10">
                  <p className="text-white/50 text-xs mb-2">Current patches (click to remove):</p>
                  <div className="flex gap-2 flex-wrap">
                    {patches.map((p, i) => (
                      <button
                        key={i}
                        onClick={() => removePatch(i)}
                        className="w-9 h-9 rounded-lg font-black text-sm flex items-center justify-center transition-all hover:opacity-70 hover:scale-95 relative group"
                        style={{
                          background: p.patchColor,
                          color: p.textColor,
                        }}
                        title="Click to remove"
                      >
                        {p.letter}
                        <span className="absolute inset-0 flex items-center justify-center bg-red-500/80 rounded-lg opacity-0 group-hover:opacity-100 text-white text-xs transition-opacity">
                          ✕
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Add to cart */}
            <button className="btn-yellow w-full py-4 rounded-2xl text-base font-black tracking-widest shadow-lg">
              ADD TO CART — CUSTOM CAP
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
