"use client";

import { motion } from "framer-motion";

const CAP_COLORS = ["#FFFFFF", "#1a1a2e", "#1a3a5c", "#6B21A8", "#FFD700", "#4a4a4a"];

function FloatingPatch({ letter, x, y, delay, color }: { letter: string; x: number; y: number; delay: number; color: string }) {
  return (
    <motion.div
      className="absolute font-black text-lg rounded-lg flex items-center justify-center shadow-lg"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: 48,
        height: 48,
        background: color,
        color: color === "#FFD700" ? "#0f0e1a" : "#FFD700",
        border: "2px solid rgba(255,255,255,0.2)",
      }}
      animate={{
        y: [0, -12, 0],
        rotate: [0, 5, -5, 0],
      }}
      transition={{
        duration: 3 + delay,
        repeat: Infinity,
        delay: delay,
        ease: "easeInOut",
      }}
    >
      {letter}
    </motion.div>
  );
}

export default function HeroSection() {
  return (
    <section className="hero-gradient min-h-screen flex items-center relative overflow-hidden pt-16">
      {/* Background glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-purple-600/20 blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-purple-400/15 blur-3xl" />

      {/* Floating letter patches decoration */}
      <FloatingPatch letter="M" x={70} y={15} delay={0} color="#FFD700" />
      <FloatingPatch letter="O" x={80} y={35} delay={0.5} color="#9333ea" />
      <FloatingPatch letter="D" x={75} y={55} delay={1} color="#1a1a2e" />
      <FloatingPatch letter="U" x={65} y={25} delay={1.5} color="#ffffff" />
      <FloatingPatch letter="★" x={85} y={65} delay={0.8} color="#FFD700" />

      <div className="max-w-7xl mx-auto px-6 py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1
              className="text-6xl md:text-7xl lg:text-8xl font-black leading-tight mb-6"
              style={{ color: "#FFD700", fontFamily: "Bebas Neue, Impact, sans-serif" }}
            >
              MODU:<br />
              <span className="text-white">Make It</span><br />
              <span className="text-white">You</span>
            </h1>

            <p className="text-gray-300 text-lg mb-8 max-w-md">
              Express yourself through customizable caps and bags with unique removable letter patches. Swap, collect, and share your identity.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="btn-yellow px-8 py-4 rounded-full text-sm font-black tracking-widest">
                SHOP CAPS
              </button>
              <button className="btn-purple px-8 py-4 rounded-full text-sm font-black tracking-widest">
                SHOP PATCHES
              </button>
            </div>
          </motion.div>

          {/* Right: Cap Showcase */}
          <motion.div
            className="relative flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            {/* Main cap visual */}
            <div className="relative">
              <div
                className="w-72 h-56 md:w-96 md:h-72 rounded-3xl relative overflow-hidden shadow-2xl"
                style={{
                  background: "linear-gradient(145deg, #2d2060 0%, #1a0f3d 100%)",
                  border: "2px solid rgba(147,51,234,0.4)",
                }}
              >
                {/* Cap illustration using CSS */}
                <div className="absolute inset-0 flex items-center justify-center">
                  {/* Cap shape */}
                  <div className="relative">
                    {/* Cap crown */}
                    <div
                      className="w-48 h-32 rounded-t-full relative"
                      style={{ background: "linear-gradient(180deg, #f5f5f5 0%, #e0e0e0 100%)" }}
                    >
                      {/* Patches on cap */}
                      <div className="absolute top-8 left-1/2 transform -translate-x-1/2 flex gap-1">
                        {["M", "O", "D", "U"].map((l, i) => (
                          <div
                            key={i}
                            className="w-8 h-8 rounded font-black text-xs flex items-center justify-center shadow"
                            style={{
                              background: i % 2 === 0 ? "#FFD700" : "#6B21A8",
                              color: i % 2 === 0 ? "#0f0e1a" : "#ffffff",
                            }}
                          >
                            {l}
                          </div>
                        ))}
                      </div>
                      {/* Cap brim */}
                      <div
                        className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-56 h-6 rounded-b-full"
                        style={{ background: "#d0d0d0", marginBottom: -12 }}
                      />
                    </div>
                  </div>
                </div>

                {/* Holographic shimmer */}
                <div className="absolute inset-0 holo-shimmer opacity-50 pointer-events-none" />
              </div>

              {/* Badge: FD3D */}
              <motion.div
                className="absolute -bottom-4 -right-4 bg-modu-yellow text-modu-bg font-black text-xs px-3 py-2 rounded-lg shadow-lg"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                FD3D VIEW ✦
              </motion.div>
            </div>

            {/* Mystery Box */}
            <motion.div
              className="absolute top-0 right-0 md:-right-8"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="bg-modu-yellow w-20 h-20 rounded-xl flex flex-col items-center justify-center shadow-xl cursor-pointer hover:scale-110 transition-transform">
                <span className="text-3xl">❓</span>
                <span className="text-modu-bg text-[10px] font-black tracking-wide">Find Out!</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center pt-2">
          <div className="w-1.5 h-1.5 bg-white/60 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
