"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, Flame, CheckCircle2 } from "lucide-react";
import { CAPS, BAGS } from "@/data/products";

const STOCK_MAP: Record<string, number> = {
  "cap-white": 3,
  "cap-black": 18,
  "cap-navy": 7,
  "cap-purple": 2,
  "cap-yellow": 0, // Pre-order
  "cap-gray": 22,
  "cap-cream": 11,
  "cap-olive": 4,
  "bag-white": 6,
  "bag-black": 14,
  "bag-navy": 0, // Pre-order
  "bag-purple": 3,
};

function CapThumb({ color, accent }: { color: string; accent: string }) {
  return (
    <div className="flex flex-col items-center py-2">
      <div
        className="w-14 h-9 rounded-t-full relative"
        style={{ background: color, border: "1.5px solid rgba(255,255,255,0.1)" }}
      >
        <div
          className="absolute top-1.5 left-1/2 -translate-x-1/2 w-5 h-5 rounded flex items-center justify-center text-[8px] font-black"
          style={{ background: accent, color: accent === "#FFD700" ? "#0f0e1a" : "#FFD700" }}
        >
          mo
        </div>
      </div>
      <div
        className="w-18 h-2 rounded-b-full"
        style={{ width: 72, background: color, filter: "brightness(0.75)" }}
      />
    </div>
  );
}

function BagThumb({ color }: { color: string }) {
  return (
    <div className="flex flex-col items-center py-2">
      <div
        className="w-6 h-2 rounded-t-full"
        style={{ background: color, filter: "brightness(0.7)" }}
      />
      <div
        className="w-14 h-10 rounded-xl relative flex items-center justify-center"
        style={{ background: color, border: "1.5px solid rgba(255,255,255,0.1)" }}
      >
        <div className="w-5 h-5 rounded bg-modu-yellow flex items-center justify-center text-[7px] font-black text-modu-bg">
          mo
        </div>
      </div>
    </div>
  );
}

function StockIndicator({ stock, id }: { stock: number; id: string }) {
  if (stock === 0) {
    return (
      <span className="flex items-center gap-1 text-[10px] font-bold text-purple-400 bg-purple-900/40 px-1.5 py-0.5 rounded-full">
        <Clock size={8} /> PRE-ORDER
      </span>
    );
  }
  if (stock <= 5) {
    return (
      <motion.span
        className="flex items-center gap-1 text-[10px] font-bold text-red-400 bg-red-900/40 px-1.5 py-0.5 rounded-full"
        animate={{ opacity: [1, 0.6, 1] }}
        transition={{ duration: 1.2, repeat: Infinity }}
      >
        <Flame size={8} /> {stock} LEFT
      </motion.span>
    );
  }
  if (stock <= 15) {
    return (
      <span className="flex items-center gap-1 text-[10px] font-bold text-orange-400 bg-orange-900/30 px-1.5 py-0.5 rounded-full">
        {stock} left
      </span>
    );
  }
  return (
    <span className="flex items-center gap-1 text-[10px] font-bold text-green-400">
      <CheckCircle2 size={9} /> In stock
    </span>
  );
}

export default function ChooseBase() {
  const [tab, setTab] = useState<"caps" | "bags">("caps");
  const [added, setAdded] = useState<string | null>(null);
  const products = tab === "caps" ? CAPS : BAGS;

  const handleAdd = (id: string) => {
    setAdded(id);
    setTimeout(() => setAdded(null), 1500);
  };

  return (
    <section className="py-20 bg-modu-bg">
      <div className="max-w-7xl mx-auto px-6">
        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-12 max-w-lg mx-auto">
          <button
            onClick={() => setTab("caps")}
            className={`flex-1 py-5 rounded-2xl text-sm font-black tracking-widest flex items-center justify-center gap-2 transition-all ${
              tab === "caps" ? "btn-yellow" : "btn-purple opacity-70"
            }`}
          >
            🧢 CHOOSE CAPS
          </button>
          <button
            onClick={() => setTab("bags")}
            className={`flex-1 py-5 rounded-2xl text-sm font-black tracking-widest flex items-center justify-center gap-2 transition-all ${
              tab === "bags" ? "btn-yellow" : "btn-purple opacity-70"
            }`}
          >
            👜 CHOOSE BAGS
          </button>
        </div>

        {/* Grid header */}
        <div className="mb-6">
          <h2 className="text-2xl md:text-3xl font-black text-white">
            Choose Base {tab === "caps" ? "Cap" : "Bag"}
          </h2>
          <div className="section-divider mt-2" />
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {products.map((product, i) => {
            const stock = STOCK_MAP[product.id] ?? 20;
            const isPreorder = stock === 0;
            const isAdded = added === product.id;

            return (
              <motion.div
                key={product.id}
                className="product-card card-gradient rounded-2xl p-3 relative cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                {/* Stock badge */}
                {stock <= 20 && (
                  <div className="absolute top-2 left-2 z-10">
                    <StockIndicator stock={stock} id={product.id} />
                  </div>
                )}

                {/* Product visual */}
                <div
                  className="w-full aspect-square rounded-xl flex items-center justify-center relative overflow-hidden mb-3"
                  style={{ background: product.bgGradient }}
                >
                  {tab === "caps" ? (
                    <CapThumb color={product.color} accent={product.accentColor} />
                  ) : (
                    <BagThumb color={product.color} />
                  )}
                  <div className="absolute inset-0 holo-shimmer opacity-30 pointer-events-none" />

                  {/* Add button */}
                  <motion.button
                    className="absolute bottom-2 right-2 w-8 h-8 rounded-full flex items-center justify-center text-base font-black shadow-lg transition-all"
                    style={{
                      background: isAdded ? "#16a34a" : product.accentColor,
                      color: product.accentColor === "#FFD700" && !isAdded ? "#0f0e1a" : "#ffffff",
                    }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleAdd(product.id)}
                  >
                    {isAdded ? "✓" : "+"}
                  </motion.button>
                </div>

                <p className="text-white font-semibold text-xs leading-tight">{product.name}</p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-modu-yellow font-black text-sm">${product.price}</span>
                  {isPreorder ? (
                    <button className="text-[10px] font-bold text-purple-300 bg-purple-900/50 px-2 py-0.5 rounded-full hover:bg-purple-800/60 transition-colors flex items-center gap-1">
                      <Clock size={8} /> Pre-order
                    </button>
                  ) : null}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Pre-order notice */}
        <motion.div
          className="mt-8 rounded-2xl p-5 border border-purple-500/30 flex items-start gap-4"
          style={{ background: "rgba(107,33,168,0.1)" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Clock className="text-modu-purple mt-0.5 flex-shrink-0" size={20} />
          <div>
            <p className="text-white font-bold text-sm">Pre-Order Items</p>
            <p className="text-gray-400 text-xs mt-0.5">
              Items marked PRE-ORDER ship within 3–5 weeks. Be first in line — secure your item today with no charge until it ships.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
