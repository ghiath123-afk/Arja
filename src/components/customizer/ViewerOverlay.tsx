"use client";

import {
  useCustomizerStore,
  selectPatchCount,
  selectMaxPatches,
} from "@/store/useCustomizerStore";

// HUD overlay rendered on top of the FD3D canvas
export function ViewerOverlay() {
  const autoRotate = useCustomizerStore((s) => s.autoRotate);
  const toggleAutoRotate = useCustomizerStore((s) => s.toggleAutoRotate);
  const renderMode = useCustomizerStore((s) => s.renderMode);
  const setRenderMode = useCustomizerStore((s) => s.setRenderMode);
  const patchCount = useCustomizerStore(selectPatchCount);
  const maxPatches = useCustomizerStore(selectMaxPatches);

  return (
    <>
      {/* FD3D badge */}
      <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm border border-modu-yellow/40 rounded-lg px-3 py-1.5">
        <span className="text-modu-yellow text-xs font-black tracking-widest">
          FD3D
        </span>
      </div>

      {/* Patch counter */}
      <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white/70">
        Patches:{" "}
        <span className="text-modu-yellow font-bold">
          {patchCount}/{maxPatches}
        </span>
      </div>

      {/* Bottom controls */}
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between px-2">
        <div className="flex gap-2">
          <button
            onClick={toggleAutoRotate}
            className={`text-xs font-bold px-3 py-1.5 rounded-full border transition-all ${
              autoRotate
                ? "bg-modu-purple border-modu-purple text-white"
                : "border-white/20 text-white/60 hover:border-white/40"
            }`}
          >
            {autoRotate ? "⟳ Auto Rotate ON" : "⟳ Auto Rotate OFF"}
          </button>

          <button
            onClick={() =>
              setRenderMode(renderMode === "plain" ? "custom" : "plain")
            }
            className={`text-xs font-bold px-3 py-1.5 rounded-full border transition-all ${
              renderMode === "plain"
                ? "bg-modu-purple border-modu-purple text-white"
                : "border-white/20 text-white/60 hover:border-white/40"
            }`}
          >
            {renderMode === "plain" ? "◉ Plain View" : "◉ Custom View"}
          </button>
        </div>

        <span className="text-white/40 text-xs">Drag to rotate</span>
      </div>
    </>
  );
}
