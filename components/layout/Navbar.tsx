"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Book a Session", href: "/#book" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header
        role="banner"
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled ? "var(--color-surface)" : "rgba(247,241,232,0.82)",
          backdropFilter: scrolled ? "none" : "blur(12px)",
          WebkitBackdropFilter: scrolled ? "none" : "blur(12px)",
          boxShadow: scrolled
            ? "0 1px 0 var(--color-border), 0 4px 16px rgba(44,26,14,0.06)"
            : "0 1px 0 rgba(221,208,191,0.5)",
        }}
      >
        <nav
          aria-label="Main navigation"
          className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 h-16 flex items-center justify-between"
        >
          {/* Logo */}
          <Link
            href="/"
            aria-label="StudyGrind Tutoring — home"
            className="flex items-center gap-2 group"
          >
            <span
              className="text-xl font-bold tracking-tight transition-opacity group-hover:opacity-80"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--color-brand-primary)",
              }}
            >
              StudyGrind
            </span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-8" role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm font-medium transition-colors relative group"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {link.label}
                  <span
                    className="absolute -bottom-0.5 left-0 h-px w-0 group-hover:w-full transition-all duration-300"
                    style={{ backgroundColor: "var(--color-brand-primary)" }}
                  />
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="https://calendly.com/alexchen-studygrind"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-md text-sm font-semibold transition-all duration-200 hover:scale-105 hover:shadow-lg"
              style={{
                backgroundColor: "var(--color-brand-primary)",
                color: "var(--color-surface)",
              }}
            >
              Book Free Session
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex items-center justify-center w-11 h-11 rounded-md transition-colors"
            style={{ color: "var(--color-text)" }}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </header>

      {/* Mobile drawer overlay */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40"
              style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />

            {/* Drawer */}
            <motion.div
              key="drawer"
              id="mobile-menu"
              role="dialog"
              aria-label="Navigation menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 flex flex-col py-8 px-8"
              style={{
                backgroundColor: "var(--color-surface)",
                borderLeft: "1px solid var(--color-border)",
                boxShadow: "-8px 0 32px rgba(44,26,14,0.08)",
              }}
            >
              {/* Close button */}
              <div className="flex justify-between items-center mb-10">
                <span
                  className="text-lg font-bold"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--color-brand-primary)",
                  }}
                >
                  StudyGrind
                </span>
                <button
                  aria-label="Close navigation menu"
                  onClick={() => setMenuOpen(false)}
                  className="w-10 h-10 flex items-center justify-center rounded-md"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  <X size={20} />
                </button>
              </div>

              {/* Links */}
              <nav aria-label="Mobile navigation">
                <ul className="flex flex-col gap-1" role="list">
                  {navLinks.map((link, i) => (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06 + 0.1 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className="block py-3 text-base font-medium border-b transition-colors"
                        style={{
                          color: "var(--color-text)",
                          borderColor: "var(--color-border)",
                        }}
                      >
                        {link.label}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              {/* Mobile CTA */}
              <div className="mt-auto">
                <Link
                  href="https://calendly.com/alexchen-studygrind"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="block w-full text-center px-5 py-3 rounded-md font-semibold text-sm"
                  style={{
                    backgroundColor: "var(--color-brand-primary)",
                    color: "var(--color-surface)",
                  }}
                >
                  Book Free Session
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
