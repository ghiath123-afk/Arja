"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const REVIEWS = [
  {
    id: 1,
    name: "Alex K.",
    avatar: "#FFD700",
    initials: "AK",
    title: "Game changer!",
    body: "I bought the white cap and got 10 patches. Changed my look three times in one week. The magnetic system is so satisfying.",
    stars: 5,
    verified: true,
  },
  {
    id: 2,
    name: "Jordan M.",
    avatar: "#9333ea",
    initials: "JM",
    title: "Love the concept",
    body: "Finally a brand that gets it. The patches stick perfectly and the cap quality is excellent. Already ordered two more.",
    stars: 5,
    verified: true,
  },
  {
    id: 3,
    name: "Sam T.",
    avatar: "#2563eb",
    initials: "ST",
    title: "Obsessed with MODU",
    body: "Got the mystery box and received the holographic patch set. Worth every penny. The 3D viewer on the site is also insane.",
    stars: 5,
    verified: true,
  },
  {
    id: 4,
    name: "Riley P.",
    avatar: "#16a34a",
    initials: "RP",
    title: "Perfect gift idea",
    body: "Bought the navy bag and some letter patches for my partner. They could not stop playing with the combinations. Best gift ever.",
    stars: 5,
    verified: true,
  },
  {
    id: 5,
    name: "Casey L.",
    avatar: "#dc2626",
    initials: "CL",
    title: "Ships fast",
    body: "Ordered Monday, arrived Wednesday. Cap is solid quality and the patches look exactly like on the 3D preview. Impressed.",
    stars: 4,
    verified: true,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <span key={i} className={i < count ? "text-modu-yellow" : "text-gray-600"}>
          ★
        </span>
      ))}
    </div>
  );
}

export default function Reviews() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    scrollRef.current?.scrollBy({ left: dir === "left" ? -280 : 280, behavior: "smooth" });
  };

  return (
    <section className="py-16" style={{ background: "#12102a" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-white">Features Review</h2>
            <div className="flex items-center gap-2 mt-2">
              <Stars count={5} />
              <span className="text-modu-yellow font-bold text-sm">Rated 4.9</span>
              <span className="text-gray-500 text-sm">(128 Reviews)</span>
            </div>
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

        <div ref={scrollRef} className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
          {REVIEWS.map((review, i) => (
            <motion.div
              key={review.id}
              className="card-gradient rounded-2xl p-5 flex-shrink-0 cursor-default"
              style={{ width: 260 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              {/* Avatar */}
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-black mb-4"
                style={{ background: review.avatar, color: review.avatar === "#FFD700" ? "#0f0e1a" : "#ffffff" }}
              >
                {review.initials}
              </div>

              <h4 className="text-white font-black text-base mb-1">{review.title}</h4>
              <p className="text-gray-400 text-sm leading-relaxed mb-3">{review.body}</p>

              <div className="flex items-center justify-between">
                <div>
                  <Stars count={review.stars} />
                  <p className="text-gray-500 text-xs mt-1">{review.name}</p>
                </div>
                {review.verified && (
                  <span className="text-[10px] text-green-400 bg-green-900/30 px-2 py-0.5 rounded-full font-bold">
                    ✓ Verified
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
