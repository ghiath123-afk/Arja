"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

export default function VideoSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="py-16" style={{ background: "#12102a" }}>
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-2">
            See It In Action
          </h2>
          <p className="text-gray-400">Watch how easy it is to swap your patches</p>
        </div>

        <motion.div
          className="relative rounded-3xl overflow-hidden cursor-pointer group"
          style={{
            background: "linear-gradient(145deg, #1e1b38 0%, #2d1a5a 50%, #1a1a2e 100%)",
            aspectRatio: "16/9",
            border: "2px solid rgba(147,51,234,0.2)",
          }}
          onClick={() => setPlaying(!playing)}
          whileHover={{ scale: 1.01 }}
          transition={{ duration: 0.3 }}
        >
          {/* Video placeholder — replace src with real video URL */}
          <div className="absolute inset-0 flex items-center justify-center flex-col gap-4">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              {[...Array(8)].map((_, row) =>
                [...Array(14)].map((_, col) => (
                  <div
                    key={`${row}-${col}`}
                    className="absolute w-8 h-8 border border-purple-400/30 rounded"
                    style={{ left: col * 60, top: row * 60 }}
                  />
                ))
              )}
            </div>

            {/* Cap illustrations in a row */}
            <div className="flex gap-6 mb-4">
              {["#F5F5F5", "#1a1a1a", "#6B21A8", "#FFD700"].map((color, i) => (
                <div key={i} className="flex flex-col items-center opacity-60">
                  <div
                    className="w-16 h-11 rounded-t-full"
                    style={{ background: color, border: "1px solid rgba(255,255,255,0.2)" }}
                  />
                  <div
                    className="w-20 h-3 rounded-b-full"
                    style={{ background: color, filter: "brightness(0.75)" }}
                  />
                </div>
              ))}
            </div>

            {/* Play button */}
            <motion.div
              className="w-20 h-20 rounded-full bg-modu-yellow flex items-center justify-center shadow-2xl"
              whileHover={{ scale: 1.1 }}
              animate={{ boxShadow: ["0 0 0 0px rgba(255,215,0,0.4)", "0 0 0 20px rgba(255,215,0,0)"] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Play size={32} className="text-modu-bg ml-1" fill="#0f0e1a" />
            </motion.div>

            <p className="text-white/60 text-sm font-medium">Watch: Patch Swap in 60 Seconds</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
