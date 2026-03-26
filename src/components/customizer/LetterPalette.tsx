"use client";

import { useCustomizerStore, selectCanAddPatch, selectMaxPatches, selectPatchCount } from "@/store/useCustomizerStore";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export function LetterPalette() {
  const addPatch = useCustomizerStore((s) => s.addPatch);
  const clearPatches = useCustomizerStore((s) => s.clearPatches);
  const removePatch = useCustomizerStore((s) => s.removePatch);
  const patches = useCustomizerStore((s) => s.patches);
  const selectedPatchColor = useCustomizerStore((s) => s.selectedPatchColor);
  const selectedPatchTextColor = useCustomizerStore((s) => s.selectedPatchTextColor);
  const canAdd = useCustomizerStore(selectCanAddPatch);
  const maxPatches = useCustomizerStore(selectMaxPatches);
  const patchCount = useCustomizerStore(selectPatchCount);
  const productType = useCustomizerStore((s) => s.activeProduct.type);

  // Default zone for current product type
  const defaultZone = productType === "cap" ? "front-panel" : "chest";

  return (
    <div className="card-gradient rounded-2xl p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-white font-bold text-sm tracking-wide uppercase">
          Add Letter Patch
        </h3>
        {patchCount > 0 && (
          <button
            onClick={clearPatches}
            className="text-xs text-red-400 hover:text-red-300 transition-colors font-medium"
          >
            Clear All
          </button>
        )}
      </div>

      {!canAdd && (
        <div className="mb-3 bg-modu-yellow/10 border border-modu-yellow/30 rounded-lg px-3 py-2 text-modu-yellow text-xs font-medium">
          Max {maxPatches} patches reached. Click a patch on the cap to remove it.
        </div>
      )}

      <div className="grid grid-cols-9 gap-1.5">
        {ALPHABET.map((letter) => (
          <button
            key={letter}
            onClick={() => addPatch(letter, defaultZone)}
            disabled={!canAdd}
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

      {patchCount > 0 && (
        <div className="mt-4 pt-4 border-t border-white/10">
          <p className="text-white/50 text-xs mb-2">
            Current patches (click to remove):
          </p>
          <div className="flex gap-2 flex-wrap">
            {patches.map((p) => (
              <button
                key={p.id}
                onClick={() => removePatch(p.id)}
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
  );
}
