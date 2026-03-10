"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Instagram, Linkedin, BookOpen } from "lucide-react";
import { staggerContainer, fadeUp, scrollReveal } from "@/lib/animations";

const subjectLinks = [
  { label: "Math Tutoring", href: "/#how-it-works" },
  { label: "Science Tutoring", href: "/#how-it-works" },
  { label: "Test Prep", href: "/#how-it-works" },
  { label: "SAT / ACT Prep", href: "/#how-it-works" },
  { label: "College Courses", href: "/#how-it-works" },
];

const connectLinks = [
  { label: "Book a Session", href: "https://calendly.com/alexchen-studygrind", external: true },
  { label: "Email Alex", href: "mailto:alex@studygrind.com", external: false },
];

const socialLinks = [
  { label: "Instagram", href: "https://instagram.com/studygrind.tutoring", icon: Instagram },
  { label: "LinkedIn", href: "https://linkedin.com/in/alexchen-tutor", icon: Linkedin },
  {
    label: "TikTok",
    href: "https://tiktok.com/@studygrind",
    icon: BookOpen,
  },
];

export default function Footer() {
  return (
    <footer
      role="contentinfo"
      style={{
        backgroundColor: "var(--color-surface-dark)",
      }}
    >
      <motion.div
        variants={staggerContainer}
        {...scrollReveal}
        className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-16 pb-8"
      >
        {/* 4-column grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand column */}
          <motion.div variants={fadeUp} className="lg:col-span-1">
            <Link href="/" aria-label="StudyGrind Tutoring — home">
              <span
                className="text-2xl font-bold block mb-3"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--color-brand-accent)",
                }}
              >
                StudyGrind
              </span>
            </Link>
            <p
              className="text-sm leading-relaxed mb-6"
              style={{ color: "var(--color-text-muted)" }}
            >
              Personalized 1-on-1 tutoring for high school and college students
              in San Diego. Math, science, and test prep.
            </p>
            {/* Social icons */}
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit StudyGrind on ${social.label}`}
                    className="w-9 h-9 flex items-center justify-center rounded-md transition-colors duration-200"
                    style={{
                      color: "var(--color-text-muted)",
                      border: "1px solid rgba(255,255,255,0.1)",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "var(--color-brand-primary)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "var(--color-text-muted)")
                    }
                  >
                    <Icon size={15} />
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Subjects column */}
          <motion.div variants={fadeUp}>
            <h3
              className="text-xs font-semibold uppercase tracking-widest mb-5"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--color-brand-accent)",
              }}
            >
              Subjects
            </h3>
            <ul className="space-y-2.5" role="list">
              {subjectLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors duration-200"
                    style={{ color: "var(--color-text-muted)" }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "var(--color-brand-primary)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "var(--color-text-muted)")
                    }
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Connect column */}
          <motion.div variants={fadeUp}>
            <h3
              className="text-xs font-semibold uppercase tracking-widest mb-5"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--color-brand-accent)",
              }}
            >
              Connect
            </h3>
            <ul className="space-y-2.5" role="list">
              {connectLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="text-sm transition-colors duration-200"
                    style={{ color: "var(--color-text-muted)" }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "var(--color-brand-primary)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "var(--color-text-muted)")
                    }
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact column */}
          <motion.div variants={fadeUp}>
            <h3
              className="text-xs font-semibold uppercase tracking-widest mb-5"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--color-brand-accent)",
              }}
            >
              Contact
            </h3>
            <address
              className="not-italic text-sm space-y-2"
              style={{ color: "var(--color-text-muted)" }}
            >
              <p>San Diego, CA</p>
              <p>
                <a
                  href="mailto:alex@studygrind.com"
                  className="transition-colors duration-200 hover:text-brand-primary"
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "var(--color-brand-primary)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "var(--color-text-muted)")
                  }
                >
                  alex@studygrind.com
                </a>
              </p>
              <p>
                <a
                  href="tel:+15125550193"
                  className="transition-colors duration-200"
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "var(--color-brand-primary)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "var(--color-text-muted)")
                  }
                >
                  (512) 555-0193
                </a>
              </p>
              <p className="pt-1">
                <a
                  href="https://calendly.com/alexchen-studygrind"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-200"
                  style={{ color: "var(--color-brand-primary)" }}
                >
                  Book a free session →
                </a>
              </p>
            </address>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
          style={{
            borderTop: "1px solid rgba(124,61,61,0.45)",
            color: "var(--color-text-muted)",
          }}
        >
          <p>
            © {new Date().getFullYear()} StudyGrind Tutoring. All rights reserved.
          </p>
          <p>
            Website by{" "}
            <a
              href="https://schrammsites.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-200"
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--color-brand-primary)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--color-text-muted)")
              }
            >
              Schramm Sites
            </a>{" "}
            · schrammsites.com
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
