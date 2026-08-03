"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Play } from "@phosphor-icons/react";
import { Footer } from "@/components/Footer";
import { ServiceCard } from "@/components/ServiceCard";

/* ─────────────────────────────────────────────
   HOME PAGE
   Theme: graphite/gunmetal + gold
   Layout families used:
   1. Full-bleed cinematic hero (split: overlay left text / right image fill)
   2. Marquee (kinetic text strip)
   3. Bento grid (services directory - Color Block Story exception)
   4. Asymmetric split (text left / tall image right)
   5. Full-width editorial image with overlay quote
   6. Vertical stat columns (3-col, no cards)
   7. Stagger reveal list (capabilities)
   8. Full-bleed CTA (dark, centered - single manifesto moment, justified exception)
   9. Footer
   Total: 8 distinct content sections + footer = 9 sections
   ───────────────────────────────────────────── */

const MARQUEE_ITEMS = [
  "Corporate Summits",
  "Bespoke Weddings",
  "Fashion Productions",
  "Immersive Travel",
  "Audio Visual Design",
  "Brand Experiences",
  "Keynote Direction",
  "Stage Architecture",
];

const services = [
  {
    label: "Corporate Events",
    description: "Six and seven-figure summits, global keynotes, and leadership conferences executed with precision.",
    href: "/services/corporate-events",
    imageSrc: "/corporate-hero.jpg",
    baseColor: "#080808",
    layoutId: "service-card-corporate",
    comingSoon: false,
  },
  {
    label: "Weddings",
    description: "Intimate ceremonies and grand celebrations crafted for the discerning couple.",
    href: "/services/weddings",
    imageSrc: "/weddings-hero.jpg",
    baseColor: "#eeedf0",
    layoutId: "service-card-weddings",
    comingSoon: false,
    lightBg: true,
  },
  {
    label: "Travel Projects",
    description: "Bespoke travel experiences that dissolve the line between destination and event.",
    href: "/services/travel-projects",
    imageSrc: "/travel-hero.jpg",
    baseColor: "#0a1f18",
    layoutId: "service-card-travel",
    comingSoon: true,
  },
  {
    label: "Dynamic Audio Visuals",
    description: "Sound design, light architecture, and immersive AV production for live and broadcast.",
    href: "/services/dynamic-audio-visuals",
    imageSrc: "/av-hero.jpg",
    baseColor: "#0e0a1a",
    layoutId: "service-card-av",
    comingSoon: true,
  },
];

const stats = [
  { value: "18+", label: "Years in production" },
  { value: "340+", label: "Events delivered" },
  { value: "62", label: "Countries reached" },
];

const capabilities = [
  "Venue scouting and architectural production design",
  "Stage, set, and scenic fabrication",
  "Talent coordination and artist direction",
  "Brand identity integration across all touchpoints",
  "On-site production management, end to end",
  "Post-event documentation and film",
];

function MarqueeStrip() {
  const reduce = useReducedMotion();
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      style={{
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
        overflow: "hidden",
        paddingTop: "1.125rem",
        paddingBottom: "1.125rem",
        background: "var(--surface)",
      }}
      aria-hidden="true"
    >
      <motion.div
        className="flex"
        style={{ width: "max-content", gap: "2.5rem" }}
        animate={reduce ? {} : { x: [0, -50 + "%"] }}
        transition={
          reduce
            ? {}
            : {
                x: { duration: 28, ease: "linear", repeat: Infinity },
              }
        }
      >
        {items.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center"
            style={{
              fontSize: "0.75rem",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--fg-muted)",
              whiteSpace: "nowrap",
              gap: "2.5rem",
            }}
          >
            {item}
            <span
              style={{
                display: "inline-block",
                width: "4px",
                height: "4px",
                borderRadius: "9999px",
                background: "var(--gold)",
                flexShrink: 0,
              }}
            />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const reduce = useReducedMotion();

  return (
    /* Layout family 1: Full-bleed cinematic - left text column / right image fill */
    <section
      ref={ref}
      id="hero"
      className="relative"
      style={{ minHeight: "100dvh", overflow: "hidden" }}
    >
      {/* Background image (parallax) */}
      <motion.div
        className="absolute inset-0"
        style={{ y: reduce ? 0 : y }}
      >
        <Image
          src="/home-hero.jpg"
          alt="Dramatic event production auditorium"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ filter: "brightness(0.45) saturate(0.75)" }}
        />
        {/* Left vignette for readability */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(90deg, rgba(26,29,36,0.95) 0%, rgba(26,29,36,0.6) 50%, transparent 100%)",
          }}
        />
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative container-wide flex flex-col justify-end"
        style={{
          minHeight: "100dvh",
          paddingBottom: "var(--space-xl)",
          paddingTop: "6rem",
          opacity: reduce ? 1 : opacity,
        }}
      >
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          style={{ maxWidth: "700px" }}
        >
          <h1
            className="font-display font-semibold text-fg"
            style={{
              fontSize: "var(--text-hero)",
              letterSpacing: "var(--tracking-display)",
              lineHeight: "var(--leading-display)",
              marginBottom: "1.75rem",
            }}
          >
            Where vision
            <br />
            <em
              style={{
                fontStyle: "italic",
                color: "var(--gold)",
                lineHeight: "1.1",
                display: "inline-block",
                paddingBottom: "0.1em",
              }}
            >
              becomes event.
            </em>
          </h1>
          <p
            className="text-fg-muted"
            style={{
              fontSize: "var(--text-subheading)",
              maxWidth: "44ch",
              lineHeight: "1.6",
              marginBottom: "2.5rem",
            }}
          >
            Full-service event production from concept to curtain. Corporate summits, bespoke weddings, immersive experiences.
          </p>
          <div className="flex items-center flex-wrap" style={{ gap: "1rem" }}>
            <Link
              href="/contact"
              id="hero-cta"
              className="flex items-center font-medium transition-all duration-300 hover:scale-[1.03]"
              style={{
                color: "var(--base)",
                background: "var(--gold)",
                borderRadius: "9999px",
                padding: "0.875rem 2rem",
                fontSize: "0.9375rem",
                gap: "0.4rem",
                whiteSpace: "nowrap",
              }}
            >
              Start a Project
              <ArrowUpRight size={16} weight="bold" />
            </Link>
            <Link
              href="#services"
              className="flex items-center font-medium transition-all duration-300"
              style={{
                color: "var(--fg)",
                border: "1px solid var(--border)",
                borderRadius: "9999px",
                padding: "0.875rem 2rem",
                fontSize: "0.9375rem",
                gap: "0.4rem",
                whiteSpace: "nowrap",
              }}
            >
              View Services
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default function HomePage() {
  const reduce = useReducedMotion();

  return (
    <main id="main" style={{ background: "var(--base)" }}>
      {/* SECTION 1: Hero - Layout family: Full-bleed cinematic split */}
      <HeroSection />

      {/* SECTION 2: Marquee - Layout family: Kinetic horizontal text strip */}
      <MarqueeStrip />

      {/* SECTION 3: Services Bento Grid - Layout family: Bento/masonry grid
          COLOR BLOCK STORY EXCEPTION: each card carries its service palette as contained chip */}
      <section
        id="services"
        className="section-pad"
        style={{ background: "var(--base)" }}
        aria-label="Our services"
      >
        <div className="container-wide">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{ marginBottom: "var(--space-lg)" }}
          >
            <h2
              className="font-display font-semibold text-fg"
              style={{
                fontSize: "var(--text-display)",
                letterSpacing: "var(--tracking-display)",
                lineHeight: "var(--leading-heading)",
                maxWidth: "12ch",
              }}
            >
              Four disciplines. One team.
            </h2>
          </motion.div>

          {/* Bento: 2 + 2 grid, all 4 cells filled */}
          <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: "1px", background: "var(--border)" }}>
            {services.map((s, i) => (
              <motion.div
                key={s.href}
                initial={reduce ? false : { opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
              >
                <ServiceCard {...s} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: Asymmetric split - Layout family: 40/60 split text left / tall image right */}
      <section
        className="section-pad"
        style={{ background: "var(--surface)", overflow: "hidden" }}
        aria-label="About Event Dynamics"
      >
        <div className="container-wide grid grid-cols-1 lg:grid-cols-5" style={{ gap: "clamp(2rem,5vw,5rem)", alignItems: "center" }}>
          {/* Text - 2/5 */}
          <motion.div
            className="lg:col-span-2"
            initial={reduce ? false : { opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2
              className="font-display font-semibold text-fg"
              style={{
                fontSize: "var(--text-heading)",
                letterSpacing: "var(--tracking-display)",
                lineHeight: "1.2",
                marginBottom: "1.5rem",
              }}
            >
              Production craft at every scale.
            </h2>
            <p className="text-fg-muted text-small" style={{ lineHeight: 1.75, maxWidth: "38ch", marginBottom: "2rem" }}>
              From a 30-person boardroom gathering to a 5,000-seat arena keynote, we design and operate every element: venue, stage, talent, catering, AV, and the moment that makes it unforgettable.
            </p>
            <div className="rule-gold" style={{ maxWidth: "48px", marginBottom: "2rem" }} />
            <p className="text-small text-fg-muted" style={{ lineHeight: 1.7, maxWidth: "36ch" }}>
              Based across London, New York, and Dubai. Operating in 62 countries.
            </p>
          </motion.div>

          {/* Image - 3/5 */}
          <motion.div
            className="lg:col-span-3"
            initial={reduce ? false : { opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            style={{ position: "relative" }}
          >
            <div style={{ aspectRatio: "4/3", position: "relative", overflow: "hidden" }}>
              <Image
                src="/corporate-detail1.jpg"
                alt="Event production detail: conference table setup"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />
            </div>
            {/* Gold corner accent */}
            <div
              style={{
                position: "absolute",
                bottom: "-1px",
                right: "-1px",
                width: "48px",
                height: "48px",
                borderBottom: "2px solid var(--gold)",
                borderRight: "2px solid var(--gold)",
              }}
            />
          </motion.div>
        </div>
      </section>

      {/* SECTION 5: Full-width editorial image with overlay - Layout family: Cinematic full-bleed with text overlay */}
      <section
        className="relative"
        style={{ minHeight: "clamp(500px, 60vh, 800px)", overflow: "hidden" }}
        aria-label="Event Dynamics in action"
      >
        <Image
          src="/corporate-detail2.jpg"
          alt="Keynote speaker silhouetted against a massive LED stage"
          fill
          sizes="100vw"
          className="object-cover"
          style={{ filter: "brightness(0.4) saturate(0.6)" }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, transparent 30%, rgba(26,29,36,0.9) 100%)" }}
        />
        <div
          className="relative container-wide flex flex-col justify-end"
          style={{ minHeight: "clamp(500px, 60vh, 800px)", paddingBottom: "var(--space-xl)" }}
        >
          <motion.blockquote
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ maxWidth: "700px" }}
          >
            <p
              className="font-display text-fg"
              style={{
                fontSize: "clamp(1.4rem, 3vw, 2.5rem)",
                letterSpacing: "-0.02em",
                lineHeight: 1.3,
                marginBottom: "1.5rem",
              }}
            >
              "They understood the brand before we finished the brief. The result exceeded every expectation."
            </p>
            <footer>
              <cite className="text-small not-italic" style={{ color: "var(--gold)" }}>
                Director of Global Events, Fortune 100 Technology Company
              </cite>
            </footer>
          </motion.blockquote>
        </div>
      </section>

      {/* SECTION 6: Vertical stat columns - Layout family: 3-column numeric display, no cards */}
      <section
        className="section-pad"
        style={{ background: "var(--base)" }}
        aria-label="Company scale"
      >
        <div className="container-wide">
          <div
            className="grid grid-cols-1 md:grid-cols-3"
            style={{ borderTop: "1px solid var(--border)" }}
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="flex flex-col"
                style={{
                  padding: "var(--space-lg) 0",
                  borderRight: i < stats.length - 1 ? "1px solid var(--border)" : "none",
                  paddingRight: i < stats.length - 1 ? "var(--space-lg)" : 0,
                  paddingLeft: i > 0 ? "var(--space-lg)" : 0,
                }}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
              >
                <span
                  className="font-display font-semibold"
                  style={{
                    fontSize: "clamp(3rem, 6vw, 5rem)",
                    color: "var(--gold)",
                    letterSpacing: "-0.04em",
                    lineHeight: 1,
                    marginBottom: "0.75rem",
                  }}
                >
                  {stat.value}
                </span>
                <span className="text-small text-fg-muted">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: Capabilities stagger list - Layout family: Two-column split with grouped stagger list */}
      <section
        className="section-pad"
        style={{ background: "var(--surface)", overflow: "hidden" }}
        aria-label="What we do"
      >
        <div
          className="container-wide grid grid-cols-1 lg:grid-cols-2"
          style={{ gap: "clamp(3rem, 6vw, 6rem)", alignItems: "start" }}
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2
              className="font-display font-semibold text-fg"
              style={{
                fontSize: "var(--text-heading)",
                letterSpacing: "var(--tracking-display)",
                lineHeight: 1.15,
                marginBottom: "1.5rem",
              }}
            >
              Every element, owned.
            </h2>
            <p className="text-fg-muted text-small" style={{ lineHeight: 1.75, maxWidth: "36ch" }}>
              We do not outsource the critical path. Our in-house team controls production design, AV, staging, and logistics so nothing falls through the gap between vendors.
            </p>
          </motion.div>

          <div>
            {capabilities.map((item, i) => (
              <motion.div
                key={item}
                className="flex items-start"
                style={{
                  borderTop: "1px solid var(--border)",
                  paddingTop: "1.125rem",
                  paddingBottom: "1.125rem",
                  gap: "1rem",
                }}
                initial={reduce ? false : { opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                  delay: i * 0.06,
                }}
              >
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "9999px",
                    background: "var(--gold)",
                    flexShrink: 0,
                    marginTop: "0.45rem",
                  }}
                />
                <p className="text-small text-fg" style={{ lineHeight: 1.6 }}>{item}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: Full-width weddings image - Layout family: full-bleed photographic break */}
      <section
        style={{
          height: "clamp(300px, 40vh, 600px)",
          position: "relative",
          overflow: "hidden",
        }}
        aria-hidden="true"
      >
        <Image
          src="/weddings-detail1.jpg"
          alt="Luxury banquet table setting"
          fill
          sizes="100vw"
          className="object-cover"
          style={{ filter: "saturate(0.7) brightness(0.85)" }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(90deg, rgba(26,29,36,0.3) 0%, transparent 50%, rgba(26,29,36,0.5) 100%)" }}
        />
      </section>

      {/* SECTION 9: Full-width CTA - Layout family: centered manifesto moment (single justified use per brief) */}
      <section
        className="section-pad"
        style={{ background: "var(--base)", textAlign: "center" }}
        aria-label="Get started"
      >
        <div className="container-wide flex flex-col items-center">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <div className="rule-gold" style={{ marginBottom: "var(--space-md)", width: "48px" }} />
            <h2
              className="font-display font-semibold text-fg"
              style={{
                fontSize: "var(--text-display)",
                letterSpacing: "var(--tracking-display)",
                lineHeight: "var(--leading-heading)",
                maxWidth: "14ch",
                marginBottom: "1.5rem",
              }}
            >
              Ready to produce the extraordinary?
            </h2>
            <p className="text-fg-muted text-small" style={{ maxWidth: "40ch", lineHeight: 1.7, marginBottom: "2.5rem" }}>
              Tell us what you are planning. We handle everything from the first brief to the last light out.
            </p>
            <Link
              href="/contact"
              className="flex items-center font-medium transition-all duration-300 hover:scale-[1.03]"
              style={{
                color: "var(--base)",
                background: "var(--gold)",
                borderRadius: "9999px",
                padding: "1rem 2.5rem",
                fontSize: "1rem",
                gap: "0.4rem",
                whiteSpace: "nowrap",
              }}
            >
              Start a Project
              <ArrowUpRight size={16} weight="bold" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
