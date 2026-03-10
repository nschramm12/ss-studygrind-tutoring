"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { fadeUp, scaleIn, scrollReveal } from "@/lib/animations";
import type { Testimonial } from "@/lib/types";

const testimonials: Testimonial[] = [
  {
    quote:
      "I went from a D in pre-calc to a B+ in about five weeks. Alex doesn't just show you how to solve the problem — he shows you why it works, which made everything stick.",
    author: "Jordan M.",
    location: "La Jolla, CA",
    rating: 5,
    category: "Math",
  },
  {
    quote:
      "My daughter was in tears over AP Chemistry every night. After four sessions with StudyGrind, she was actually looking forward to studying. I can't believe the difference.",
    author: "Patricia L.",
    location: "Mission Valley, CA",
    rating: 5,
    category: "Parent",
  },
  {
    quote:
      "I tried two other tutors before Alex. They'd just re-explain the textbook. Alex figured out exactly where my thinking was going wrong and fixed it. My SAT score went up 140 points.",
    author: "Marcus T.",
    location: "Pacific Beach, CA",
    rating: 5,
    category: "Test Prep",
  },
  {
    quote:
      "I was on academic probation my freshman year. StudyGrind helped me pass calc and bio in the same semester. Worth every dollar and then some.",
    author: "Sofia R.",
    location: "North Park, CA",
    rating: 5,
    category: "College",
  },
];

export default function TestimonialsCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(next, 3000);
    return () => clearInterval(interval);
  }, [paused, next]);

  const current = testimonials[active];

  return (
    <section
      id="reviews"
      aria-label="Student testimonials"
      className="py-24 md:py-32 overflow-hidden"
      style={{ backgroundColor: "var(--color-background)" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          {...scrollReveal}
          className="text-center mb-16 max-w-xl mx-auto"
        >
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-4"
            style={{
              color: "var(--color-brand-primary)",
              letterSpacing: "0.12em",
            }}
          >
            Student Stories
          </p>
          <h2
            className="font-bold leading-tight mb-4"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-text)",
              fontSize: "clamp(28px, 4vw, 48px)",
              lineHeight: 1.15,
            }}
          >
            Students who stopped dreading test day
          </h2>
          <p
            className="text-base"
            style={{ color: "var(--color-text-muted)" }}
          >
            Real results from San Diego students who worked with Alex and
            finally found their footing.
          </p>
        </motion.div>

        {/* Carousel */}
        <div
          className="relative max-w-3xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          aria-live="polite"
          aria-atomic="true"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl p-8 md:p-12 text-center"
              style={{
                backgroundColor: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                boxShadow: "0 4px 24px rgba(194,133,90,0.08), 0 1px 4px rgba(44,26,14,0.04)",
              }}
            >
              {/* Stars */}
              <div
                className="flex justify-center gap-1 mb-6"
                aria-label={`${current.rating} out of 5 stars`}
              >
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill="var(--color-library-burgundy)"
                    style={{ color: "var(--color-library-burgundy)" }}
                    aria-hidden="true"
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote
                className="text-xl md:text-2xl font-medium leading-relaxed mb-8"
                style={{
                  fontFamily: "var(--font-accent)",
                  color: "var(--color-brand-primary)",
                  fontStyle: "italic",
                  lineHeight: 1.6,
                }}
              >
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center justify-center gap-3">
                {/* Initials avatar */}
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                  style={{
                    backgroundColor: "var(--color-brand-primary)",
                    color: "var(--color-brand-secondary)",
                  }}
                  aria-hidden="true"
                >
                  {current.author
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div className="text-left">
                  <p
                    className="font-semibold text-sm"
                    style={{
                      fontFamily: "var(--font-display)",
                      color: "var(--color-text)",
                    }}
                  >
                    {current.author}
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: "var(--color-text-muted)" }}
                  >
                    {current.location} · {current.category}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
              style={{
                border: "1.5px solid var(--color-border)",
                color: "var(--color-text-muted)",
              }}
            >
              <ChevronLeft size={16} />
            </button>

            {/* Dots */}
            <div
              className="flex gap-2"
              role="tablist"
              aria-label="Testimonial navigation"
            >
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  role="tab"
                  aria-selected={active === i}
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => setActive(i)}
                  className="transition-all duration-300 rounded-full"
                  style={{
                    width: active === i ? "24px" : "8px",
                    height: "8px",
                    backgroundColor:
                      active === i
                        ? "var(--color-library-burgundy)"
                        : "var(--color-border)",
                  }}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
              style={{
                border: "1.5px solid var(--color-border)",
                color: "var(--color-text-muted)",
              }}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          variants={scaleIn}
          {...scrollReveal}
          className="mt-14 flex justify-center"
        >
          <a
            href="https://calendly.com/alexchen-studygrind"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-3.5 rounded-md font-semibold text-sm transition-all duration-200 hover:scale-105 hover:shadow-lg"
            style={{
              backgroundColor: "var(--color-brand-primary)",
              color: "var(--color-brand-secondary)",
            }}
          >
            Book Your Free First Session
          </a>
        </motion.div>
      </div>
    </section>
  );
}
