import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { storeInfo } from "../data/storeData";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Brands", href: "#brands" },
  { label: "Products", href: "#products" },
  { label: "Why Us", href: "#why-us" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0a1f0f] shadow-lg shadow-black/30 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3">
          <img
            src="/logo.jpg"
            alt="Ahmed Bazaar Logo"
            className="h-10 w-10 rounded-full object-cover border border-[#c9a84c]/40"
          />
          <div className="leading-tight">
            <p className="text-[#c9a84c] font-bold text-lg tracking-wide">Ahmed Bazaar</p>
            <p className="text-[#a3b89a] text-xs tracking-widest uppercase">Meena Bazaar, Mysuru</p>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#d4e8cc] hover:text-[#c9a84c] transition-colors duration-200 tracking-wide"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={`https://wa.me/${storeInfo.whatsapp[0]}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 bg-[#c9a84c] hover:bg-[#b8953d] text-[#0a1f0f] font-semibold text-sm px-4 py-2 rounded-full transition-colors duration-200"
        >
          <Phone size={14} />
          Order on WhatsApp
        </a>

        <button
          className="md:hidden text-[#c9a84c]"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#0a1f0f] border-t border-[#c9a84c]/20 px-4 py-4">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[#d4e8cc] hover:text-[#c9a84c] transition-colors py-1 border-b border-[#1a3a20]"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href={`https://wa.me/${storeInfo.whatsapp[0]}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#c9a84c] text-[#0a1f0f] font-semibold text-sm px-4 py-2 rounded-full mt-2"
            >
              <Phone size={14} />
              Order on WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
