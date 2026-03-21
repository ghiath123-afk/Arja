"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BOX_CONTENTS = [
  { label: "3 Exclusive Patches", icon: "✦", rarity: "Rare" },
  { label: "Limited Gold Cap", icon: "🧢", rarity: "Ultra Rare" },
  { label: "Holographic Patch Set", icon: "🌈", rarity: "Legendary" },
  { label: "Mystery Sticker Pack", icon: "⭐", rarity: "Common" },
];

export default function MysteryBox() {
  const [opened, setOpened] = useState(false);
  const [revealed, setRevealed] = useState<(typeof BOX_CONTENTS)[0] | null>(null);
  const [shaking, setShaking] = useState(false);

  const handleOpen = () => {
    if (opened) {
      setOpened(false);
      setRevealed(null);
      return;
    }
    setShaking(true);
    setTimeout(() => {
      setShaking(false);
      setOpened(true);
      setRevealed(BOX_CONTENTS[Math.floor(Math.random() * BOX_CONTENTS.length)]);
    }, 600);
  };

  return (
    <section
      id="mystery"
      className="py-20 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #1a0533 0%, #2d0a6b 60%, #1a0533 100%)" }}
    >
      {/* Sparkles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-modu-yellow text-lg pointer-events-none"
          style={{
            left: `${8 + i * 8}%`,
            top: `${10 + (i % 3) * 30}%`,
          }}
          animate={{ opacity: [0, 1, 0], scale: [0.5, 1.2, 0.5] }}
          transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
        >
          ✦
        </motion.div>
      ))}

      <div className="max-w-5xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 bg-modu-yellow/10 border border-modu-yellow/40 rounded-full px-5 py-2 mb-6">
          <span className="text-modu-yellow text-xs font-black tracking-widest">LIMITED DROP</span>
        </div>
        <h2 className="text-5xl md:text-6xl font-black text-white mb-2">
          Mystery <span className="text-modu-yellow">Box</span>
        </h2>
        <p className="text-gray-300 max-w-md mx-auto mb-10 text-base">
          Each mystery box contains exclusive caps, patches, and surprises you won&apos;t find anywhere else. Limited quantities — once they&apos;re gone, they&apos;re gone.
        </p>

        <div className="flex flex-col items-center gap-8">
          {/* Box */}
          <motion.div
            animate={shaking ? { rotate: [-5, 5, -5, 5, 0] } : {}}
            transition={{ duration: 0.5 }}
            className="relative cursor-pointer"
            onClick={handleOpen}
          >
            <motion.div
              className="w-40 h-40 rounded-2xl flex flex-col items-center justify-center shadow-2xl relative overflow-hidden"
              style={{ background: "linear-gradient(135deg, #FFD700 0%, #e6b800 100%)" }}
              whileHover={{ scale: 1.08, rotate: 2 }}
              whileTap={{ scale: 0.95 }}
              animate={opened ? { rotateY: 180, opacity: 0 } : {}}
              transition={{ duration: 0.4 }}
            >
              <span className="text-6xl">{opened ? "🎁" : "❓"}</span>
              <span className="text-modu-bg text-xs font-black mt-1 tracking-widest">
                {opened ? "OPENED!" : "OPEN ME"}
              </span>
              {/* Shine effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent pointer-events-none" />
            </motion.div>
          </motion.div>

          {/* Revealed content */}
          <AnimatePresence>
            {revealed && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ type: "spring", damping: 15 }}
                className="card-gradient rounded-2xl p-6 max-w-xs w-full border border-modu-yellow/40"
              >
                <div className="text-5xl mb-3">{revealed.icon}</div>
                <div
                  className="text-xs font-black px-3 py-1 rounded-full inline-block mb-2 tracking-widest"
                  style={{
                    background:
                      revealed.rarity === "Legendary"
                        ? "linear-gradient(135deg, #ff6ec7, #FFD700)"
                        : revealed.rarity === "Ultra Rare"
                        ? "#6B21A8"
                        : revealed.rarity === "Rare"
                        ? "#2563eb"
                        : "#374151",
                    color: "#ffffff",
                  }}
                >
                  {revealed.rarity}
                </div>
                <p className="text-white font-black text-xl">{revealed.label}</p>
                <p className="text-gray-400 text-sm mt-1">You got lucky! 🎉</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Info cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-2xl">
            {[
              { icon: "🎲", title: "Random Drop", desc: "Every box is unique" },
              { icon: "🔥", title: "Ultra Limited", desc: "Only 50 boxes available" },
              { icon: "💎", title: "Exclusive Items", desc: "Store-exclusive patches" },
            ].map((item) => (
              <div key={item.title} className="card-gradient rounded-xl p-4 border border-white/10">
                <div className="text-2xl mb-2">{item.icon}</div>
                <p className="text-white font-bold text-sm">{item.title}</p>
                <p className="text-gray-400 text-xs mt-0.5">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full max-w-sm">
            <button className="btn-yellow flex-1 py-4 rounded-2xl text-sm font-black tracking-widest">
              BUY MYSTERY BOX — $35
            </button>
            <button
              onClick={handleOpen}
              className="flex-1 py-4 rounded-2xl text-sm font-black tracking-widest border border-modu-yellow/50 text-modu-yellow hover:bg-modu-yellow/10 transition-colors"
            >
              {opened ? "TRY AGAIN" : "PREVIEW ❓"}
            </button>
          </div>

          {/* Live counter */}
          <motion.div
            className="flex items-center gap-2 text-sm text-gray-400"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
            <span>
              <span className="text-white font-bold">23</span> boxes sold this hour •{" "}
              <span className="text-modu-yellow font-bold">12 remaining</span>
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
