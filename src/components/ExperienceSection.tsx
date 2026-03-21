"use client";

import { motion } from "framer-motion";
import { CAPS, BAGS } from "@/data/products";

function MiniCap({ color, accent }: { color: string; accent: string }) {
  return (
    <div className="flex flex-col items-center">
      <div
        className="w-16 h-10 rounded-t-full relative"
        style={{ background: color, border: "1px solid rgba(255,255,255,0.1)" }}
      >
        <div
          className="absolute top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded text-[8px] font-black flex items-center justify-center"
          style={{ background: accent, color: accent === "#FFD700" ? "#0f0e1a" : "#FFD700" }}
        >
          mo
        </div>
      </div>
      <div
        className="w-20 h-2.5 rounded-b-full"
        style={{ background: color, filter: "brightness(0.8)" }}
      />
    </div>
  );
}

function MiniBag({ color }: { color: string }) {
  return (
    <div className="flex flex-col items-center">
      {/* Strap */}
      <div
        className="w-6 h-2 rounded-t-full"
        style={{ background: color, filter: "brightness(0.7)" }}
      />
      {/* Body */}
      <div
        className="w-14 h-12 rounded-xl relative"
        style={{ background: color, border: "1px solid rgba(255,255,255,0.15)" }}
      >
        <div
          className="absolute bottom-2 left-1/2 -translate-x-1/2 w-8 h-1.5 rounded-full opacity-40"
          style={{ background: "rgba(255,255,255,0.6)" }}
        />
        {/* Patch */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-5 h-5 rounded bg-modu-yellow flex items-center justify-center text-[7px] font-black text-modu-bg">
          mo
        </div>
      </div>
    </div>
  );
}

export default function ExperienceSection() {
  const allProducts = [...CAPS.slice(0, 6), ...BAGS.slice(0, 2)];

  return (
    <section className="py-20" style={{ background: "#12102a" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-4">
              Experience<br />
              <span className="text-modu-yellow">Something New</span>
            </h2>
            <div className="section-divider" />
            <p className="text-gray-300 mt-4 text-base leading-relaxed max-w-md">
              Every MODU cap and bag is a blank canvas. Add removable letter patches to spell your name, mood, or anything you want. Swap them out anytime — no commitment, all expression.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-gray-300">
              {[
                "✦ Premium snapback caps & structured bags",
                "✦ Magnetic letter patch system",
                "✦ Mix & match unlimited combinations",
                "✦ Holographic & matte patch finishes",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right: Product Grid visual */}
          <motion.div
            className="card-gradient rounded-3xl p-6"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {/* Caps row */}
            <div className="grid grid-cols-4 gap-3 mb-4">
              {CAPS.slice(0, 4).map((cap) => (
                <div
                  key={cap.id}
                  className="aspect-square rounded-xl flex items-center justify-center"
                  style={{ background: cap.bgGradient }}
                >
                  <MiniCap color={cap.color} accent={cap.accentColor} />
                </div>
              ))}
            </div>
            {/* Bags + more caps row */}
            <div className="grid grid-cols-4 gap-3">
              {CAPS.slice(4, 6).map((cap) => (
                <div
                  key={cap.id}
                  className="aspect-square rounded-xl flex items-center justify-center"
                  style={{ background: cap.bgGradient }}
                >
                  <MiniCap color={cap.color} accent={cap.accentColor} />
                </div>
              ))}
              {BAGS.slice(0, 2).map((bag) => (
                <div
                  key={bag.id}
                  className="aspect-square rounded-xl flex items-center justify-center"
                  style={{ background: bag.bgGradient }}
                >
                  <MiniBag color={bag.color} />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
