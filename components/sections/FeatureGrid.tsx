"use client";

import { motion } from "framer-motion";
import {
  UserCheck,
  TrendingUp,
  Brain,
  MessageCircle,
  BookOpen,
  MapPin,
} from "lucide-react";
import { staggerContainer, fadeUp, scaleIn, scrollReveal } from "@/lib/animations";
import type { Feature } from "@/lib/types";

const features: (Feature & { icon: React.ElementType })[] = [
  {
    icon: UserCheck,
    iconName: "UserCheck",
    title: "1-on-1 only",
    body: "Every session is just you and Alex — no groups, no distractions, no cookie-cutter lesson plans. Your confusion gets the full hour.",
  },
  {
    icon: TrendingUp,
    iconName: "TrendingUp",
    title: "Grade movement in weeks",
    body: "Most students see measurable grade improvement within 4–6 weeks of consistent sessions. Not someday — soon.",
  },
  {
    icon: Brain,
    iconName: "Brain",
    title: "Adapts to your learning style",
    body: "Visual? Step-by-step? Analogy-based? Alex reads how you learn best and adjusts every explanation until it actually clicks.",
  },
  {
    icon: MessageCircle,
    iconName: "MessageCircle",
    title: "Real communication, no runaround",
    body: "Text or email Alex directly. No front desk, no scheduling system maze. You get a real person who responds fast.",
  },
  {
    icon: BookOpen,
    iconName: "BookOpen",
    title: "Math, science, and test prep",
    body: "Algebra, calculus, chemistry, biology, SAT/ACT — if your grade is suffering, there's a good chance Alex can help.",
  },
  {
    icon: MapPin,
    iconName: "MapPin",
    title: "Serving all of San Diego",
    body: "Sessions available in-person across San Diego or virtually — whatever works best for your schedule and location.",
  },
];

export default function FeatureGrid() {
  return (
    <section
      aria-label="Why students choose StudyGrind"
      className="py-24 md:py-32"
      style={{ backgroundColor: "var(--color-background)" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        {/* Section header */}
        <motion.div
          variants={fadeUp}
          {...scrollReveal}
          className="mb-16 max-w-xl"
        >
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-4"
            style={{
              color: "var(--color-brand-primary)",
              letterSpacing: "0.12em",
            }}
          >
            Why StudyGrind
          </p>
          <h2
            className="font-bold leading-tight mb-4"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-text)",
              fontSize: "clamp(28px, 4vw, 52px)",
              lineHeight: 1.1,
            }}
          >
            Why students stick with StudyGrind
          </h2>
          <p
            className="text-base leading-relaxed"
            style={{ color: "var(--color-text-muted)" }}
          >
            This isn&rsquo;t a tutoring center — it&rsquo;s a direct line to
            someone who genuinely wants you to succeed.
          </p>
        </motion.div>

        {/* Feature grid */}
        <motion.div
          variants={staggerContainer}
          {...scrollReveal}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.article
                key={feature.title}
                variants={fadeUp}
                className="group relative rounded-xl p-7 transition-all duration-300 cursor-default"
                style={{
                  backgroundColor: "var(--color-surface)",
                  border: "1px solid var(--color-border)",
                  boxShadow: "0 1px 4px rgba(44,26,14,0.04)",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.transform = "translateY(-4px)";
                  el.style.boxShadow = "0 12px 32px rgba(194,133,90,0.14)";
                  el.style.borderColor = "var(--color-brand-primary)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.transform = "translateY(0)";
                  el.style.boxShadow = "0 1px 4px rgba(44,26,14,0.04)";
                  el.style.borderColor = "var(--color-border)";
                }}
              >
                {/* Icon */}
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center mb-5"
                  style={{ backgroundColor: "rgba(194,133,90,0.12)" }}
                >
                  <Icon
                    size={18}
                    style={{ color: "var(--color-brand-primary)" }}
                    aria-hidden="true"
                  />
                </div>

                <h3
                  className="font-semibold mb-3 text-base"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--color-text)",
                  }}
                >
                  {feature.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {feature.body}
                </p>
              </motion.article>
            );
          })}
        </motion.div>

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
            className="inline-flex items-center px-8 py-3.5 rounded-md font-semibold text-sm transition-all duration-200 hover:scale-105 hover:shadow-xl"
            style={{
              backgroundColor: "var(--color-brand-primary)",
              color: "var(--color-brand-secondary)",
              boxShadow: "0 4px 24px rgba(194,133,90,0.3)",
            }}
          >
            Book Your Free Session
          </a>
        </motion.div>
      </div>
    </section>
  );
}
