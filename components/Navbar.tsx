"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Experience", href: "#experience" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-charcoal/95 backdrop-blur-md border-b border-gold/20 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-3 group"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <div className="w-8 h-8 relative">
            <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="16" cy="16" r="15" stroke="#C9A84C" strokeWidth="1.5" />
              <path
                d="M10 22 C10 22 11 12 16 10 C21 8 22 14 22 14"
                stroke="#C9A84C"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M22 14 C24 14 26 16 25 18 C24 20 22 20 22 20 L10 20"
                stroke="#C9A84C"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M8 22 H24"
                stroke="#C9A84C"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <circle cx="16" cy="6" r="1.5" fill="#C9A84C" opacity="0.7" />
              <circle cx="20" cy="5" r="1" fill="#C9A84C" opacity="0.5" />
              <circle cx="12" cy="5" r="1" fill="#C9A84C" opacity="0.5" />
            </svg>
          </div>
          <span
            className="text-xl tracking-[0.2em] uppercase font-light"
            style={{ fontFamily: "var(--font-playfair-display)", color: "#C9A84C" }}
          >
            Botista
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNavClick(link.href)}
                className="text-sm tracking-widest uppercase text-white/70 hover:text-gold transition-colors duration-300 cursor-pointer font-light"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          onClick={() => handleNavClick("#contact")}
          className="hidden md:block btn-gold text-sm tracking-widest uppercase px-6 py-2.5 border border-gold text-gold hover:bg-gold hover:text-charcoal transition-all duration-300 cursor-pointer"
        >
          Reserve Yours
        </button>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-gold p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-charcoal/98 backdrop-blur-md border-t border-gold/20 px-6 py-6 flex flex-col gap-6">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-sm tracking-widest uppercase text-white/70 hover:text-gold transition-colors text-left cursor-pointer font-light"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick("#contact")}
            className="btn-gold text-sm tracking-widest uppercase px-6 py-3 border border-gold text-gold hover:bg-gold hover:text-charcoal transition-all duration-300 w-full text-center cursor-pointer"
          >
            Reserve Yours
          </button>
        </div>
      </div>
    </nav>
  );
}
