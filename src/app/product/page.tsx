"use client";

import { useCallback } from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ColorSelector } from "@/components/customizer/ColorSelector";
import { PatchColorSelector } from "@/components/customizer/PatchColorSelector";
import { LetterPalette } from "@/components/customizer/LetterPalette";
import { AddToCartButton } from "@/components/customizer/AddToCartButton";
import { ViewerOverlay } from "@/components/customizer/ViewerOverlay";
import { useCustomizerStore } from "@/store/useCustomizerStore";
import { CAPS } from "@/data/products";

const FD3DCanvas = dynamic(
  () => import("@/fd3d/FD3DCanvas").then((m) => ({ default: m.FD3DCanvas })),
  {
    ssr: false,
    loading: () => (
      <div
        className="flex items-center justify-center"
        style={{
          background: "linear-gradient(145deg, #1e1b38 0%, #2d2060 100%)",
          border: "2px solid rgba(147,51,234,0.3)",
          borderRadius: "1.5rem",
          height: 520,
        }}
      >
        <div className="text-center">
          <div className="w-16 h-16 border-2 border-modu-yellow border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-modu-yellow font-bold tracking-widest text-sm">
            LOADING FD3D...
          </p>
        </div>
      </div>
    ),
  }
);

const CAP_COLOR_OPTIONS = CAPS.map((c) => ({
  label: c.colorName,
  value: c.color,
}));

export default function ProductPage() {
  const activeProduct = useCustomizerStore((s) => s.activeProduct);
  const setActiveProduct = useCustomizerStore((s) => s.setActiveProduct);
  const patchCount = useCustomizerStore((s) => s.patches.length);
  const patchPrice = useCustomizerStore((s) => s.patchPrice);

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
      }
    },
    [setActiveProduct]
  );

  return (
    <main>
      <Navbar />
      <section className="pt-24 pb-16" style={{ background: "#0f0e1a" }}>
        <div className="max-w-7xl mx-auto px-6">
          {/* Breadcrumb */}
          <nav className="text-sm text-white/40 mb-8">
            <a href="/" className="hover:text-white/60 transition-colors">
              Home
            </a>
            <span className="mx-2">/</span>
            <a href="/" className="hover:text-white/60 transition-colors">
              Caps
            </a>
            <span className="mx-2">/</span>
            <span className="text-modu-yellow">{activeProduct.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left: FD3D Viewer */}
            <div className="space-y-4">
              <div className="relative">
                <FD3DCanvas className="!h-[520px]" />
                <ViewerOverlay />
              </div>

              {/* Product thumbnails placeholder */}
              <div className="flex gap-3">
                {CAPS.slice(0, 4).map((cap) => (
                  <button
                    key={cap.id}
                    onClick={() =>
                      handleCapColorChange({
                        label: cap.colorName,
                        value: cap.color,
                      })
                    }
                    className="w-16 h-16 rounded-xl border-2 transition-all hover:scale-105"
                    style={{
                      background: cap.bgGradient,
                      borderColor:
                        activeProduct.id === cap.id
                          ? "#FFD700"
                          : "rgba(255,255,255,0.1)",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Right: Product Info + Customizer */}
            <div className="space-y-6">
              {/* Product header */}
              <div>
                <div className="inline-flex items-center gap-2 bg-modu-yellow/10 border border-modu-yellow/30 rounded-full px-3 py-1 mb-3">
                  <span className="text-modu-yellow text-xs font-bold tracking-widest">
                    FD3D ENABLED
                  </span>
                </div>
                <h1 className="text-3xl md:text-4xl font-black text-white">
                  {activeProduct.name}
                </h1>
                <p className="text-white/40 mt-1">
                  {activeProduct.colorName} •{" "}
                  <span className="text-modu-yellow">
                    Customizable with patches
                  </span>
                </p>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-black text-modu-yellow">
                  ${activeProduct.price}
                </span>
                <span className="text-white/40 text-sm">
                  + ${patchPrice}/patch
                </span>
                {patchCount > 0 && (
                  <span className="text-white/60 text-sm">
                    ({patchCount} patch{patchCount !== 1 ? "es" : ""} = +$
                    {patchCount * patchPrice})
                  </span>
                )}
              </div>

              {/* Description */}
              <div className="card-gradient rounded-2xl p-5">
                <p className="text-white/70 text-sm leading-relaxed">
                  Premium structured snapback cap with MODU&apos;s signature
                  modular patch system. Attach, remove, and swap letter patches
                  to make it yours. Built for self-expression.
                </p>
                <div className="flex gap-4 mt-4 text-xs text-white/50">
                  <span>✦ Detachable patches</span>
                  <span>✦ Premium cotton</span>
                  <span>✦ Adjustable strap</span>
                </div>
              </div>

              {/* Customization controls */}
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
      <Footer />
    </main>
  );
}
