"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  slideInLeft,
  slideInRight,
  scaleIn,
  scrollReveal,
} from "@/lib/animations";

export default function ProblemSolutionBlock() {
  return (
    <section
      id="how-it-works"
      aria-label="The problem and solution"
      className="py-24 md:py-32 overflow-hidden"
      style={{ backgroundColor: "var(--color-background)" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left panel — dark walnut accent with typographic quote */}
          <motion.div
            variants={slideInLeft}
            {...scrollReveal}
            className="relative rounded-2xl overflow-hidden flex items-center justify-center min-h-[400px] p-10"
            style={{
              backgroundColor: "var(--color-surface-dark)",
              boxShadow: "0 8px 40px rgba(44,26,14,0.15)",
            }}
          >
            {/* Background glow */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at 70% 80%, rgba(194,133,90,0.25) 0%, transparent 60%)",
              }}
            />
            <div className="relative z-10 text-center">
              <p
                className="text-4xl md:text-5xl font-bold leading-tight mb-6"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--color-brand-accent)",
                  lineHeight: 1.15,
                }}
              >
                &ldquo;I finally
                <br />
                <span style={{ color: "var(--color-brand-primary)" }}>
                  understand
                </span>
                <br />
                this.&rdquo;
              </p>
              <p
                className="text-sm font-medium uppercase tracking-widest"
                style={{ color: "rgba(245,230,211,0.55)", letterSpacing: "0.12em" }}
              >
                — Every StudyGrind student
              </p>
            </div>
          </motion.div>

          {/* Right panel — copy */}
          <motion.div
            variants={slideInRight}
            {...scrollReveal}
            className="relative"
          >
            {/* Left border accent */}
            <div
              aria-hidden="true"
              className="absolute left-0 top-4 bottom-4 w-1 rounded-full hidden lg:block"
              style={{ backgroundColor: "var(--color-library-burgundy)" }}
            />

            <div className="lg:pl-8">
              <p
                className="text-xs font-semibold uppercase tracking-widest mb-4"
                style={{
                  color: "var(--color-brand-primary)",
                  letterSpacing: "0.12em",
                }}
              >
                The problem
              </p>
              <h2
                className="font-bold mb-5 leading-tight"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--color-text)",
                  fontSize: "clamp(28px, 4vw, 48px)",
                  lineHeight: 1.15,
                }}
              >
                Stress about grades shouldn&rsquo;t
                follow you everywhere
              </h2>
              <p
                className="text-base mb-4 leading-relaxed"
                style={{ color: "var(--color-text-muted)" }}
              >
                Most students don&rsquo;t lack ability — they lack a tutor who
                actually explains things the way their brain works.
              </p>
              <p
                className="text-base mb-8 leading-relaxed"
                style={{ color: "var(--color-text-muted)" }}
              >
                Generic tutoring centers hand you a worksheet and move on.
                StudyGrind is different: every session with Alex is built around
                how you specifically think and learn. Whether you&rsquo;re stuck
                on quadratic equations or drowning in chemistry, personalized
                sessions cut through the confusion fast — and most students
                start seeing real grade movement within 4–6 weeks of consistent
                work.
              </p>

              <motion.div
                variants={scaleIn}
                {...scrollReveal}
                className="flex flex-wrap gap-4"
              >
                <a
                  href="https://calendly.com/alexchen-studygrind"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-3 rounded-md font-semibold text-sm transition-all duration-200 hover:scale-105 hover:shadow-lg"
                  style={{
                    backgroundColor: "var(--color-brand-primary)",
                    color: "var(--color-brand-secondary)",
                  }}
                >
                  Book a Free First Session
                </a>
                <Link
                  href="/#reviews"
                  className="inline-flex items-center px-6 py-3 rounded-md font-semibold text-sm transition-all duration-200 hover:scale-105"
                  style={{
                    border: "1.5px solid var(--color-border)",
                    color: "var(--color-text)",
                  }}
                >
                  Read Student Stories
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
