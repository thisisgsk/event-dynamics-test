"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Flower, Clock, PencilSimpleLine, Camera } from "@phosphor-icons/react";
import { Footer } from "@/components/Footer";

/* ─────────────────────────────────────────────
   WEDDINGS PAGE
   Theme: porcelain-white (cool neutral) + gold
   data-theme="weddings" on wrapper
   Layout families:
   1. Cinematic hero - bottom-anchored, porcelain overlay fade
   2. Philosophy statement - full-width single editorial column, no split header
   3. Two-column asymmetric: tall portrait image / nested text block
   4. Three feature tiles (services offered, no cards, border-top)
   5. Full-bleed image break with centered pull quote
   6. Process timeline - vertical numbered alternating
   7. 2x2 detail image mosaic
   8. Reversed split - image left, testimonial right
   Total: 8 sections + footer
   ───────────────────────────────────────────── */

const offerings = [
  {
    icon: Flower,
    title: "Ceremony Design",
    body: "Architectural floral compositions, altar design, aisle concept, and spatial planning for the ceremony moment.",
  },
  {
    icon: Clock,
    title: "Day-of Direction",
    body: "A dedicated production director ensures every element runs on the second, invisibly.",
  },
  {
    icon: PencilSimpleLine,
    title: "Concept and Styling",
    body: "From the first mood board to the last tablescape, a coherent visual world carried across every touchpoint.",
  },
  {
    icon: Camera,
    title: "Documentation",
    body: "Curated photography and film direction. The archive of your day, crafted as carefully as the day itself.",
  },
];

const weddingProcess = [
  { label: "Discovery", desc: "An extended conversation about who you are as a couple, what you love, and what you refuse to compromise." },
  { label: "Vision", desc: "A single, cohesive creative direction. Not a Pinterest board. A considered point of view." },
  { label: "Design", desc: "Venue curation, floral direction, lighting concept, stationery, and every designed object in between." },
  { label: "Produce", desc: "Full vendor coordination, build schedules, timing sheets, and contingency plans for everything." },
  { label: "Present", desc: "Your day, exactly as you imagined it, delivered without a single visible effort on your part." },
];

export default function WeddingsPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const reduce = useReducedMotion();

  return (
    <div data-theme="weddings" style={{ background: "var(--base)", color: "var(--fg)" }}>
      <main id="main">

        {/* SECTION 1: Cinematic hero - image fills, porcelain fade from bottom */}
        <section
          ref={heroRef}
          id="weddings-hero"
          className="relative"
          style={{ minHeight: "100dvh", overflow: "hidden" }}
          aria-label="Weddings by Event Dynamics"
        >
          <motion.div className="absolute inset-0" style={{ y: reduce ? 0 : heroY }}>
            <Image
              src="/weddings-hero.jpg"
              alt="White garden roses and gold detail on a cool white surface"
              fill priority sizes="100vw"
              className="object-cover"
              style={{ filter: "brightness(0.78) saturate(0.85)" }}
            />
          </motion.div>
          {/* Porcelain fade from bottom - draws text onto light base */}
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(180deg, transparent 30%, rgba(238,237,240,0.95) 85%, rgba(238,237,240,1) 100%)" }}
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
              <p className="text-micro" style={{ color: "var(--gold)", marginBottom: "1.25rem" }}>Weddings</p>
              <h1
                className="font-display font-semibold"
                style={{
                  fontSize: "var(--text-hero)",
                  letterSpacing: "var(--tracking-display)",
                  lineHeight: "var(--leading-display)",
                  color: "var(--fg)",
                  maxWidth: "14ch",
                  marginBottom: "1.75rem",
                }}
              >
                A day worth remembering.
              </h1>
              <p
                style={{
                  fontSize: "var(--text-subheading)",
                  color: "var(--fg-muted)",
                  maxWidth: "42ch",
                  lineHeight: 1.6,
                  marginBottom: "2.5rem",
                }}
              >
                Luxury wedding production for couples who understand that the best events feel effortless.
              </p>
              <Link
                href="/contact"
                id="weddings-hero-cta"
                className="inline-flex items-center font-medium transition-all duration-300 hover:scale-[1.03]"
                style={{ color: "var(--base)", background: "var(--gold)", borderRadius: "9999px", padding: "0.875rem 2rem", gap: "0.4rem", fontSize: "0.9375rem", whiteSpace: "nowrap" }}
              >
                Begin Your Wedding
                <ArrowUpRight size={16} weight="bold" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* SECTION 2: Philosophy - full-width editorial column, no split header */}
        <section className="section-pad" style={{ background: "var(--base)" }} aria-label="Our philosophy">
          <div className="container-wide">
            <motion.div
              className="grid grid-cols-1 lg:grid-cols-5"
              style={{ gap: "clamp(2rem, 5vw, 5rem)", alignItems: "start" }}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="lg:col-span-2">
                <p
                  className="font-display font-semibold"
                  style={{ fontSize: "var(--text-heading)", letterSpacing: "var(--tracking-display)", lineHeight: 1.15, color: "var(--fg)", marginBottom: "1.5rem" }}
                >
                  Not a wedding planner. A wedding producer.
                </p>
              </div>
              <div className="lg:col-span-3">
                <p className="text-small" style={{ color: "var(--fg-muted)", lineHeight: 1.8, maxWidth: "52ch", marginBottom: "1.5rem" }}>
                  The difference is scale, precision, and creative control. Wedding planners coordinate vendors. We design and produce an event from the ground up, treating every element of your day as a design decision.
                </p>
                <p className="text-small" style={{ color: "var(--fg-muted)", lineHeight: 1.8, maxWidth: "52ch" }}>
                  The floral arrangement, the lighting at dusk, the weight of the paper stock on the invitation, the six seconds of silence before the music begins. Each one matters.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 3: Two-column asymmetric - tall portrait left / text right */}
        <section className="section-pad" style={{ background: "var(--surface)", overflow: "hidden" }} aria-label="Wedding details">
          <div
            className="container-wide grid grid-cols-1 lg:grid-cols-5"
            style={{ gap: "clamp(2rem, 5vw, 5rem)", alignItems: "center" }}
          >
            {/* Tall portrait image LEFT - 2/5 */}
            <motion.div
              className="lg:col-span-2"
              initial={reduce ? false : { opacity: 0, x: -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              style={{ position: "relative" }}
            >
              <div style={{ aspectRatio: "2/3", position: "relative", overflow: "hidden" }}>
                <Image
                  src="/weddings-detail2.jpg"
                  alt="Wedding aisle looking toward a gold arch at the altar"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div style={{ position: "absolute", bottom: "-1px", right: "-1px", width: "48px", height: "48px", borderBottom: "2px solid var(--gold)", borderRight: "2px solid var(--gold)" }} />
            </motion.div>

            {/* Text RIGHT - 3/5 */}
            <motion.div
              className="lg:col-span-3"
              initial={reduce ? false : { opacity: 0, x: 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            >
              <p className="text-small" style={{ color: "var(--fg-muted)", lineHeight: 1.8, maxWidth: "44ch", marginBottom: "2rem" }}>
                Every wedding is a commission. We do not offer packages. We do not reuse concepts. We begin with a blank sheet and build a visual world that belongs only to you.
              </p>
              <p className="text-small" style={{ color: "var(--fg-muted)", lineHeight: 1.8, maxWidth: "44ch" }}>
                Ceremonies from 20 to 500 guests. Venues from private estates to listed heritage buildings. All continents.
              </p>
            </motion.div>
          </div>
        </section>

        {/* SECTION 4: Offerings tiles - no card containers, hairline border-top */}
        <section className="section-pad" style={{ background: "var(--base)" }} aria-label="What we offer">
          <div className="container-wide">
            <h2
              className="font-display font-semibold"
              style={{ fontSize: "var(--text-heading)", letterSpacing: "var(--tracking-display)", lineHeight: 1.15, color: "var(--fg)", marginBottom: "var(--space-lg)", maxWidth: "16ch" }}
            >
              What we bring to your day.
            </h2>
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
              style={{ borderTop: "1px solid var(--border)" }}
            >
              {offerings.map((o, i) => {
                const Icon = o.icon;
                return (
                  <motion.div
                    key={o.title}
                    className="flex flex-col"
                    style={{
                      paddingTop: "var(--space-md)",
                      paddingBottom: "var(--space-md)",
                      paddingRight: i < offerings.length - 1 ? "var(--space-md)" : 0,
                      paddingLeft: i > 0 ? "var(--space-md)" : 0,
                      borderRight: i < offerings.length - 1 ? "1px solid var(--border)" : "none",
                    }}
                    initial={reduce ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
                  >
                    <Icon size={24} weight="light" style={{ color: "var(--gold)", marginBottom: "1rem" }} />
                    <h3 className="font-display font-semibold" style={{ fontSize: "1rem", letterSpacing: "-0.015em", color: "var(--fg)", marginBottom: "0.6rem" }}>
                      {o.title}
                    </h3>
                    <p className="text-small" style={{ color: "var(--fg-muted)", lineHeight: 1.65 }}>{o.body}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 5: Full-bleed image with centered pull quote */}
        <section
          className="relative"
          style={{ minHeight: "clamp(440px, 60vh, 750px)", overflow: "hidden" }}
          aria-label="Client testimonial"
        >
          <Image
            src="/weddings-detail1.jpg"
            alt="Luxury wedding banquet table in a marble ballroom"
            fill sizes="100vw"
            className="object-cover"
            style={{ filter: "brightness(0.35) saturate(0.6)" }}
          />
          <div className="absolute inset-0" style={{ background: "rgba(238,237,240,0.08)" }} />
          <div
            className="relative container-wide flex flex-col items-start justify-end"
            style={{ minHeight: "clamp(440px, 60vh, 750px)", paddingBottom: "var(--space-xl)" }}
          >
            <motion.blockquote
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              style={{ maxWidth: "640px" }}
            >
              <p
                className="font-display"
                style={{ fontSize: "clamp(1.4rem, 3vw, 2.5rem)", letterSpacing: "-0.02em", lineHeight: 1.3, color: "#f2f0eb", marginBottom: "1.5rem" }}
              >
                "We had a vision but no idea how to realise it. Event Dynamics turned it into the most beautiful day of our lives."
              </p>
              <footer>
                <cite className="text-small not-italic" style={{ color: "var(--gold)" }}>
                  Couple, Private Estate Wedding, Tuscany
                </cite>
              </footer>
            </motion.blockquote>
          </div>
        </section>

        {/* SECTION 6: Process timeline - vertical numbered alternating */}
        <section className="section-pad" style={{ background: "var(--base)" }} aria-label="Wedding planning process">
          <div className="container-wide">
            <h2
              className="font-display font-semibold"
              style={{ fontSize: "var(--text-heading)", letterSpacing: "var(--tracking-display)", lineHeight: 1.15, color: "var(--fg)", marginBottom: "var(--space-lg)", maxWidth: "18ch" }}
            >
              From first meeting to final toast.
            </h2>
            <div className="flex flex-col" style={{ gap: "0px" }}>
              {weddingProcess.map((step, i) => (
                <motion.div
                  key={step.label}
                  className="grid grid-cols-1 md:grid-cols-5"
                  style={{
                    borderTop: "1px solid var(--border)",
                    paddingTop: "1.75rem",
                    paddingBottom: "1.75rem",
                    gap: "1.5rem",
                    alignItems: "start",
                  }}
                  initial={reduce ? false : { opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: i * 0.07 }}
                >
                  <div className="md:col-span-1 flex items-center" style={{ gap: "1rem" }}>
                    <span className="font-mono" style={{ fontSize: "0.7rem", letterSpacing: "0.12em", color: "var(--gold)" }}>
                      0{i + 1}
                    </span>
                    <span className="font-display font-semibold" style={{ fontSize: "1rem", color: "var(--fg)", letterSpacing: "-0.01em" }}>
                      {step.label}
                    </span>
                  </div>
                  <p className="md:col-span-4 text-small" style={{ color: "var(--fg-muted)", lineHeight: 1.7, maxWidth: "52ch" }}>
                    {step.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 7: 2x2 detail image mosaic - Layout family: asymmetric grid of images */}
        <section
          className="section-pad"
          style={{ background: "var(--surface)" }}
          aria-label="Wedding details gallery"
        >
          <div className="container-wide grid grid-cols-2 lg:grid-cols-4" style={{ gap: "1px", background: "var(--border)" }}>
            {[
              { src: "/weddings-hero.jpg", alt: "White roses detail" },
              { src: "/weddings-detail2.jpg", alt: "Wedding aisle with gold arch" },
              { src: "/weddings-detail1.jpg", alt: "Banquet table setting" },
              { src: "/home-hero.jpg", alt: "Grand event space" },
            ].map((img, i) => (
              <motion.div
                key={img.alt}
                style={{ aspectRatio: i % 3 === 0 ? "3/4" : "1/1", position: "relative", overflow: "hidden" }}
                initial={reduce ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                  style={{ filter: "saturate(0.75) brightness(0.9)" }}
                />
              </motion.div>
            ))}
          </div>
        </section>

        {/* SECTION 8: CTA row */}
        <section className="section-pad" style={{ background: "var(--base)" }} aria-label="Start your wedding">
          <div className="container-wide flex flex-col lg:flex-row items-start lg:items-center justify-between" style={{ gap: "2rem" }}>
            <h2
              className="font-display font-semibold"
              style={{ fontSize: "var(--text-heading)", letterSpacing: "var(--tracking-display)", lineHeight: 1.15, color: "var(--fg)", maxWidth: "22ch" }}
            >
              Your wedding belongs to you. Let us produce it.
            </h2>
            <Link
              href="/contact"
              id="weddings-cta"
              className="flex-shrink-0 inline-flex items-center font-medium transition-all duration-300 hover:scale-[1.03]"
              style={{ color: "var(--base)", background: "var(--gold)", borderRadius: "9999px", padding: "0.875rem 2rem", gap: "0.4rem", fontSize: "0.9375rem", whiteSpace: "nowrap" }}
            >
              Begin Your Wedding
              <ArrowUpRight size={16} weight="bold" />
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
