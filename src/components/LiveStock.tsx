"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, Users, Zap } from "lucide-react";

type Activity = {
  id: number;
  name: string;
  item: string;
  action: string;
  time: string;
  color: string;
};

const NAMES = ["Alex K.", "Jordan M.", "Sam T.", "Riley P.", "Casey L.", "Drew B.", "Morgan V.", "Quinn A."];
const ITEMS = [
  "White Classic Snapback",
  "Midnight Cap Black",
  "Royal Purple Cap",
  "Golden Hour Cap",
  "Patch Pack White Bag",
  "Mystery Box",
  "Holographic Patch Set",
  "Navy Cruiser Cap",
];
const ACTIONS = ["just purchased", "added to cart", "is viewing", "just pre-ordered"];

function randomActivity(id: number): Activity {
  const mins = Math.floor(Math.random() * 5) + 1;
  return {
    id,
    name: NAMES[Math.floor(Math.random() * NAMES.length)],
    item: ITEMS[Math.floor(Math.random() * ITEMS.length)],
    action: ACTIONS[Math.floor(Math.random() * ACTIONS.length)],
    time: `${mins}m ago`,
    color: ["#FFD700", "#9333ea", "#16a34a", "#2563eb"][Math.floor(Math.random() * 4)],
  };
}

const STOCK_ITEMS = [
  { name: "White Classic Snapback", stock: 3, max: 50, hot: true },
  { name: "Royal Purple Cap", stock: 2, max: 30, hot: true },
  { name: "Mystery Box", stock: 12, max: 50, hot: true },
  { name: "Holographic Patch Set", stock: 8, max: 100, hot: false },
  { name: "Patch Pack White Bag", stock: 6, max: 40, hot: false },
  { name: "Olive Forest Cap", stock: 4, max: 25, hot: true },
];

export default function LiveStock() {
  const [feed, setFeed] = useState<Activity[]>(() =>
    Array.from({ length: 3 }, (_, i) => randomActivity(i))
  );
  const [counter, setCounter] = useState(3);
  const [visitors, setVisitors] = useState(247);

  // Simulate live activity
  useEffect(() => {
    const interval = setInterval(() => {
      setFeed((prev) => {
        const next = [randomActivity(Date.now()), ...prev].slice(0, 4);
        return next;
      });
      setCounter((c) => c + 1);
      setVisitors((v) => v + Math.floor(Math.random() * 3) - 1);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16" style={{ background: "#0f0e1a" }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <motion.span
                className="w-2.5 h-2.5 rounded-full bg-green-400 inline-block"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
              <span className="text-green-400 text-xs font-bold tracking-widest uppercase">Live</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-white">Stock & Activity</h2>
            <div className="section-divider mt-2" />
          </div>

          {/* Live stats */}
          <div className="flex gap-4">
            <div className="card-gradient rounded-2xl px-5 py-3 flex items-center gap-3">
              <Users size={18} className="text-modu-yellow" />
              <div>
                <p className="text-white font-black text-lg">{visitors}</p>
                <p className="text-gray-400 text-xs">Browsing now</p>
              </div>
            </div>
            <div className="card-gradient rounded-2xl px-5 py-3 flex items-center gap-3">
              <TrendingUp size={18} className="text-green-400" />
              <div>
                <p className="text-white font-black text-lg">{counter}</p>
                <p className="text-gray-400 text-xs">Orders today</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Stock levels */}
          <div className="card-gradient rounded-2xl p-6">
            <h3 className="text-white font-bold mb-5 text-sm tracking-wide uppercase flex items-center gap-2">
              <Zap size={14} className="text-modu-yellow" />
              Live Stock Levels
            </h3>
            <div className="space-y-4">
              {STOCK_ITEMS.map((item) => {
                const pct = (item.stock / item.max) * 100;
                const isLow = item.stock <= 5;
                const barColor = isLow ? "#ef4444" : item.stock <= 15 ? "#f97316" : "#16a34a";

                return (
                  <div key={item.name}>
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-white text-sm font-medium">{item.name}</span>
                        {item.hot && (
                          <span className="text-[10px] font-bold text-orange-400 bg-orange-900/30 px-1.5 py-0.5 rounded-full">
                            🔥 HOT
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        <motion.span
                          className="font-black text-sm"
                          style={{ color: barColor }}
                          animate={isLow ? { opacity: [1, 0.5, 1] } : {}}
                          transition={{ duration: 1, repeat: Infinity }}
                        >
                          {item.stock}
                        </motion.span>
                        <span className="text-gray-500 text-xs">/{item.max}</span>
                      </div>
                    </div>
                    <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: barColor, width: `${pct}%` }}
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Live activity feed */}
          <div className="card-gradient rounded-2xl p-6">
            <h3 className="text-white font-bold mb-5 text-sm tracking-wide uppercase flex items-center gap-2">
              <motion.span
                className="w-2 h-2 rounded-full bg-green-400 inline-block"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
              Live Activity
            </h3>
            <div className="space-y-3 overflow-hidden" style={{ minHeight: 280 }}>
              <AnimatePresence mode="popLayout">
                {feed.map((activity) => (
                  <motion.div
                    key={activity.id}
                    layout
                    initial={{ opacity: 0, x: -20, height: 0 }}
                    animate={{ opacity: 1, x: 0, height: "auto" }}
                    exit={{ opacity: 0, x: 20, height: 0 }}
                    transition={{ duration: 0.4 }}
                    className="flex items-start gap-3 p-3 rounded-xl"
                    style={{ background: "rgba(255,255,255,0.03)" }}
                  >
                    {/* Avatar */}
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0"
                      style={{ background: activity.color, color: activity.color === "#FFD700" ? "#0f0e1a" : "#ffffff" }}
                    >
                      {activity.name[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white">
                        <span className="font-bold">{activity.name}</span>{" "}
                        <span className="text-gray-400">{activity.action}</span>
                      </p>
                      <p className="text-xs text-modu-yellow font-semibold truncate">{activity.item}</p>
                    </div>
                    <span className="text-gray-500 text-xs flex-shrink-0">{activity.time}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
