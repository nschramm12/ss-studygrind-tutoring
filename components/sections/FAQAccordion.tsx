"use client";

import { motion } from "framer-motion";
import * as Accordion from "@radix-ui/react-accordion";
import { Plus, Minus } from "lucide-react";
import { staggerContainer, fadeUp, scaleIn, scrollReveal } from "@/lib/animations";
import type { FAQ } from "@/lib/types";

const faqs: FAQ[] = [
  {
    q: "How does the free first session work?",
    a: "The free first session is a no-pressure 45-minute meeting to figure out exactly where you're stuck and whether we're a good fit. Alex will assess your current level, ask about your goals, and put together a plan for getting there. No commitment required — though most students book their second session before the first one ends.",
  },
  {
    q: "What subjects does StudyGrind cover?",
    a: "Alex specializes in math (algebra through calculus), science (chemistry, biology, physics), and test prep (SAT, ACT). If your subject isn't listed, reach out — chances are it falls within the scope.",
  },
  {
    q: "Do you offer tutoring near me in San Diego?",
    a: "Yes — StudyGrind serves students across San Diego including La Jolla, Mission Valley, Pacific Beach, North Park, Chula Vista, and El Cajon. Sessions are available in-person at a convenient location or fully online via video call.",
  },
  {
    q: "How quickly will my grades actually improve?",
    a: "Most students start seeing measurable grade improvement within 4–6 weeks of consistent weekly sessions. The timeline depends on where you're starting from and how often we meet — students who book 2x per week typically move faster.",
  },
  {
    q: "Is this for high school students, college students, or both?",
    a: "Both. Alex works with high school students taking honors and AP courses as well as college freshmen and sophomores navigating introductory STEM requirements. If you're struggling with grades, there's a session for you.",
  },
  {
    q: "How is StudyGrind different from Wyzant or Tutor.com?",
    a: "Marketplace platforms match you with whoever's available and rates vary wildly. With StudyGrind, you work directly with Alex every session — no rotation of different tutors, no inconsistency. Alex builds a real understanding of how you learn and improves it over time.",
  },
  {
    q: "What does a typical session look like?",
    a: "Sessions run 60 minutes and are structured around your specific sticking points, not a generic lesson plan. Alex starts by reviewing what's been hard since last time, works through it with you interactively, then gives you a targeted practice plan before the next session.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a,
    },
  })),
};

export default function FAQAccordion() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <section
        aria-label="Frequently asked questions"
        className="py-24 md:py-32"
        style={{ backgroundColor: "var(--color-surface)" }}
      >
        <div className="max-w-3xl mx-auto px-6 md:px-12">
          {/* Header */}
          <motion.div
            variants={fadeUp}
            {...scrollReveal}
            className="text-center mb-14"
          >
            <p
              className="text-xs font-semibold uppercase tracking-widest mb-4"
              style={{
                color: "var(--color-brand-primary)",
                letterSpacing: "0.12em",
              }}
            >
              FAQ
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
              Your questions, answered
            </h2>
            <p
              className="text-base"
              style={{ color: "var(--color-text-muted)" }}
            >
              Everything parents and students ask before booking their first
              session with StudyGrind.
            </p>
          </motion.div>

          {/* Accordion */}
          <motion.div
            variants={staggerContainer}
            {...scrollReveal}
          >
            <Accordion.Root type="single" collapsible className="space-y-3">
              {faqs.map((faq, i) => (
                <motion.div key={faq.q} variants={fadeUp}>
                  <Accordion.Item
                    value={`item-${i}`}
                    className="rounded-lg overflow-hidden transition-all duration-200"
                    style={{
                      border: "1px solid var(--color-border)",
                      backgroundColor: "var(--color-background)",
                    }}
                  >
                    <Accordion.Header>
                      <Accordion.Trigger
                        className="group w-full flex items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-200"
                        style={{
                          color: "var(--color-text)",
                        }}
                      >
                        <span
                          className="text-sm font-semibold leading-snug group-data-[state=open]:text-[var(--color-library-burgundy)] transition-colors duration-200"
                          style={{ fontFamily: "var(--font-body)" }}
                        >
                          {faq.q}
                        </span>
                        <span
                          className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-colors duration-200"
                          style={{
                            backgroundColor: "rgba(124,61,61,0.10)",
                            color: "var(--color-library-burgundy)",
                          }}
                          aria-hidden="true"
                        >
                          <Plus
                            size={13}
                            className="group-data-[state=open]:hidden"
                          />
                          <Minus
                            size={13}
                            className="hidden group-data-[state=open]:block"
                          />
                        </span>
                      </Accordion.Trigger>
                    </Accordion.Header>
                    <Accordion.Content
                      className="animate-accordion-down overflow-hidden data-[state=closed]:animate-accordion-up"
                    >
                      <div
                        className="px-6 pb-5"
                        style={{
                          borderLeft: "3px solid var(--color-library-burgundy)",
                          marginLeft: "0px",
                          paddingLeft: "24px",
                        }}
                      >
                        <p
                          className="text-sm leading-relaxed"
                          style={{ color: "var(--color-text-muted)" }}
                        >
                          {faq.a}
                        </p>
                      </div>
                    </Accordion.Content>
                  </Accordion.Item>
                </motion.div>
              ))}
            </Accordion.Root>
          </motion.div>

          {/* Bottom CTA */}
          <motion.div
            variants={scaleIn}
            {...scrollReveal}
            className="mt-12 flex justify-center"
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
              Book Your Free First Session
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
