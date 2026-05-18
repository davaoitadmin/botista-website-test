"use client";

import { useEffect, useRef } from "react";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "I've been to the finest coffee houses in Milan, Vienna, and Tokyo. Botista makes me feel like I never left.",
    author: "Isabella Moretti",
    role: "Sommelier & Coffee Writer",
    stars: 5,
  },
  {
    quote:
      "As someone who has spent 20 years perfecting espresso technique, I was sceptical. Botista changed my mind — and my mornings.",
    author: "Marcus Chen",
    role: "Head Barista, Luminary Roasters",
    stars: 5,
  },
  {
    quote:
      "The AI adaptation is genuinely remarkable. By week two it was already guessing correctly what I'd want before I opened the app.",
    author: "Dr. Priya Nair",
    role: "Technology Investor & Early Adopter",
    stars: 5,
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    const els = sectionRef.current?.querySelectorAll(".reveal");
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="testimonials"
      className="py-28 md:py-36 bg-charcoal relative overflow-hidden"
      ref={sectionRef}
    >
      {/* Background accent */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(201,168,76,0.05) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="reveal text-center mb-20">
          <p
            className="text-xs tracking-[0.4em] uppercase text-gold/70 mb-4 font-light"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Voices of Distinction
          </p>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-cream leading-tight"
            style={{ fontFamily: "var(--font-playfair-display)" }}
          >
            Loved by Those Who
            <br />
            <span className="text-gold-gradient">Demand the Best.</span>
          </h2>
        </div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div
              key={item.author}
              className="reveal group p-8 border border-white/8 bg-charcoal-800/60 hover:border-gold/25 transition-all duration-500"
              style={{ transitionDelay: `${index * 120}ms` }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: item.stars }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className="text-gold fill-gold"
                  />
                ))}
              </div>

              {/* Opening quote mark */}
              <div
                className="text-7xl text-gold/15 leading-none mb-2 font-serif"
                style={{ fontFamily: "var(--font-playfair-display)", lineHeight: 0.8 }}
              >
                &ldquo;
              </div>

              {/* Quote */}
              <blockquote
                className="text-white/70 leading-relaxed mb-8 font-light"
                style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.15rem", fontStyle: "italic" }}
              >
                {item.quote}
              </blockquote>

              {/* Author */}
              <div className="border-t border-white/10 pt-6">
                <p
                  className="text-cream font-medium text-sm"
                  style={{ fontFamily: "var(--font-playfair-display)" }}
                >
                  {item.author}
                </p>
                <p className="text-gold/60 text-xs tracking-wider mt-1 font-light">
                  {item.role}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Press logos row */}
        <div className="reveal mt-20 text-center">
          <p className="text-xs tracking-[0.4em] uppercase text-white/25 mb-8 font-light">
            As seen in
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {["WIRED", "Forbes", "Monocle", "Dezeen", "Fast Company"].map((pub) => (
              <span
                key={pub}
                className="text-white/20 hover:text-white/40 transition-colors duration-300 font-light tracking-widest text-sm"
                style={{ fontFamily: "var(--font-playfair-display)" }}
              >
                {pub}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
