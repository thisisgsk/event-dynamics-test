"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle, Globe, Users, Monitor, Lightbulb } from "@phosphor-icons/react";
import { Footer } from "@/components/Footer";

/* ─────────────────────────────────────────────
   CORPORATE EVENTS PAGE
   Theme: onyx-black + gold
   data-theme="corporate" on wrapper div
   Layout families:
   1. Full-bleed cinematic hero (full-bleed image, bottom-anchored text)
   2. Three-column feature tiles (no cards, border-top lines)
   3. Asymmetric split (image right / text left, image-led)
   4. Full-bleed image with overlay statistics
   5. Horizontal scrolling process (5 steps in a horizontal row)
   6. Stagger list (deliverables)
   7. Reversed asymmetric split (text right / image left)
   8. Full-width CTA
   Total: 8 content sections + footer
   ───────────────────────────────────────────── */

const features = [
  {
    icon: Globe,
    title: "Global Reach",
    body: "In-country production teams on six continents. Customs clearance, local partnerships, and ground logistics handled.",
  },
  {
    icon: Users,
    title: "Audience Scale",
    body: "Intimate board retreats to 10,000-seat convention centers. Every seat engineered for the same experience.",
  },
  {
    icon: Monitor,
    title: "Hybrid Production",
    body: "Seamless live broadcast and virtual event integration. Remote audiences receive the same branded treatment.",
  },
];

const processSteps = [
  { num: "01", label: "Brief", desc: "We listen before we design. Deep discovery with your stakeholders to understand the event's true objective." },
  { num: "02", label: "Concept", desc: "A creative direction deck with venue options, stage architecture, and experiential flow." },
  { num: "03", label: "Design", desc: "Full production design: set renders, lighting plans, AV schematics, run-of-show." },
  { num: "04", label: "Build", desc: "Fabrication, tech install, rehearsals, and contingency planning. Nothing left to chance." },
  { num: "05", label: "Deliver", desc: "On-site production management by our lead producer from load-in to the final light out." },
];

const deliverables = [
  "Venue selection and contract negotiation",
  "Stage, set, and scenic design and build",
  "Audio, visual, and lighting production",
  "Keynote speaker coaching and direction",
  "Delegate registration and experience management",
  "Catering concept and service direction",
  "Photography and film documentation",
  "Post-event reporting and debrief",
];

export default function CorporatePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const reduce = useReducedMotion();

  return (
    <div data-theme="corporate" style={{ background: "var(--base)", color: "var(--fg)" }}>
      <main id="main">

        {/* SECTION 1: Full-bleed cinematic hero */}
        <section
          ref={heroRef}
          id="corporate-hero"
          className="relative"
          style={{ minHeight: "100dvh", overflow: "hidden" }}
          aria-label="Corporate Events"
        >
          <motion.div className="absolute inset-0" style={{ y: reduce ? 0 : heroY }}>
            <Image
              src="/corporate-hero.jpg"
              alt="Corporate summit auditorium filled with executives"
              fill priority sizes="100vw"
              className="object-cover"
              style={{ filter: "brightness(0.35) saturate(0.65)" }}
            />
          </motion.div>
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(180deg, rgba(8,8,8,0.1) 0%, rgba(8,8,8,0.92) 80%)" }}
          />
          <div
            className="relative container-wide flex flex-col justify-end"
            style={{ minHeight: "100dvh", paddingBottom: "var(--space-xl)", paddingTop: "6rem" }}
          >
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            >
              <p className="text-micro text-gold" style={{ marginBottom: "1.25rem" }}>Corporate Events</p>
              <h1
                className="font-display font-semibold text-fg"
                style={{
                  fontSize: "var(--text-hero)",
                  letterSpacing: "var(--tracking-display)",
                  lineHeight: "var(--leading-display)",
                  maxWidth: "14ch",
                  marginBottom: "1.75rem",
                }}
              >
                Summits that set the agenda.
              </h1>
              <p className="text-fg-muted" style={{ fontSize: "var(--text-subheading)", maxWidth: "42ch", lineHeight: 1.6, marginBottom: "2.5rem" }}>
                Six and seven-figure event production for leadership teams, global conferences, and brand moments that matter.
              </p>
              <Link
                href="/contact"
                id="corporate-hero-cta"
                className="inline-flex items-center font-medium transition-all duration-300 hover:scale-[1.03]"
                style={{ color: "var(--base)", background: "var(--gold)", borderRadius: "9999px", padding: "0.875rem 2rem", gap: "0.4rem", fontSize: "0.9375rem", whiteSpace: "nowrap" }}
              >
                Plan Your Summit
                <ArrowUpRight size={16} weight="bold" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* SECTION 2: Three-column feature tiles - no card containers, hairline borders */}
        <section className="section-pad" style={{ background: "var(--base)" }} aria-label="Why Event Dynamics for corporate">
          <div className="container-wide">
            <div
              className="grid grid-cols-1 md:grid-cols-3"
              style={{ borderTop: "1px solid var(--border)" }}
            >
              {features.map((f, i) => {
                const Icon = f.icon;
                return (
                  <motion.div
                    key={f.title}
                    className="flex flex-col"
                    style={{
                      paddingTop: "var(--space-lg)",
                      paddingBottom: "var(--space-lg)",
                      paddingRight: i < features.length - 1 ? "var(--space-lg)" : 0,
                      paddingLeft: i > 0 ? "var(--space-lg)" : 0,
                      borderRight: i < features.length - 1 ? "1px solid var(--border)" : "none",
                    }}
                    initial={reduce ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
                  >
                    <Icon size={28} weight="light" style={{ color: "var(--gold)", marginBottom: "1.25rem" }} />
                    <h3 className="font-display font-semibold text-fg" style={{ fontSize: "1.125rem", marginBottom: "0.75rem", letterSpacing: "-0.015em" }}>
                      {f.title}
                    </h3>
                    <p className="text-small text-fg-muted" style={{ lineHeight: 1.7, maxWidth: "32ch" }}>
                      {f.body}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 3: Asymmetric split - image right 3/5, text left 2/5 */}
        <section className="section-pad" style={{ background: "var(--surface)", overflow: "hidden" }} aria-label="Production at scale">
          <div
            className="container-wide grid grid-cols-1 lg:grid-cols-5"
            style={{ gap: "clamp(2rem, 5vw, 5rem)", alignItems: "center" }}
          >
            <motion.div
              className="lg:col-span-2"
              initial={reduce ? false : { opacity: 0, x: -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2
                className="font-display font-semibold text-fg"
                style={{ fontSize: "var(--text-heading)", letterSpacing: "var(--tracking-display)", lineHeight: 1.15, marginBottom: "1.5rem" }}
              >
                From brief to standing ovation.
              </h2>
              <p className="text-small text-fg-muted" style={{ lineHeight: 1.75, maxWidth: "36ch", marginBottom: "2rem" }}>
                Our production directors embed with your team from day one. They own the timeline, the vendor relationships, and every escalation so your leadership can focus on the content, not the logistics.
              </p>
              <div className="rule-gold" style={{ maxWidth: "48px" }} />
            </motion.div>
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
                  src="/corporate-detail2.jpg"
                  alt="Keynote speaker on stage at a major corporate event"
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>
              <div style={{ position: "absolute", top: "-1px", left: "-1px", width: "48px", height: "48px", borderTop: "2px solid var(--gold)", borderLeft: "2px solid var(--gold)" }} />
            </motion.div>
          </div>
        </section>

        {/* SECTION 4: Full-bleed image with overlay stat strip */}
        <section
          className="relative"
          style={{ minHeight: "clamp(420px, 55vh, 700px)", overflow: "hidden" }}
          aria-label="Corporate events by the numbers"
        >
          <Image
            src="/corporate-detail1.jpg"
            alt="Summit conference table detail from above"
            fill sizes="100vw"
            className="object-cover"
            style={{ filter: "brightness(0.3) saturate(0.5)" }}
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(8,8,8,0.4) 0%, rgba(8,8,8,0.85) 100%)" }} />
          <div
            className="relative container-wide flex flex-col justify-end"
            style={{ minHeight: "clamp(420px, 55vh, 700px)", paddingBottom: "var(--space-xl)" }}
          >
            <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: "3rem", borderTop: "1px solid rgba(201,168,76,0.25)", paddingTop: "2.5rem" }}>
              {[
                { val: "340+", lbl: "Corporate events produced" },
                { val: "62", lbl: "Countries operated in" },
                { val: "97%", lbl: "Client retention rate" },
              ].map((s, i) => (
                <motion.div
                  key={s.lbl}
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
                >
                  <div className="font-display font-semibold" style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)", color: "var(--gold)", letterSpacing: "-0.04em", lineHeight: 1, marginBottom: "0.5rem" }}>
                    {s.val}
                  </div>
                  <div className="text-small text-fg-muted">{s.lbl}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: Horizontal process steps - Layout family: horizontal scrolling row */}
        <section className="section-pad" style={{ background: "var(--base)" }} aria-label="Our process">
          <div className="container-wide">
            <h2
              className="font-display font-semibold text-fg"
              style={{ fontSize: "var(--text-heading)", letterSpacing: "var(--tracking-display)", lineHeight: 1.15, marginBottom: "var(--space-lg)", maxWidth: "16ch" }}
            >
              How we build your event.
            </h2>
            <div className="overflow-x-auto -mx-4 px-4 pb-4" style={{ scrollbarWidth: "none" }}>
              <div className="flex" style={{ gap: "0px", minWidth: "max-content" }}>
                {processSteps.map((step, i) => (
                  <motion.div
                    key={step.num}
                    className="flex flex-col"
                    style={{
                      borderLeft: "1px solid var(--border)",
                      paddingLeft: "1.75rem",
                      paddingRight: "2.5rem",
                      maxWidth: "240px",
                      minWidth: "200px",
                    }}
                    initial={reduce ? false : { opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
                  >
                    <span className="font-mono text-gold" style={{ fontSize: "0.7rem", letterSpacing: "0.12em", marginBottom: "0.75rem" }}>
                      {step.num}
                    </span>
                    <h3 className="font-display font-semibold text-fg" style={{ fontSize: "1.125rem", letterSpacing: "-0.015em", marginBottom: "0.75rem" }}>
                      {step.label}
                    </h3>
                    <p className="text-small text-fg-muted" style={{ lineHeight: 1.65 }}>{step.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: Deliverables stagger list - Layout family: two-col grid stagger */}
        <section className="section-pad" style={{ background: "var(--surface)" }} aria-label="What is included">
          <div className="container-wide grid grid-cols-1 lg:grid-cols-2" style={{ gap: "clamp(3rem, 6vw, 6rem)", alignItems: "start" }}>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2
                className="font-display font-semibold text-fg"
                style={{ fontSize: "var(--text-heading)", letterSpacing: "var(--tracking-display)", lineHeight: 1.15 }}
              >
                Everything in scope.
              </h2>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: "0" }}>
              {deliverables.map((item, i) => (
                <motion.div
                  key={item}
                  className="flex items-start"
                  style={{ borderTop: "1px solid var(--border)", padding: "1rem 1rem 1rem 0", gap: "0.75rem" }}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: i * 0.05 }}
                >
                  <CheckCircle size={16} weight="light" style={{ color: "var(--gold)", flexShrink: 0, marginTop: "0.15rem" }} />
                  <p className="text-small text-fg-muted" style={{ lineHeight: 1.55 }}>{item}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7: Reversed split - wedding contrast image + quote */}
        <section className="section-pad" style={{ background: "var(--base)", overflow: "hidden" }} aria-label="Client perspective">
          <div
            className="container-wide grid grid-cols-1 lg:grid-cols-2"
            style={{ gap: "clamp(2rem, 5vw, 5rem)", alignItems: "center" }}
          >
            {/* Image LEFT */}
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              style={{ position: "relative" }}
            >
              <div style={{ aspectRatio: "1/1", position: "relative", overflow: "hidden" }}>
                <Image
                  src="/home-hero.jpg"
                  alt="Dramatic event auditorium view from the stage"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  style={{ filter: "brightness(0.55) saturate(0.7)" }}
                />
              </div>
            </motion.div>
            {/* Text RIGHT */}
            <motion.div
              initial={reduce ? false : { opacity: 0, x: 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            >
              <blockquote>
                <p
                  className="font-display text-fg"
                  style={{ fontSize: "clamp(1.25rem, 2.5vw, 2rem)", letterSpacing: "-0.015em", lineHeight: 1.4, marginBottom: "1.5rem" }}
                >
                  "Event Dynamics produced our global leadership summit across three continents simultaneously. Flawless execution. Not a single contingency was left unplanned."
                </p>
                <footer>
                  <cite className="text-small not-italic text-gold">
                    Chief Marketing Officer, Global Financial Institution
                  </cite>
                </footer>
              </blockquote>
            </motion.div>
          </div>
        </section>

        {/* SECTION 8: CTA */}
        <section className="section-pad" style={{ background: "var(--surface-2)" }} aria-label="Get started with corporate events">
          <div className="container-wide flex flex-col lg:flex-row items-start lg:items-center justify-between" style={{ gap: "2rem" }}>
            <h2
              className="font-display font-semibold text-fg"
              style={{ fontSize: "var(--text-heading)", letterSpacing: "var(--tracking-display)", lineHeight: 1.15, maxWidth: "22ch" }}
            >
              Your next summit starts with a conversation.
            </h2>
            <Link
              href="/contact"
              id="corporate-cta"
              className="flex-shrink-0 inline-flex items-center font-medium transition-all duration-300 hover:scale-[1.03]"
              style={{ color: "var(--base)", background: "var(--gold)", borderRadius: "9999px", padding: "0.875rem 2rem", gap: "0.4rem", fontSize: "0.9375rem", whiteSpace: "nowrap" }}
            >
              Plan Your Event
              <ArrowUpRight size={16} weight="bold" />
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
