"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { slideInLeft, fadeUp, scaleIn } from "@/lib/animations";

export default function HeroFullBleed() {
  return (
    <section
      aria-label="Hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grain-overlay"
      style={{
        background:
          "linear-gradient(160deg, #F7F1E8 0%, #F2E8D8 55%, #EEE0C8 100%)",
      }}
    >
      {/* Ambient warm light shapes */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
      >
        {/* Sunlight glow — top right, like light through a window */}
        <div
          className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(194,133,90,0.22) 0%, transparent 65%)",
            transform: "translate(25%, -20%)",
          }}
        />
        {/* Warm floor glow — bottom left */}
        <div
          className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(194,133,90,0.10) 0%, transparent 70%)",
            transform: "translate(-25%, 25%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-28 pb-20 w-full">
        <div className="max-w-3xl">
          {/* Eyebrow label */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-xs font-semibold uppercase tracking-widest mb-6"
            style={{
              color: "var(--color-brand-primary)",
              letterSpacing: "0.12em",
            }}
          >
            San Diego · 1-on-1 Tutoring
          </motion.p>

          {/* Headline */}
          <motion.h1
            variants={slideInLeft}
            initial="hidden"
            animate="visible"
            className="font-bold leading-tight mb-6"
            style={{
              fontFamily: "var(--font-display)",
              color: "#1A0F08",
              fontSize: "clamp(40px, 6vw, 88px)",
              lineHeight: 1.05,
              textShadow: "0 1px 2px rgba(247,241,232,0.4)",
            }}
          >
            From falling behind
            <br />
            <span style={{ color: "var(--color-brand-primary)" }}>
              to finally getting it
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="text-lg leading-relaxed mb-10 max-w-2xl"
            style={{ color: "#4A3020", fontWeight: 450 }}
          >
            StudyGrind offers personalized 1-on-1 tutoring in math, science,
            and test prep for students across San Diego — results in weeks, not
            months.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.4 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <a
              href="https://calendly.com/alexchen-studygrind"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-7 py-3.5 rounded-md font-semibold text-sm transition-all duration-200 hover:scale-105 hover:shadow-xl"
              style={{
                backgroundColor: "var(--color-brand-primary)",
                color: "var(--color-brand-secondary)",
                boxShadow: "0 4px 24px rgba(194,133,90,0.35)",
              }}
            >
              Book Your Free First Session
            </a>
            <Link
              href="/#how-it-works"
              className="inline-flex items-center px-7 py-3.5 rounded-md font-semibold text-sm transition-all duration-200 hover:scale-105"
              style={{
                border: "1.5px solid var(--color-border)",
                color: "var(--color-text)",
                backgroundColor: "rgba(254,252,248,0.7)",
              }}
            >
              See How It Works
            </Link>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.55 }}
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            {[
              "4–6 week grade turnarounds",
              "1-on-1 only, no group sessions",
              "San Diego area & online",
            ].map((badge, i) => (
              <span
                key={badge}
                className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide"
                style={{ color: "#5A3A20", letterSpacing: "0.1em" }}
              >
                {i > 0 && (
                  <span
                    aria-hidden="true"
                    style={{ color: "var(--color-brand-primary)" }}
                    className="select-none"
                  >
                    ·
                  </span>
                )}
                {badge}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom fade to next section */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, transparent, var(--color-brand-primary))",
          opacity: 0.08,
        }}
      />
    </section>
  );
}
