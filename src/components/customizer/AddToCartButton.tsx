"use client";

import { useState } from "react";
import { useCustomizerStore } from "@/store/useCustomizerStore";

export function AddToCartButton() {
  const [added, setAdded] = useState(false);
  const getTotalPrice = useCustomizerStore((s) => s.getTotalPrice);
  const getCartConfiguration = useCustomizerStore(
    (s) => s.getCartConfiguration
  );
  const patchCount = useCustomizerStore((s) => s.patches.length);
  const patchPrice = useCustomizerStore((s) => s.patchPrice);
  const basePrice = useCustomizerStore((s) => s.activeProduct.price);

  const handleAddToCart = () => {
    const config = getCartConfiguration();
    // In production: dispatch to cart store / API
    console.log("[MODU] Cart configuration:", config);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const total = getTotalPrice();

  return (
    <div className="space-y-3">
      {/* Price breakdown */}
      <div className="card-gradient rounded-2xl p-4">
        <div className="flex justify-between text-sm text-white/60 mb-1">
          <span>Base</span>
          <span>${basePrice}</span>
        </div>
        {patchCount > 0 && (
          <div className="flex justify-between text-sm text-white/60 mb-1">
            <span>
              Patches × {patchCount}
            </span>
            <span>${patchCount * patchPrice}</span>
          </div>
        )}
        <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-white/10">
          <span>Total</span>
          <span className="text-modu-yellow">${total}</span>
        </div>
      </div>

      <button
        onClick={handleAddToCart}
        className={`w-full py-4 rounded-2xl text-base font-black tracking-widest shadow-lg transition-all ${
          added
            ? "bg-green-500 text-white"
            : "btn-yellow"
        }`}
      >
        {added ? "✓ ADDED TO CART" : `ADD TO CART — $${total}`}
      </button>
    </div>
  );
}
