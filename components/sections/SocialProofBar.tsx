"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeUp, scrollReveal } from "@/lib/animations";

const stats = [
  { value: "50+", label: "Students Helped" },
  { value: "4.9", label: "Average Rating" },
  { value: "4–6 wks", label: "Grade Results" },
  { value: "San Diego", label: "CA & Online" },
];

export default function SocialProofBar() {
  return (
    <section
      aria-label="Social proof statistics"
      style={{ backgroundColor: "var(--color-brand-primary)" }}
    >
      <motion.div
        variants={staggerContainer}
        {...scrollReveal}
        className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-6"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              className="flex flex-col items-center justify-center py-4 px-6 relative"
            >
              {/* Divider — not after last item */}
              {i < stats.length - 1 && (
                <div
                  aria-hidden="true"
                  className="absolute right-0 top-1/4 bottom-1/4 w-px"
                  style={{ backgroundColor: "rgba(124,61,61,0.35)" }}
                />
              )}
              <span
                className="text-2xl font-bold leading-none mb-1"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--color-brand-secondary)",
                }}
              >
                {stat.value}
              </span>
              <span
                className="text-xs font-semibold uppercase tracking-widest"
                style={{
                  color: "rgba(28,25,23,0.65)",
                  letterSpacing: "0.1em",
                }}
              >
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
