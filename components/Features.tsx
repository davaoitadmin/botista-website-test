"use client";

import { useEffect, useRef } from "react";
import { Brain, Thermometer, Wifi, Leaf, Clock, Sliders } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Adaptive AI Intelligence",
    description:
      "Botista's neural engine learns your flavour profile over time — adjusting strength, temperature, and extraction to match your evolving taste.",
  },
  {
    icon: Thermometer,
    title: "Precision Temperature Control",
    description:
      "Down to the single degree. Every bean variety demands a different brew temperature, and Botista knows exactly what each one needs.",
  },
  {
    icon: Wifi,
    title: "Seamless Connectivity",
    description:
      "Schedule your morning brew from bed, control every setting via our companion app, or let Botista suggest the perfect recipe for the moment.",
  },
  {
    icon: Leaf,
    title: "Sustainable Brewing",
    description:
      "Intelligently calculated water usage, zero-waste capsule-free brewing, and energy-optimised operation — indulgence without compromise.",
  },
  {
    icon: Clock,
    title: "60-Second Masterpiece",
    description:
      "From bean to cup in under 60 seconds. Botista's multi-stage extraction pipeline delivers a barista-grade experience at machine speed.",
  },
  {
    icon: Sliders,
    title: "200+ Custom Profiles",
    description:
      "From a delicate single-origin pour-over to a bold double ristretto — store, share, and recall over 200 personalised brew profiles.",
  },
];

export default function Features() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
    );

    const cards = sectionRef.current?.querySelectorAll(".reveal");
    cards?.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="features" className="py-28 md:py-36 bg-charcoal-800 relative" ref={sectionRef}>
      {/* Top divider */}
      <div className="gold-divider absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="reveal text-center mb-20">
          <p
            className="text-xs tracking-[0.4em] uppercase text-gold/70 mb-4 font-light"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Engineered for Excellence
          </p>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-cream leading-tight mb-6"
            style={{ fontFamily: "var(--font-playfair-display)" }}
          >
            Every Detail,
            <br />
            <span className="text-gold-gradient">Perfected.</span>
          </h2>
          <p
            className="text-white/50 max-w-xl mx-auto leading-relaxed font-light"
            style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.2rem", fontStyle: "italic" }}
          >
            Six years of research. Hundreds of prototypes. One machine that changes
            what coffee means to you.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="reveal feature-card group p-8 border border-white/8 bg-charcoal/50 hover:bg-charcoal-700/60 cursor-default"
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                {/* Icon */}
                <div className="mb-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 border border-gold/30 text-gold group-hover:border-gold/60 group-hover:bg-gold/5 transition-all duration-300">
                    <Icon size={20} strokeWidth={1.5} />
                  </div>
                </div>

                {/* Title */}
                <h3
                  className="text-xl font-semibold text-cream mb-3 leading-snug"
                  style={{ fontFamily: "var(--font-playfair-display)" }}
                >
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-white/50 text-sm leading-relaxed font-light">
                  {feature.description}
                </p>

                {/* Bottom accent */}
                <div className="mt-6 h-px w-0 bg-gold/40 group-hover:w-full transition-all duration-500" />
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom divider */}
      <div className="gold-divider absolute bottom-0 left-0 right-0" />
    </section>
  );
}
