"use client";

import { useState, useEffect, useRef } from "react";
import { Send, CheckCircle } from "lucide-react";

export default function Contact() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );
    const els = sectionRef.current?.querySelectorAll(".reveal");
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-28 md:py-36 relative overflow-hidden"
      ref={sectionRef}
      style={{
        background:
          "linear-gradient(135deg, #141414 0%, #0A0A0A 50%, #141414 100%)",
      }}
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(201,168,76,0.6) 1px, transparent 1px),
            linear-gradient(90deg, rgba(201,168,76,0.6) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 70% at 50% 50%, rgba(201,168,76,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="gold-divider absolute top-0 left-0 right-0" />

      <div className="max-w-3xl mx-auto px-6 relative z-10 text-center">
        {/* Header */}
        <div className="reveal mb-12">
          <p
            className="text-xs tracking-[0.4em] uppercase text-gold/70 mb-4 font-light"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Join the Waitlist
          </p>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-cream leading-tight mb-6"
            style={{ fontFamily: "var(--font-playfair-display)" }}
          >
            Be First to
            <br />
            <span className="text-gold-gradient">Experience Botista.</span>
          </h2>
          <p
            className="text-white/50 leading-relaxed font-light"
            style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.2rem", fontStyle: "italic" }}
          >
            Reserve your place among the first to bring Botista home.
            Early access. Exclusive pricing. Your perfect cup awaits.
          </p>
        </div>

        {/* Form */}
        <div className="reveal">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-lg mx-auto">
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-6 py-4 bg-transparent border border-white/15 text-cream placeholder-white/30 focus:outline-none focus:border-gold/60 transition-colors duration-300 text-sm tracking-wide"
                style={{ fontFamily: "var(--font-inter)" }}
              />
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="Your Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 px-6 py-4 bg-transparent border border-white/15 text-cream placeholder-white/30 focus:outline-none focus:border-gold/60 transition-colors duration-300 text-sm tracking-wide"
                  style={{ fontFamily: "var(--font-inter)" }}
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-gold px-8 py-4 bg-gold text-charcoal text-sm tracking-[0.2em] uppercase font-medium hover:bg-gold-light transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer whitespace-nowrap"
                >
                  {loading ? (
                    <span className="inline-block w-4 h-4 border-2 border-charcoal/40 border-t-charcoal rounded-full animate-spin" />
                  ) : (
                    <>
                      Reserve
                      <Send size={14} />
                    </>
                  )}
                </button>
              </div>
              <p className="text-white/25 text-xs tracking-wider font-light">
                No spam. Ever. Unsubscribe at any time.
              </p>
            </form>
          ) : (
            <div className="flex flex-col items-center gap-4 py-8">
              <CheckCircle size={48} className="text-gold" strokeWidth={1.5} />
              <h3
                className="text-2xl text-cream font-semibold"
                style={{ fontFamily: "var(--font-playfair-display)" }}
              >
                You&apos;re on the List
              </h3>
              <p
                className="text-white/50 font-light"
                style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.1rem", fontStyle: "italic" }}
              >
                We&apos;ll be in touch, {name}. Something extraordinary is coming.
              </p>
            </div>
          )}
        </div>

        {/* Trust indicators */}
        <div className="reveal mt-16 flex flex-wrap items-center justify-center gap-8">
          {[
            "Free shipping worldwide",
            "30-day return guarantee",
            "2-year warranty",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 text-white/30 text-xs tracking-wider font-light">
              <div className="w-1 h-1 rounded-full bg-gold/50" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
