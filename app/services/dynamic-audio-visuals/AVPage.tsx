"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react";
import { Footer } from "@/components/Footer";

/* ─────────────────────────────────────────────
   DYNAMIC AUDIO VISUALS - COMING SOON
   Theme: deep violet + gold
   2 sections only. Restraint.
   ───────────────────────────────────────────── */

export default function AVPage() {
  const reduce = useReducedMotion();

  return (
    <div data-theme="av" style={{ background: "var(--base)", color: "var(--fg)" }}>
      <main id="main">

        {/* SECTION 1: Full-bleed violet AV hero */}
        <section
          id="av-hero"
          className="relative"
          style={{ minHeight: "100dvh", overflow: "hidden" }}
          aria-label="Dynamic Audio Visuals coming soon"
        >
          <Image
            src="/av-hero.jpg"
            alt="Violet and ultraviolet light beams crossing a darkened performance space"
            fill priority sizes="100vw"
            className="object-cover"
            style={{ filter: "brightness(0.4) saturate(0.9)" }}
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(180deg, rgba(14,10,26,0.1) 0%, rgba(14,10,26,0.88) 80%)" }}
          />
          <div
            className="relative container-wide flex flex-col justify-end"
            style={{ minHeight: "100dvh", paddingBottom: "var(--space-xl)", paddingTop: "6rem" }}
          >
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            >
              <p className="text-micro text-gold" style={{ marginBottom: "1.25rem" }}>Dynamic Audio Visuals</p>
              <h1
                className="font-display font-semibold text-fg"
                style={{
                  fontSize: "var(--text-hero)",
                  letterSpacing: "var(--tracking-display)",
                  lineHeight: "var(--leading-display)",
                  maxWidth: "12ch",
                  marginBottom: "1.75rem",
                }}
              >
                Sound, light, architecture.
              </h1>
              <p
                style={{ fontSize: "var(--text-subheading)", color: "var(--fg-muted)", maxWidth: "38ch", lineHeight: 1.6, marginBottom: "2.5rem" }}
              >
                Immersive audio-visual production for live events, broadcast, and experiential installations. Launching soon.
              </p>
              <Link
                href="/contact"
                id="av-cta"
                className="inline-flex items-center font-medium transition-all duration-300 hover:scale-[1.03]"
                style={{ color: "var(--base)", background: "var(--gold)", borderRadius: "9999px", padding: "0.875rem 2rem", gap: "0.4rem", fontSize: "0.9375rem", whiteSpace: "nowrap" }}
              >
                Register Interest
                <ArrowUpRight size={16} weight="bold" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* SECTION 2: Minimal interest strip */}
        <section
          className="section-pad"
          style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
          aria-label="Dynamic Audio Visuals launch notification"
        >
          <div
            className="container-wide flex flex-col lg:flex-row items-start lg:items-center justify-between"
            style={{ gap: "2rem" }}
          >
            <p
              className="font-display font-semibold text-fg"
              style={{ fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)", letterSpacing: "-0.02em", lineHeight: 1.3, maxWidth: "34ch" }}
            >
              Dynamic Audio Visuals is in development. Contact us to explore a project in the meantime.
            </p>
            <Link
              href="/contact"
              className="flex-shrink-0 inline-flex items-center font-medium transition-all duration-300"
              style={{ color: "var(--fg)", border: "1px solid var(--border-accent)", borderRadius: "9999px", padding: "0.75rem 1.75rem", gap: "0.3rem", fontSize: "0.9375rem", whiteSpace: "nowrap" }}
            >
              Get in Touch
              <ArrowUpRight size={14} weight="regular" />
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
