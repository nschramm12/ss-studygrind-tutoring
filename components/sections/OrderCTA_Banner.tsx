"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeUp, scrollReveal } from "@/lib/animations";

export default function OrderCTA_Banner() {
  return (
    <section
      id="book"
      aria-label="Book your free session"
      className="relative py-28 md:py-36 overflow-hidden"
      style={{ backgroundColor: "var(--color-brand-primary)" }}
    >
      {/* Diagonal clip-path top */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-16 pointer-events-none"
        style={{
          background: "var(--color-surface)",
          clipPath: "polygon(0 0, 100% 0, 100% 0, 0 100%)",
        }}
      />

      {/* Background texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          background:
            "radial-gradient(circle at 80% 50%, rgba(28,25,23,0.4) 0%, transparent 60%)",
        }}
      />

      <motion.div
        variants={staggerContainer}
        {...scrollReveal}
        className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 lg:px-20 text-center"
      >
        <motion.h2
          variants={fadeUp}
          className="font-bold leading-tight mb-5"
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--color-brand-secondary)",
            fontSize: "clamp(32px, 5vw, 64px)",
            lineHeight: 1.1,
          }}
        >
          Your first session is free —
          <br className="hidden md:block" /> no strings attached
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="text-base md:text-lg leading-relaxed mb-10 max-w-2xl mx-auto"
          style={{ color: "rgba(28,25,23,0.75)" }}
        >
          Book a 45-minute intro session with Alex and leave with a clear plan
          for turning your grade around.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="flex flex-wrap gap-4 justify-center mb-8"
        >
          <a
            href="https://calendly.com/alexchen-studygrind"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 rounded-md font-bold text-sm transition-all duration-200 hover:scale-105 hover:shadow-xl"
            style={{
              backgroundColor: "var(--color-brand-secondary)",
              color: "var(--color-brand-accent)",
              boxShadow: "0 4px 20px rgba(28,25,23,0.3)",
            }}
          >
            Book My Free Session
          </a>
          <a
            href="mailto:alex@studygrind.com"
            className="inline-flex items-center px-8 py-4 rounded-md font-bold text-sm transition-all duration-200 hover:scale-105"
            style={{
              border: "2px solid var(--color-brand-secondary)",
              color: "var(--color-brand-secondary)",
            }}
          >
            Email Alex Directly
          </a>
        </motion.div>

        {/* Trust line */}
        <motion.p
          variants={fadeUp}
          className="text-xs font-semibold uppercase tracking-widest"
          style={{ color: "rgba(28,25,23,0.55)", letterSpacing: "0.1em" }}
        >
          No commitment · San Diego area &amp; online · Results in weeks
        </motion.p>
      </motion.div>

      {/* Diagonal clip-path bottom */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
        style={{
          background: "var(--color-surface-dark)",
          clipPath: "polygon(0 100%, 100% 0, 100% 100%, 0 100%)",
        }}
      />
    </section>
  );
}
