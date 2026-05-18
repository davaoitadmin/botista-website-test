"use client";

import { useEffect, useRef } from "react";
import { Award, Coffee, Zap } from "lucide-react";

const pillars = [
  {
    icon: Award,
    title: "Crafted to Endure",
    body: "Precision-machined from aircraft-grade aluminium with a matte obsidian finish. Botista is as beautiful on your countertop as it is brilliant in operation.",
  },
  {
    icon: Coffee,
    title: "Barista Intelligence",
    body: "Trained on millions of data points from master baristas across three continents, Botista's AI encapsulates decades of craft into a single device.",
  },
  {
    icon: Zap,
    title: "Instant Readiness",
    body: "Cold-start to brew-ready in under 45 seconds. Botista's thermal management system maintains optimal temperature without wasting a single watt.",
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    const els = sectionRef.current?.querySelectorAll(".reveal");
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" className="py-28 md:py-36 relative overflow-hidden" ref={sectionRef}>
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 100% 80% at 50% 50%, rgba(201,168,76,0.04) 0%, rgba(10,10,10,0) 70%), #141414",
        }}
      />
      <div className="gold-divider absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="reveal text-center mb-20">
          <p
            className="text-xs tracking-[0.4em] uppercase text-gold/70 mb-4 font-light"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            The Botista Story
          </p>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-cream leading-tight mb-8"
            style={{ fontFamily: "var(--font-playfair-display)" }}
          >
            Built Around
            <br />
            <span className="text-gold-gradient">Your Ritual.</span>
          </h2>
          <p
            className="text-white/50 max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.2rem", fontStyle: "italic" }}
          >
            Coffee is not just a drink — it is a moment. A pause. A ritual.
            Botista was born from a single belief: that ritual deserves perfection.
          </p>
        </div>

        {/* Split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Left: Visual */}
          <div className="reveal order-2 lg:order-1">
            <div className="relative">
              {/* Machine visual placeholder */}
              <div
                className="aspect-square max-w-lg mx-auto relative flex items-center justify-center"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(201,168,76,0.1) 0%, rgba(20,20,20,0.8) 70%)",
                  border: "1px solid rgba(201,168,76,0.15)",
                }}
              >
                {/* Abstract machine representation */}
                <div className="relative">
                  <svg
                    viewBox="0 0 300 360"
                    className="w-64 h-72 mx-auto"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {/* Machine body */}
                    <rect
                      x="40"
                      y="60"
                      width="220"
                      height="260"
                      rx="12"
                      stroke="rgba(201,168,76,0.5)"
                      strokeWidth="1.5"
                      fill="rgba(201,168,76,0.03)"
                    />
                    {/* Top panel */}
                    <rect
                      x="40"
                      y="60"
                      width="220"
                      height="60"
                      rx="12"
                      stroke="rgba(201,168,76,0.4)"
                      strokeWidth="1.5"
                      fill="rgba(201,168,76,0.05)"
                    />
                    {/* Display screen */}
                    <rect
                      x="70"
                      y="80"
                      width="100"
                      height="24"
                      rx="4"
                      stroke="rgba(201,168,76,0.6)"
                      strokeWidth="1"
                      fill="rgba(201,168,76,0.08)"
                    />
                    <line
                      x1="80"
                      y1="92"
                      x2="160"
                      y2="92"
                      stroke="rgba(201,168,76,0.4)"
                      strokeWidth="0.8"
                    />
                    {/* Power button */}
                    <circle
                      cx="220"
                      cy="91"
                      r="10"
                      stroke="rgba(201,168,76,0.5)"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M220 85 L220 88 M216 87 A6 6 0 1 0 224 87"
                      stroke="rgba(201,168,76,0.7)"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                    {/* Brew head */}
                    <circle
                      cx="150"
                      cy="170"
                      r="40"
                      stroke="rgba(201,168,76,0.4)"
                      strokeWidth="1.5"
                      fill="rgba(201,168,76,0.03)"
                    />
                    <circle
                      cx="150"
                      cy="170"
                      r="28"
                      stroke="rgba(201,168,76,0.3)"
                      strokeWidth="1"
                      fill="rgba(201,168,76,0.02)"
                    />
                    <circle cx="150" cy="170" r="6" fill="rgba(201,168,76,0.6)" />
                    {/* Drip */}
                    <path
                      d="M144 210 Q150 225 156 210"
                      stroke="rgba(201,168,76,0.35)"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    {/* Cup tray */}
                    <rect
                      x="80"
                      y="280"
                      width="140"
                      height="12"
                      rx="3"
                      stroke="rgba(201,168,76,0.4)"
                      strokeWidth="1.2"
                      fill="rgba(201,168,76,0.05)"
                    />
                    {/* Cup */}
                    <path
                      d="M120 280 L115 312 Q150 320 185 312 L180 280"
                      stroke="rgba(201,168,76,0.5)"
                      strokeWidth="1.2"
                      fill="rgba(201,168,76,0.04)"
                    />
                    {/* Side controls */}
                    <rect
                      x="250"
                      y="130"
                      width="8"
                      height="40"
                      rx="4"
                      fill="rgba(201,168,76,0.3)"
                    />
                    <rect
                      x="250"
                      y="180"
                      width="8"
                      height="25"
                      rx="4"
                      fill="rgba(201,168,76,0.2)"
                    />
                    {/* Steam */}
                    <path
                      d="M140 55 Q135 45 140 35 Q145 25 140 15"
                      stroke="rgba(201,168,76,0.3)"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <path
                      d="M150 55 Q145 45 150 35 Q155 25 150 15"
                      stroke="rgba(201,168,76,0.25)"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <path
                      d="M160 55 Q155 45 160 35 Q165 25 160 15"
                      stroke="rgba(201,168,76,0.2)"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </svg>
                </div>

                {/* Corner decorations */}
                <div className="absolute top-4 left-4 w-8 h-8 border-l border-t border-gold/40" />
                <div className="absolute top-4 right-4 w-8 h-8 border-r border-t border-gold/40" />
                <div className="absolute bottom-4 left-4 w-8 h-8 border-l border-b border-gold/40" />
                <div className="absolute bottom-4 right-4 w-8 h-8 border-r border-b border-gold/40" />
              </div>

              {/* Floating badge */}
              <div
                className="absolute -bottom-4 -right-4 md:right-4 px-6 py-4 border border-gold/40 bg-charcoal/90"
                style={{ backdropFilter: "blur(10px)" }}
              >
                <p className="text-xs tracking-widest uppercase text-gold/70 mb-1">Awarded</p>
                <p
                  className="text-sm text-cream font-medium"
                  style={{ fontFamily: "var(--font-playfair-display)" }}
                >
                  Best AI Device 2025
                </p>
              </div>
            </div>
          </div>

          {/* Right: Text */}
          <div className="reveal order-1 lg:order-2">
            <blockquote
              className="text-2xl md:text-3xl text-cream/80 leading-relaxed mb-8 font-light border-l-2 border-gold/50 pl-8"
              style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic" }}
            >
              "We didn&apos;t set out to build a coffee machine. We set out to build
              the most intimate relationship between a person and their morning."
            </blockquote>
            <p className="text-gold/70 text-sm tracking-widest uppercase mb-12 pl-8">
              — The Botista Founding Team
            </p>
            <p className="text-white/50 leading-relaxed mb-6 font-light pl-8">
              Founded by coffee obsessives and AI engineers, Botista represents the
              convergence of two passions: the pursuit of the perfect cup and the relentless
              push of machine intelligence.
            </p>
            <p className="text-white/50 leading-relaxed font-light pl-8">
              Every component is chosen for precision. Every algorithm is trained on
              excellence. Every interaction is designed to feel effortless.
            </p>
          </div>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="reveal text-center p-8 border-t border-gold/20"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="inline-flex items-center justify-center w-10 h-10 text-gold mb-5">
                  <Icon size={22} strokeWidth={1.5} />
                </div>
                <h4
                  className="text-lg font-semibold text-cream mb-3"
                  style={{ fontFamily: "var(--font-playfair-display)" }}
                >
                  {pillar.title}
                </h4>
                <p className="text-white/45 text-sm leading-relaxed font-light">{pillar.body}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="gold-divider absolute bottom-0 left-0 right-0" />
    </section>
  );
}
