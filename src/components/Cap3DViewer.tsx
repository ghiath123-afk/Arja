"use client";

import { useCallback } from "react";
import { FD3DCanvas } from "@/fd3d/FD3DCanvas";
import { ViewerOverlay } from "@/components/customizer/ViewerOverlay";
import { ColorSelector } from "@/components/customizer/ColorSelector";
import { PatchColorSelector } from "@/components/customizer/PatchColorSelector";
import { LetterPalette } from "@/components/customizer/LetterPalette";
import { AddToCartButton } from "@/components/customizer/AddToCartButton";
import { useCustomizerStore } from "@/store/useCustomizerStore";
import { CAPS } from "@/data/products";

const CAP_COLOR_OPTIONS = CAPS.map((c) => ({
  label: c.colorName,
  value: c.color,
  id: c.id,
  price: c.price,
  name: c.name,
}));

// ─── Cap3DViewer ───
// Homepage FD3D section — the centerpiece.
// Composes FD3DCanvas + UI controls, all wired through Zustand.
export default function Cap3DViewer() {
  const activeProduct = useCustomizerStore((s) => s.activeProduct);
  const setBaseColor = useCustomizerStore((s) => s.setBaseColor);
  const setActiveProduct = useCustomizerStore((s) => s.setActiveProduct);

  const handleCapColorChange = useCallback(
    (opt: { label: string; value: string }) => {
      const cap = CAPS.find((c) => c.color === opt.value);
      if (cap) {
        setActiveProduct({
          id: cap.id,
          type: "cap",
          color: cap.color,
          colorName: cap.colorName,
          price: cap.price,
          name: cap.name,
        });
      } else {
        setBaseColor(opt.value, opt.label);
      }
    },
    [setActiveProduct, setBaseColor]
  );

  return (
    <section className="py-20" style={{ background: "#0f0e1a" }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-modu-yellow/10 border border-modu-yellow/30 rounded-full px-4 py-1.5 mb-4">
            <span className="text-modu-yellow text-xs font-bold tracking-widest">
              ✦ FD3D CUSTOMIZER
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white">
            Swap — Collect — <span className="text-modu-yellow">Share</span>
          </h2>
          <div className="section-divider mx-auto mt-3" />
          <p className="text-gray-400 mt-4 max-w-lg mx-auto">
            Build your own cap live in 3D. Click any letter below to add it as a
            patch. Click patches on the cap to remove them.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* 3D Viewer */}
          <div className="relative">
            <FD3DCanvas />
            <ViewerOverlay />
          </div>

          {/* Controls */}
          <div className="space-y-6">
            <ColorSelector
              title="Cap Color"
              colors={CAP_COLOR_OPTIONS}
              selected={activeProduct.color}
              onSelect={handleCapColorChange}
            />
            <PatchColorSelector />
            <LetterPalette />
            <AddToCartButton />
          </div>
        </div>
      </div>
    </section>
  );
}
