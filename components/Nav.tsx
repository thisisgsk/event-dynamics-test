"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, X, List } from "@phosphor-icons/react";

const services = [
  {
    label: "Corporate Events",
    href: "/services/corporate-events",
    chip: "#080808",
    chipLabel: "onyx",
    comingSoon: false,
  },
  {
    label: "Weddings",
    href: "/services/weddings",
    chip: "#eeedf0",
    chipLabel: "porcelain",
    comingSoon: false,
  },
  {
    label: "Travel Projects",
    href: "/services/travel-projects",
    chip: "#0a1f18",
    chipLabel: "emerald",
    comingSoon: true,
  },
  {
    label: "Dynamic Audio Visuals",
    href: "/services/dynamic-audio-visuals",
    chip: "#0e0a1a",
    chipLabel: "violet",
    comingSoon: true,
  },
];

export function Nav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          height: "72px",
          borderBottom: scrolled
            ? "1px solid var(--border)"
            : "1px solid transparent",
          backgroundColor: scrolled
            ? "rgba(26,29,36,0.92)"
            : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
        }}
        aria-label="Main navigation"
      >
        <div
          className="container-wide h-full flex items-center justify-between"
          style={{ maxWidth: "1400px" }}
        >
          {/* Wordmark */}
          <Link
            href="/"
            className="font-display font-semibold text-fg"
            style={{ fontSize: "1.05rem", letterSpacing: "-0.02em" }}
            aria-label="Event Dynamics home"
          >
            Event{" "}
            <span style={{ color: "var(--gold)" }}>Dynamics</span>
          </Link>

          {/* Desktop Nav */}
          <div
            className="hidden lg:flex items-center"
            style={{ gap: "2.5rem" }}
          >
            <Link
              href="/"
              className="text-small text-fg-muted hover-line transition-colors duration-200"
              style={{
                color: pathname === "/" ? "var(--fg)" : undefined,
                letterSpacing: "0.01em",
              }}
            >
              Home
            </Link>

            {/* Services inline - all 4 labels + chips fit on one line at 1024px+ */}
            <div className="flex items-center" style={{ gap: "1.5rem" }}>
              {services.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className="flex items-center text-small transition-colors duration-200"
                  style={{
                    color:
                      pathname === s.href ? "var(--fg)" : "var(--fg-muted)",
                    gap: "0.4rem",
                    letterSpacing: "0.01em",
                  }}
                  aria-label={
                    s.comingSoon
                      ? `${s.label} (Coming Soon)`
                      : s.label
                  }
                >
                  {/* Color chip */}
                  <span
                    aria-hidden
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "9999px",
                      background: s.chip,
                      border: "1px solid var(--border)",
                      flexShrink: 0,
                      outline:
                        s.chipLabel === "porcelain"
                          ? "1px solid rgba(26,24,32,0.2)"
                          : "none",
                    }}
                  />
                  <span className="hover-line">{s.label}</span>
                  {s.comingSoon && (
                    <span
                      style={{
                        fontSize: "0.6rem",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: "var(--gold)",
                        marginLeft: "0.2rem",
                      }}
                    >
                      Soon
                    </span>
                  )}
                </Link>
              ))}
            </div>

            <Link
              href="/contact"
              className="flex items-center text-small transition-colors duration-200"
              style={{
                color:
                  pathname === "/contact" ? "var(--fg)" : "var(--fg-muted)",
                letterSpacing: "0.01em",
                gap: "0.3rem",
              }}
            >
              <span className="hover-line">Contact</span>
            </Link>
          </div>

          {/* CTA + hamburger */}
          <div className="flex items-center" style={{ gap: "1rem" }}>
            <Link
              href="/contact"
              id="nav-cta"
              className="hidden lg:flex items-center text-small font-medium transition-all duration-300"
              style={{
                color: "var(--base)",
                background: "var(--gold)",
                borderRadius: "9999px",
                padding: "0.5rem 1.25rem",
                gap: "0.3rem",
                letterSpacing: "0.02em",
                whiteSpace: "nowrap",
              }}
              aria-label="Start a project"
            >
              Start a Project
              <ArrowUpRight size={14} weight="bold" />
            </Link>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden text-fg"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              style={{ padding: "0.5rem" }}
            >
              {menuOpen ? (
                <X size={20} weight="regular" />
              ) : (
                <List size={20} weight="regular" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex flex-col lg:hidden"
            style={{
              background: "var(--base)",
              paddingTop: "72px",
            }}
          >
            <div
              className="flex flex-col container-wide"
              style={{ paddingTop: "3rem", gap: "0.25rem" }}
            >
              <Link href="/" className="text-heading font-display text-fg py-3" style={{ borderBottom: "1px solid var(--border)" }}>
                Home
              </Link>

              {services.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className="flex items-center justify-between text-heading font-display text-fg py-3"
                  style={{ borderBottom: "1px solid var(--border)" }}
                >
                  <span className="flex items-center" style={{ gap: "0.75rem" }}>
                    <span
                      style={{
                        width: "12px", height: "12px",
                        borderRadius: "9999px",
                        background: s.chip,
                        border: "1px solid var(--border)",
                        flexShrink: 0,
                        outline: s.chipLabel === "porcelain" ? "1px solid rgba(26,24,32,0.2)" : "none",
                      }}
                    />
                    {s.label}
                  </span>
                  {s.comingSoon && (
                    <span className="text-micro text-gold">Soon</span>
                  )}
                </Link>
              ))}

              <Link href="/contact" className="text-heading font-display text-fg py-3">
                Contact
              </Link>

              <Link
                href="/contact"
                className="flex items-center justify-center font-medium mt-6"
                style={{
                  color: "var(--base)",
                  background: "var(--gold)",
                  borderRadius: "9999px",
                  padding: "1rem 2rem",
                  gap: "0.4rem",
                }}
              >
                Start a Project
                <ArrowUpRight size={16} weight="bold" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
