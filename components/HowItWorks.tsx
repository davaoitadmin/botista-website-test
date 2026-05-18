"use client";

import { useEffect, useRef } from "react";

const steps = [
  {
    number: "01",
    title: "Connect & Calibrate",
    description:
      "Pair your Botista with the companion app in seconds. Answer a brief taste profile questionnaire — roast preference, strength, sweetness, acidity — and Botista establishes your baseline.",
  },
  {
    number: "02",
    title: "Brew & Learn",
    description:
      "Each morning, Botista prepares your cup based on its current understanding of you. Rate your brew with a single tap, and the AI refines its model — getting smarter with every cup.",
  },
  {
    number: "03",
    title: "Experience Perfection",
    description:
      "After just a few weeks, Botista knows your palate better than any human barista ever could. Your perfect cup, ready before you even ask for it.",
  },
];

export default function HowItWorks() {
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
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );

    const els = sectionRef.current?.querySelectorAll(".reveal");
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="how-it-works" className="py-28 md:py-36 bg-charcoal relative" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="reveal text-center mb-20">
          <p
            className="text-xs tracking-[0.4em] uppercase text-gold/70 mb-4 font-light"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            The Botista Method
          </p>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-cream leading-tight"
            style={{ fontFamily: "var(--font-playfair-display)" }}
          >
            Intelligence in
            <br />
            <span className="text-gold-gradient">Three Acts.</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 lg:gap-0 relative">
          {/* Connecting line (desktop) */}
          <div
            className="hidden lg:block absolute top-16 left-[16.67%] right-[16.67%] h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(201,168,76,0.3) 20%, rgba(201,168,76,0.3) 80%, transparent)",
            }}
          />

          {steps.map((step, index) => (
            <div
              key={step.number}
              className="reveal relative flex flex-col items-center text-center px-8 py-10 lg:py-0"
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Number circle */}
              <div className="relative mb-8">
                <div
                  className="w-14 h-14 flex items-center justify-center border border-gold/50 text-gold font-light text-lg relative z-10 bg-charcoal"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {step.number}
                </div>
                {/* Glow */}
                <div className="absolute inset-0 bg-gold/5 blur-xl" />
              </div>

              {/* Step title */}
              <h3
                className="text-2xl font-semibold text-cream mb-4"
                style={{ fontFamily: "var(--font-playfair-display)" }}
              >
                {step.title}
              </h3>

              {/* Description */}
              <p
                className="text-white/50 leading-relaxed font-light max-w-sm"
                style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.1rem" }}
              >
                {step.description}
              </p>

              {/* Mobile connector */}
              {index < steps.length - 1 && (
                <div className="lg:hidden w-px h-12 mt-8 bg-gradient-to-b from-gold/40 to-transparent" />
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="reveal text-center mt-20">
          <div className="inline-flex items-center gap-6">
            <div className="h-px w-16 bg-gold/30" />
            <p
              className="text-white/40 font-light text-sm tracking-wider"
              style={{ fontFamily: "var(--font-cormorant)", fontStyle: "italic", fontSize: "1.1rem" }}
            >
              Brilliance, brewed daily.
            </p>
            <div className="h-px w-16 bg-gold/30" />
          </div>
        </div>
      </div>
    </section>
  );
}
