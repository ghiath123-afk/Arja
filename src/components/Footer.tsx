import { Instagram, Facebook } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-modu-yellow py-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {/* Logo */}
          <div className="col-span-2 md:col-span-1">
            <div
              className="w-16 h-16 rounded-xl bg-modu-bg flex items-center justify-center font-black text-modu-yellow text-xl mb-3"
              style={{ fontFamily: "Arial Black, sans-serif" }}
            >
              <span className="leading-none text-center">
                mo<br />du
              </span>
            </div>
            <p className="text-modu-bg text-sm font-medium max-w-[180px]">
              Make it you. Swap, collect & share your MODU style.
            </p>
          </div>

          {/* Menu */}
          <div>
            <h4 className="font-black text-modu-bg text-sm mb-3 tracking-wide uppercase">Menu</h4>
            <ul className="space-y-2">
              {["Home", "Caps", "Bags", "Patches", "Mystery Box"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-modu-bg/80 text-sm hover:text-modu-bg transition-colors font-medium"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-black text-modu-bg text-sm mb-3 tracking-wide uppercase">Support</h4>
            <ul className="space-y-2">
              {["FAQ", "Delivery", "Orders", "Returns", "Submit A Request"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-modu-bg/80 text-sm hover:text-modu-bg transition-colors font-medium"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* My Account */}
          <div>
            <h4 className="font-black text-modu-bg text-sm mb-3 tracking-wide uppercase">My Account</h4>
            <ul className="space-y-2">
              {["Login", "Register", "Order History", "Wishlist"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-modu-bg/80 text-sm hover:text-modu-bg transition-colors font-medium"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-modu-bg/20 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-xs text-modu-bg/70 flex-wrap justify-center">
            <span>© {year} Modu. All Rights Reserved.</span>
            <a href="#" className="hover:text-modu-bg transition-colors">Terms & Conditions</a>
            <a href="#" className="hover:text-modu-bg transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-modu-bg transition-colors">Privacy Notice</a>
            <a href="#" className="hover:text-modu-bg transition-colors">Cookie Policy</a>
          </div>

          {/* Social + Payment */}
          <div className="flex items-center gap-4">
            {/* Payment icons placeholder */}
            <div className="flex gap-2">
              {["MC", "VS", "PP", "AE"].map((p) => (
                <div
                  key={p}
                  className="bg-modu-bg/20 rounded px-2 py-1 text-[10px] font-black text-modu-bg"
                >
                  {p}
                </div>
              ))}
            </div>
            {/* Social icons */}
            <div className="flex gap-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 rounded-full bg-modu-bg/20 flex items-center justify-center hover:bg-modu-bg/40 transition-colors"
              >
                <Instagram size={14} className="text-modu-bg" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 rounded-full bg-modu-bg/20 flex items-center justify-center hover:bg-modu-bg/40 transition-colors"
              >
                <Facebook size={14} className="text-modu-bg" />
              </a>
              {/* TikTok icon */}
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 rounded-full bg-modu-bg/20 flex items-center justify-center hover:bg-modu-bg/40 transition-colors text-modu-bg"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.55a8.17 8.17 0 0 0 4.78 1.53V6.64a4.85 4.85 0 0 1-1.01.05Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
