"use client";

import { useCustomizerStore } from "@/store/useCustomizerStore";
import { PATCH_COLORS } from "@/data/products";

export function PatchColorSelector() {
  const selectedPatchColor = useCustomizerStore((s) => s.selectedPatchColor);
  const setSelectedPatchColor = useCustomizerStore(
    (s) => s.setSelectedPatchColor
  );

  return (
    <div className="card-gradient rounded-2xl p-5">
      <h3 className="text-white font-bold mb-3 text-sm tracking-wide uppercase">
        Patch Color
      </h3>
      <div className="flex flex-wrap gap-2">
        {PATCH_COLORS.map((c) => (
          <button
            key={c.color}
            onClick={() => setSelectedPatchColor(c.color, c.text)}
            className="w-8 h-8 rounded-lg border-2 transition-all hover:scale-110"
            style={{
              background: c.color,
              borderColor:
                selectedPatchColor === c.color
                  ? "#FFD700"
                  : "rgba(255,255,255,0.1)",
              boxShadow:
                selectedPatchColor === c.color
                  ? "0 0 0 2px rgba(255,215,0,0.4)"
                  : "none",
            }}
          />
        ))}
      </div>
    </div>
  );
}
