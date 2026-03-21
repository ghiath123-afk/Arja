"use client";

import { useState } from "react";
import { ShoppingBag, User, Menu, X } from "lucide-react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="flex items-center gap-1">
              <div className="w-10 h-10 bg-modu-yellow rounded-sm flex items-center justify-center font-black text-modu-bg text-lg leading-none">
                <span className="font-black" style={{ fontFamily: "Arial Black, sans-serif" }}>
                  mo<br />du
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-10">
            <a
              href="#caps"
              className="text-white font-semibold hover:text-modu-yellow transition-colors text-sm tracking-wide"
            >
              Caps
            </a>
            <a
              href="#bags"
              className="text-white font-semibold hover:text-modu-yellow transition-colors text-sm tracking-wide"
            >
              Bags
            </a>
            <a
              href="#patches"
              className="text-white font-semibold hover:text-modu-yellow transition-colors text-sm tracking-wide"
            >
              Patches
            </a>
            <a
              href="#mystery"
              className="text-white font-semibold hover:text-modu-yellow transition-colors text-sm tracking-wide"
            >
              Mystery Box
            </a>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <button className="text-white hover:text-modu-yellow transition-colors">
              <User size={20} />
            </button>
            <button className="text-white hover:text-modu-yellow transition-colors relative">
              <ShoppingBag size={20} />
              <span className="absolute -top-1.5 -right-1.5 bg-modu-yellow text-modu-bg text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </button>
            <button
              className="md:hidden text-white hover:text-modu-yellow transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-black/95 border-t border-white/10 px-6 py-4 flex flex-col gap-4">
          {["Caps", "Bags", "Patches", "Mystery Box"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              className="text-white font-semibold text-base hover:text-modu-yellow transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
