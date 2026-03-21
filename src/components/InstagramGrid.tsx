"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Instagram } from "lucide-react";

const POSTS = [
  { id: 1, bg: "linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%)", cap: "#1a1a1a", accent: "#FFD700", patches: ["M", "O"] },
  { id: 2, bg: "linear-gradient(135deg, #f0ebe0 0%, #e8e0d0 100%)", cap: "#e8dcc8", accent: "#6B21A8", patches: ["D", "U"] },
  { id: 3, bg: "linear-gradient(135deg, #888 0%, #aaa 100%)", cap: "#888888", accent: "#FFD700", patches: ["★"] },
  { id: 4, bg: "linear-gradient(135deg, #0d1a33 0%, #1a2f55 100%)", cap: "#1a2a4a", accent: "#FFD700", patches: ["M"] },
  { id: 5, bg: "linear-gradient(135deg, #4c1d95 0%, #7c3aed 100%)", cap: "#6B21A8", accent: "#FFD700", patches: ["V", "I", "P"] },
  { id: 6, bg: "linear-gradient(135deg, #e6b800 0%, #FFD700 100%)", cap: "#FFD700", accent: "#1a1a1a", patches: ["Y"] },
];

function MiniCapPost({ post }: { post: (typeof POSTS)[0] }) {
  return (
    <div className="flex flex-col items-center py-4 px-2">
      <div
        className="w-20 h-13 rounded-t-full relative"
        style={{ background: post.cap, border: "2px solid rgba(255,255,255,0.1)", height: 52 }}
      >
        <div className="absolute top-3 left-1/2 -translate-x-1/2 flex gap-1">
          {post.patches.map((l, i) => (
            <div
              key={i}
              className="w-5 h-5 rounded text-[9px] font-black flex items-center justify-center shadow"
              style={{
                background: post.accent,
                color: post.accent === "#FFD700" ? "#0f0e1a" : "#FFD700",
              }}
            >
              {l}
            </div>
          ))}
        </div>
      </div>
      <div
        className="w-24 h-3 rounded-b-full"
        style={{ background: post.cap, filter: "brightness(0.75)" }}
      />
    </div>
  );
}

export default function InstagramGrid() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    scrollRef.current?.scrollBy({ left: dir === "left" ? -220 : 220, behavior: "smooth" });
  };

  return (
    <section className="py-16 bg-modu-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <div className="text-center flex-1">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Instagram size={20} className="text-modu-yellow" />
              <h2 className="text-2xl md:text-3xl font-black text-white">Say Hi On Instagram</h2>
            </div>
            <p className="text-modu-yellow font-medium text-sm">
              @moduwear — Tag us to be featured ✦
            </p>
          </div>
          <div className="flex gap-2 flex-shrink-0">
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

        <div ref={scrollRef} className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
          {POSTS.map((post, i) => (
            <motion.div
              key={post.id}
              className="flex-shrink-0 rounded-2xl overflow-hidden cursor-pointer group relative"
              style={{ width: 200, height: 200, background: post.bg }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ scale: 1.03 }}
            >
              <MiniCapPost post={post} />
              {/* Instagram overlay on hover */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 flex items-center justify-center transition-all">
                <Instagram
                  size={28}
                  className="text-white opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
