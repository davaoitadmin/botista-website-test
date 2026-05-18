"use client";

import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 20;
      const y = (clientY / innerHeight - 0.5) * 20;
      heroRef.current.style.backgroundPosition = `${50 + x * 0.3}% ${50 + y * 0.3}%`;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-charcoal"
    >
      {/* Background layers */}
      <div
        ref={heroRef}
        className="absolute inset-0 transition-[background-position] duration-700 ease-out"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 80% 60% at 50% 40%, rgba(201,168,76,0.08) 0%, transparent 70%),
            radial-gradient(ellipse 40% 40% at 20% 80%, rgba(201,168,76,0.05) 0%, transparent 60%),
            radial-gradient(ellipse 40% 40% at 80% 20%, rgba(201,168,76,0.04) 0%, transparent 60%)
          `,
        }}
      />

      {/* Geometric grid */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(201,168,76,0.4) 1px, transparent 1px),
            linear-gradient(90deg, rgba(201,168,76,0.4) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Corner accents */}
      <div className="absolute top-24 left-8 w-16 h-16 border-l border-t border-gold/30" />
      <div className="absolute top-24 right-8 w-16 h-16 border-r border-t border-gold/30" />
      <div className="absolute bottom-24 left-8 w-16 h-16 border-l border-b border-gold/30" />
      <div className="absolute bottom-24 right-8 w-16 h-16 border-r border-b border-gold/30" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Eyebrow */}
        <div className="animate-fade-in-up flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-12 bg-gold/60" />
          <span
            className="text-xs tracking-[0.4em] uppercase text-gold/80 font-light"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Introducing Botista
          </span>
          <div className="h-px w-12 bg-gold/60" />
        </div>

        {/* Headline */}
        <h1
          className="animate-fade-in-up animate-delay-200 text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight mb-6"
          style={{ fontFamily: "var(--font-playfair-display)", color: "#F9F6EE" }}
        >
          The Future of
          <br />
          <span className="gold-shimmer">Coffee is Here.</span>
        </h1>

        {/* Subtitle */}
        <p
          className="animate-fade-in-up animate-delay-400 text-lg md:text-xl text-white/55 max-w-2xl mx-auto leading-relaxed mb-12 font-light"
          style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontSize: "1.35rem" }}
        >
          Botista is an AI-powered barista that learns your palate, masters your preferences,
          and crafts your perfect cup — every single time.
        </p>

        {/* CTAs */}
        <div className="animate-fade-in-up animate-delay-600 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#features"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#features")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn-gold px-10 py-4 text-sm tracking-[0.25em] uppercase bg-gold text-charcoal font-medium hover:bg-gold-light transition-all duration-300 cursor-pointer"
          >
            Discover Botista
          </a>
          <a
            href="#how-it-works"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#how-it-works")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-10 py-4 text-sm tracking-[0.25em] uppercase border border-white/25 text-white/70 hover:border-gold/60 hover:text-gold transition-all duration-300 cursor-pointer"
          >
            How It Works
          </a>
        </div>

        {/* Stats row */}
        <div className="animate-fade-in-up animate-delay-600 mt-20 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          {[
            { value: "200+", label: "Recipes" },
            { value: "AI", label: "Personalised" },
            { value: "∞", label: "Perfection" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="text-3xl md:text-4xl font-bold text-gold mb-1"
                style={{ fontFamily: "var(--font-playfair-display)" }}
              >
                {stat.value}
              </div>
              <div className="text-xs tracking-[0.3em] uppercase text-white/40 font-light">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 animate-bounce">
        <span className="text-xs tracking-[0.3em] uppercase">Scroll</span>
        <ChevronDown size={16} />
      </div>
    </section>
  );
}
