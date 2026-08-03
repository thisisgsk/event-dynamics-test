"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react";

interface FooterProps {
  theme?: "home" | "corporate" | "weddings" | "travel" | "av";
}

const services = [
  { label: "Corporate Events", href: "/services/corporate-events", comingSoon: false },
  { label: "Weddings", href: "/services/weddings", comingSoon: false },
  { label: "Travel Projects", href: "/services/travel-projects", comingSoon: true },
  { label: "Dynamic Audio Visuals", href: "/services/dynamic-audio-visuals", comingSoon: true },
];

export function Footer({ theme = "home" }: FooterProps) {
  return (
    <footer
      className="bg-base"
      style={{ borderTop: "1px solid var(--border)", paddingTop: "var(--space-xl)", paddingBottom: "var(--space-lg)" }}
    >
      <div className="container-wide">
        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8" style={{ marginBottom: "var(--space-xl)" }}>
          {/* Brand column */}
          <div>
            <p
              className="font-display font-semibold"
              style={{ fontSize: "1.25rem", letterSpacing: "-0.02em", color: "var(--fg)", marginBottom: "1rem" }}
            >
              Event{" "}
              <span style={{ color: "var(--gold)" }}>Dynamics</span>
            </p>
            <p className="text-small text-fg-muted" style={{ maxWidth: "26ch", lineHeight: 1.7 }}>
              Full-service event production. Corporate summits to bespoke experiences, planned and executed end to end.
            </p>
          </div>

          {/* Services column */}
          <div>
            <p className="text-micro text-fg-dim" style={{ marginBottom: "1.25rem" }}>Services</p>
            <div className="flex flex-col" style={{ gap: "0.75rem" }}>
              {services.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className="text-small text-fg-muted hover-line transition-colors duration-200 flex items-center"
                  style={{ gap: "0.4rem" }}
                >
                  {s.label}
                  {s.comingSoon && (
                    <span style={{ fontSize: "0.6rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gold)" }}>
                      Soon
                    </span>
                  )}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact column */}
          <div>
            <p className="text-micro text-fg-dim" style={{ marginBottom: "1.25rem" }}>Contact</p>
            <div className="flex flex-col" style={{ gap: "0.75rem" }}>
              <a
                href="mailto:hello@eventdynamics.co"
                className="text-small text-fg-muted hover-line transition-colors duration-200"
              >
                hello@eventdynamics.co
              </a>
              <a
                href="tel:+18005551234"
                className="text-small text-fg-muted hover-line transition-colors duration-200"
              >
                +1 800 555 1234
              </a>
              <div className="rule-gold" style={{ marginTop: "1rem", marginBottom: "1rem", maxWidth: "48px" }} />
              <Link
                href="/contact"
                id="footer-cta"
                className="flex items-center text-small font-medium transition-all duration-300"
                style={{
                  color: "var(--base)",
                  background: "var(--gold)",
                  borderRadius: "9999px",
                  padding: "0.625rem 1.25rem",
                  gap: "0.3rem",
                  width: "fit-content",
                }}
              >
                Start a Project
                <ArrowUpRight size={14} weight="bold" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between"
          style={{ borderTop: "1px solid var(--border)", paddingTop: "1.5rem", gap: "0.75rem" }}
        >
          <p className="text-micro text-fg-dim">
            {new Date().getFullYear()} Event Dynamics. All rights reserved.
          </p>
          <div className="flex items-center" style={{ gap: "1.5rem" }}>
            <Link href="#" className="text-micro text-fg-dim hover-line">Privacy</Link>
            <Link href="#" className="text-micro text-fg-dim hover-line">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
