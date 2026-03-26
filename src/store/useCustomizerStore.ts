import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import type {
  ProductType,
  PatchData,
  RenderMode,
  CartConfiguration,
} from "@/fd3d/types";

// ─── Store Types ───

type BaseProduct = {
  id: string;
  type: ProductType;
  color: string;
  colorName: string;
  price: number;
  name: string;
};

type CustomizerState = {
  // Active product being customized
  activeProduct: BaseProduct;
  // Patches currently applied
  patches: PatchData[];
  // Current patch color selection (UI state)
  selectedPatchColor: string;
  selectedPatchTextColor: string;
  // Rendering mode
  renderMode: RenderMode;
  // Auto-rotate toggle
  autoRotate: boolean;
  // Price per patch (configurable per product type in future)
  patchPrice: number;
};

type CustomizerActions = {
  // Product selection
  setActiveProduct: (product: BaseProduct) => void;
  setBaseColor: (color: string, colorName: string) => void;

  // Patch management
  addPatch: (letter: string, zoneId: string) => void;
  removePatch: (patchId: string) => void;
  clearPatches: () => void;

  // UI state
  setSelectedPatchColor: (color: string, textColor: string) => void;
  setRenderMode: (mode: RenderMode) => void;
  toggleAutoRotate: () => void;

  // Cart
  getCartConfiguration: () => CartConfiguration;
  getTotalPrice: () => number;

  // Reset
  reset: () => void;
};

// ─── Defaults ───

const DEFAULT_PRODUCT: BaseProduct = {
  id: "cap-white",
  type: "cap",
  color: "#F5F5F5",
  colorName: "White",
  price: 55,
  name: "Classic Snapback",
};

const MAX_PATCHES_PER_PRODUCT: Record<ProductType, number> = {
  cap: 5,
  hoodie: 8,
  bag: 6,
  tee: 8,
};

const PATCH_PRICE = 5;

// ─── Store ───

export const useCustomizerStore = create<CustomizerState & CustomizerActions>()(
  subscribeWithSelector((set, get) => ({
    // State
    activeProduct: DEFAULT_PRODUCT,
    patches: [],
    selectedPatchColor: "#FFD700",
    selectedPatchTextColor: "#0f0e1a",
    renderMode: "custom",
    autoRotate: true,
    patchPrice: PATCH_PRICE,

    // Product selection
    setActiveProduct: (product) =>
      set({
        activeProduct: product,
        patches: [], // Clear patches when switching products
        renderMode: "custom",
      }),

    setBaseColor: (color, colorName) =>
      set((state) => ({
        activeProduct: { ...state.activeProduct, color, colorName },
      })),

    // Patch management
    addPatch: (letter, zoneId) => {
      const state = get();
      const maxPatches = MAX_PATCHES_PER_PRODUCT[state.activeProduct.type];
      if (state.patches.length >= maxPatches) return;

      // Calculate slot index: next available in this zone
      const zonePatches = state.patches.filter((p) => p.zoneId === zoneId);
      const slotIndex = zonePatches.length;

      const patch: PatchData = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        letter,
        patchColor: state.selectedPatchColor,
        textColor: state.selectedPatchTextColor,
        zoneId,
        slotIndex,
      };

      set({ patches: [...state.patches, patch] });
    },

    removePatch: (patchId) =>
      set((state) => {
        const filtered = state.patches.filter((p) => p.id !== patchId);
        // Recompute slot indices per zone to keep layout consistent
        const reindexed = reindexPatches(filtered);
        return { patches: reindexed };
      }),

    clearPatches: () => set({ patches: [] }),

    // UI state
    setSelectedPatchColor: (color, textColor) =>
      set({ selectedPatchColor: color, selectedPatchTextColor: textColor }),

    setRenderMode: (mode) => set({ renderMode: mode }),

    toggleAutoRotate: () =>
      set((state) => ({ autoRotate: !state.autoRotate })),

    // Cart
    getCartConfiguration: () => {
      const state = get();
      return {
        productId: state.activeProduct.id,
        productType: state.activeProduct.type,
        baseColor: state.activeProduct.color,
        patches: state.patches.map((p) => ({
          letter: p.letter,
          patchColor: p.patchColor,
          textColor: p.textColor,
          zoneId: p.zoneId,
          slotIndex: p.slotIndex,
        })),
        totalPrice: get().getTotalPrice(),
      };
    },

    getTotalPrice: () => {
      const state = get();
      return state.activeProduct.price + state.patches.length * state.patchPrice;
    },

    reset: () =>
      set({
        activeProduct: DEFAULT_PRODUCT,
        patches: [],
        selectedPatchColor: "#FFD700",
        selectedPatchTextColor: "#0f0e1a",
        renderMode: "custom",
        autoRotate: true,
      }),
  }))
);

// ─── Helpers ───

function reindexPatches(patches: PatchData[]): PatchData[] {
  const byZone: Record<string, PatchData[]> = {};
  for (const p of patches) {
    if (!byZone[p.zoneId]) byZone[p.zoneId] = [];
    byZone[p.zoneId].push(p);
  }
  const result: PatchData[] = [];
  for (const zone of Object.values(byZone)) {
    zone.forEach((p, i) => {
      result.push({ ...p, slotIndex: i });
    });
  }
  return result;
}

// ─── Selectors (memoizable via subscribeWithSelector) ───

export const selectPatches = (state: CustomizerState) => state.patches;
export const selectActiveProduct = (state: CustomizerState) => state.activeProduct;
export const selectPatchCount = (state: CustomizerState) => state.patches.length;
export const selectMaxPatches = (state: CustomizerState) =>
  MAX_PATCHES_PER_PRODUCT[state.activeProduct.type];
export const selectCanAddPatch = (state: CustomizerState) =>
  state.patches.length < MAX_PATCHES_PER_PRODUCT[state.activeProduct.type];
