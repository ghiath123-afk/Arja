"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, CheckCircle2, Lock, Star } from "lucide-react";

type Step = "idle" | "loading" | "success" | "error";

export default function EmailWaitlist() {
  const [email, setEmail] = useState("");
  const [step, setStep] = useState<Step>("idle");
  const [memberCount] = useState(1247);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;
    setStep("loading");
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1600));
    setStep("success");
  };

  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0f0e1a 0%, #1a0533 50%, #0f0e1a 100%)" }}
    >
      {/* Decorative rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-purple-500/10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-purple-500/5 pointer-events-none" />

      <div className="max-w-2xl mx-auto px-6 text-center relative">
        {/* Lock icon */}
        <motion.div
          className="w-16 h-16 rounded-2xl bg-modu-purple/20 border border-modu-purple/40 flex items-center justify-center mx-auto mb-6"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <Lock size={28} className="text-modu-yellow" />
        </motion.div>

        <div className="inline-flex items-center gap-2 bg-modu-yellow/10 border border-modu-yellow/30 rounded-full px-5 py-2 mb-5">
          <Star size={12} className="text-modu-yellow" fill="#FFD700" />
          <span className="text-modu-yellow text-xs font-black tracking-widest">EXCLUSIVE ACCESS</span>
          <Star size={12} className="text-modu-yellow" fill="#FFD700" />
        </div>

        <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
          Join the <span className="text-modu-yellow">MODU</span><br />Inner Circle
        </h2>
        <p className="text-gray-400 text-base mb-3 leading-relaxed">
          The MODU store is invite-only for now. Sign up to get early access, exclusive drops, and first pick on new caps and patches before they go public.
        </p>

        {/* Member count */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="flex -space-x-2">
            {["#FFD700", "#9333ea", "#2563eb", "#16a34a"].map((c, i) => (
              <div
                key={i}
                className="w-7 h-7 rounded-full border-2 border-modu-bg flex items-center justify-center text-[10px] font-black"
                style={{ background: c, color: c === "#FFD700" ? "#0f0e1a" : "#ffffff" }}
              >
                {["A", "M", "J", "S"][i]}
              </div>
            ))}
          </div>
          <span className="text-gray-400 text-sm">
            <span className="text-white font-bold">{memberCount.toLocaleString()}</span> members approved
          </span>
        </div>

        {/* Form */}
        <AnimatePresence mode="wait">
          {step === "success" ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="card-gradient rounded-3xl p-8 border border-green-500/30"
            >
              <CheckCircle2 size={48} className="text-green-400 mx-auto mb-4" />
              <h3 className="text-white text-2xl font-black mb-2">You&apos;re on the list! 🎉</h3>
              <p className="text-gray-400 text-sm">
                We&apos;ll review your request and send an invite to{" "}
                <span className="text-modu-yellow font-semibold">{email}</span> within 24–48 hours.
              </p>
              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-500">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                Access approvals sent Mon–Fri
              </div>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="relative flex-1">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="w-full pl-11 pr-4 py-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-modu-yellow/50 focus:bg-white/8 transition-all text-sm"
                />
              </div>
              <button
                type="submit"
                disabled={step === "loading"}
                className="btn-yellow px-8 py-4 rounded-2xl text-sm font-black tracking-widest flex-shrink-0 relative overflow-hidden disabled:opacity-70"
              >
                {step === "loading" ? (
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="inline-block"
                  >
                    ⟳
                  </motion.span>
                ) : (
                  "REQUEST ACCESS"
                )}
              </button>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Perks */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10">
          {[
            { icon: "🚀", title: "Early Access", desc: "Shop before public launch" },
            { icon: "🎁", title: "Exclusive Drops", desc: "Members-only limited items" },
            { icon: "💰", title: "Founding Discount", desc: "20% off your first order" },
          ].map((perk) => (
            <div
              key={perk.title}
              className="card-gradient rounded-xl p-4 border border-white/5 text-left"
            >
              <div className="text-2xl mb-2">{perk.icon}</div>
              <p className="text-white font-bold text-sm">{perk.title}</p>
              <p className="text-gray-500 text-xs mt-0.5">{perk.desc}</p>
            </div>
          ))}
        </div>

        <p className="text-gray-600 text-xs mt-6">
          No spam. Unsubscribe anytime. Your data is never sold or shared.
        </p>
      </div>
    </section>
  );
}
