"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Flame, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { CAPS } from "@/data/products";

function CapCardVisual({ product }: { product: (typeof CAPS)[0] }) {
  return (
    <div
      className="w-full aspect-square rounded-xl flex items-center justify-center relative overflow-hidden"
      style={{ background: product.bgGradient }}
    >
      {/* Cap silhouette */}
      <div className="relative flex flex-col items-center">
        {/* Crown */}
        <div
          className="w-24 h-16 rounded-t-full relative shadow-lg"
          style={{ background: product.color, border: "2px solid rgba(255,255,255,0.15)" }}
        >
          {/* Seam line */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-0.5 h-10 rounded-full opacity-20"
            style={{ background: product.accentColor }} />
          {/* Patch spot */}
          <div
            className="absolute top-4 left-1/2 -translate-x-1/2 w-7 h-7 rounded flex items-center justify-center text-xs font-black shadow"
            style={{ background: product.accentColor, color: product.accentColor === "#FFD700" ? "#0f0e1a" : "#FFD700" }}
          >
            mo
          </div>
        </div>
        {/* Brim */}
        <div
          className="w-32 h-4 rounded-b-full shadow-sm -mt-0.5"
          style={{ background: product.color, filter: "brightness(0.85)" }}
        />
      </div>
    </div>
  );
}

function StockBadge({ stock }: { stock: number }) {
  if (stock > 20) return null;
  return (
    <motion.div
      className="absolute top-2 left-2 flex items-center gap-1 bg-red-600/90 text-white text-[10px] font-bold px-2 py-1 rounded-full backdrop-blur-sm"
      animate={{ scale: [1, 1.05, 1] }}
      transition={{ duration: 1.5, repeat: Infinity }}
    >
      <Flame size={10} />
      {stock <= 5 ? `ONLY ${stock} LEFT!` : `LOW STOCK: ${stock}`}
    </motion.div>
  );
}

const STOCK_DATA: Record<string, number> = {
  "cap-white": 3,
  "cap-black": 18,
  "cap-navy": 7,
  "cap-purple": 2,
  "cap-yellow": 5,
  "cap-gray": 22,
  "cap-cream": 11,
  "cap-olive": 4,
};

export default function BestSellers() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "left" ? -220 : 220, behavior: "smooth" });
  };

  return (
    <section id="caps" className="py-16 bg-modu-bg">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-white">Shop Best Selling Caps</h2>
            <div className="section-divider mt-2" />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => scroll("left")}
              className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-modu-purple hover:border-modu-purple transition-all"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-modu-purple hover:border-modu-purple transition-all"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto hide-scrollbar pb-2"
        >
          {CAPS.map((cap, i) => {
            const stock = STOCK_DATA[cap.id] ?? 25;
            const isPreorder = stock === 0;

            return (
              <motion.div
                key={cap.id}
                className="product-card card-gradient rounded-2xl p-4 cursor-pointer flex-shrink-0 relative"
                style={{ width: 200 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                <div className="relative">
                  <CapCardVisual product={cap} />
                  <StockBadge stock={stock} />
                  {/* Add to cart btn */}
                  <button
                    className="absolute bottom-2 right-2 w-7 h-7 rounded-full flex items-center justify-center text-lg font-black shadow-lg transition-transform hover:scale-110"
                    style={{ background: cap.accentColor, color: cap.accentColor === "#FFD700" ? "#0f0e1a" : "#FFD700" }}
                  >
                    +
                  </button>
                </div>

                <div className="mt-3">
                  <p className="text-white font-semibold text-sm">{cap.name}</p>
                  <p className="text-gray-400 text-xs mt-0.5">{cap.colorName}</p>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-modu-yellow font-black">${cap.price}</p>
                    {stock <= 5 && stock > 0 && (
                      <span className="text-red-400 text-[10px] font-bold">{stock} left</span>
                    )}
                    {isPreorder && (
                      <span className="bg-modu-purple text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Clock size={8} /> PRE-ORDER
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
