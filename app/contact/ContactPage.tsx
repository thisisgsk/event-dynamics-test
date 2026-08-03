"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MapPin, Phone, Envelope } from "@phosphor-icons/react";
import { Footer } from "@/components/Footer";

/* ─────────────────────────────────────────────
   CONTACT PAGE
   Theme: graphite/gunmetal + gold (same as Home)
   Section-count waiver applied: 4-6 sections, min 3 layout families.
   This is a conversion surface, not a narrative landing page.

   Layout families:
   1. Split-screen header: full-left form / right image panel
   2. Three-column contact info strip (borderless columns, gold accent)
   3. Offices list - horizontal scroll-snap row
   4. Full-bleed image strip (minimal visual breath)
   Total: 4 sections + footer. Waiver satisfied.
   ───────────────────────────────────────────── */

const offices = [
  { city: "London", address: "14 Mercer Street, Covent Garden, WC2H 9QA", role: "Global HQ" },
  { city: "New York", address: "200 Hudson Street, Tribeca, NY 10013", role: "North America" },
  { city: "Dubai", address: "DIFC Gate Village 6, Level 2, Dubai, UAE", role: "Middle East" },
];

const contactInfo = [
  {
    icon: Envelope,
    label: "Email",
    value: "hello@eventdynamics.co",
    href: "mailto:hello@eventdynamics.co",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 800 555 1234",
    href: "tel:+18005551234",
  },
  {
    icon: MapPin,
    label: "Headquarters",
    value: "London, New York, Dubai",
    href: undefined,
  },
];

export default function ContactPage() {
  const reduce = useReducedMotion();
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ background: "var(--base)", color: "var(--fg)" }}>
      <main id="main">

        {/* SECTION 1: Split-screen - form left / image right */}
        <section
          id="contact-form"
          className="grid grid-cols-1 lg:grid-cols-2"
          style={{ minHeight: "100dvh" }}
          aria-label="Start a project"
        >
          {/* Left: Form */}
          <motion.div
            className="flex flex-col justify-center"
            style={{ padding: "clamp(6rem, 8vw, 8rem) clamp(1.5rem, 5vw, 4rem)", paddingTop: "calc(72px + clamp(3rem, 5vw, 5rem))" }}
            initial={reduce ? false : { opacity: 0, x: -32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          >
            <div style={{ maxWidth: "520px" }}>
              <h1
                className="font-display font-semibold text-fg"
                style={{ fontSize: "var(--text-heading)", letterSpacing: "var(--tracking-display)", lineHeight: 1.15, marginBottom: "0.75rem" }}
              >
                Start a Project
              </h1>
              <p className="text-small text-fg-muted" style={{ lineHeight: 1.7, marginBottom: "var(--space-md)" }}>
                Tell us what you are planning. We respond within one business day.
              </p>

              {submitted ? (
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  style={{ padding: "2rem", background: "var(--surface)", borderLeft: "3px solid var(--gold)" }}
                >
                  <p className="font-display font-semibold text-fg" style={{ fontSize: "1.125rem", marginBottom: "0.5rem" }}>
                    Thank you.
                  </p>
                  <p className="text-small text-fg-muted">We have received your message and will be in touch within one business day.</p>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  aria-label="Project inquiry form"
                >
                  <div className="flex flex-col" style={{ gap: "1.25rem" }}>
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="text-small text-fg-muted"
                        style={{ display: "block", marginBottom: "0.4rem" }}
                      >
                        Full Name <span style={{ color: "var(--gold)" }}>*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className="w-full text-small text-fg bg-surface"
                        style={{
                          border: "1px solid var(--border)",
                          padding: "0.75rem 1rem",
                          outline: "none",
                          borderRadius: "0px",
                          transition: "border-color 0.2s",
                          fontFamily: "var(--font-body)",
                        }}
                        onFocus={(e) => (e.target.style.borderColor = "var(--gold)")}
                        onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="text-small text-fg-muted"
                        style={{ display: "block", marginBottom: "0.4rem" }}
                      >
                        Email Address <span style={{ color: "var(--gold)" }}>*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className="w-full text-small text-fg bg-surface"
                        style={{
                          border: "1px solid var(--border)",
                          padding: "0.75rem 1rem",
                          outline: "none",
                          borderRadius: "0px",
                          transition: "border-color 0.2s",
                          fontFamily: "var(--font-body)",
                        }}
                        onFocus={(e) => (e.target.style.borderColor = "var(--gold)")}
                        onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                      />
                    </div>

                    {/* Company */}
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="text-small text-fg-muted"
                        style={{ display: "block", marginBottom: "0.4rem" }}
                      >
                        Company
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Organisation name"
                        className="w-full text-small text-fg bg-surface"
                        style={{
                          border: "1px solid var(--border)",
                          padding: "0.75rem 1rem",
                          outline: "none",
                          borderRadius: "0px",
                          transition: "border-color 0.2s",
                          fontFamily: "var(--font-body)",
                        }}
                        onFocus={(e) => (e.target.style.borderColor = "var(--gold)")}
                        onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                      />
                    </div>

                    {/* Service */}
                    <div>
                      <label
                        htmlFor="contact-service"
                        className="text-small text-fg-muted"
                        style={{ display: "block", marginBottom: "0.4rem" }}
                      >
                        Service
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        className="w-full text-small text-fg bg-surface"
                        style={{
                          border: "1px solid var(--border)",
                          padding: "0.75rem 1rem",
                          outline: "none",
                          borderRadius: "0px",
                          transition: "border-color 0.2s",
                          fontFamily: "var(--font-body)",
                          appearance: "none",
                          cursor: "pointer",
                        }}
                        onFocus={(e) => (e.target.style.borderColor = "var(--gold)")}
                        onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                      >
                        <option value="">Select a service</option>
                        <option value="corporate-events">Corporate Events</option>
                        <option value="weddings">Weddings</option>
                        <option value="travel-projects">Travel Projects</option>
                        <option value="dynamic-audio-visuals">Dynamic Audio Visuals</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="contact-message"
                        className="text-small text-fg-muted"
                        style={{ display: "block", marginBottom: "0.4rem" }}
                      >
                        Tell us about your event <span style={{ color: "var(--gold)" }}>*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        required
                        rows={5}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Date, scale, ambitions, any other context..."
                        className="w-full text-small text-fg bg-surface resize-none"
                        style={{
                          border: "1px solid var(--border)",
                          padding: "0.75rem 1rem",
                          outline: "none",
                          borderRadius: "0px",
                          transition: "border-color 0.2s",
                          fontFamily: "var(--font-body)",
                        }}
                        onFocus={(e) => (e.target.style.borderColor = "var(--gold)")}
                        onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                      />
                    </div>

                    <button
                      id="contact-submit"
                      type="submit"
                      className="flex items-center justify-center font-medium transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                      style={{
                        color: "var(--base)",
                        background: "var(--gold)",
                        borderRadius: "9999px",
                        padding: "0.875rem 2rem",
                        fontSize: "0.9375rem",
                        gap: "0.4rem",
                        cursor: "pointer",
                        border: "none",
                        width: "fit-content",
                        fontFamily: "var(--font-body)",
                      }}
                    >
                      Send Message
                      <ArrowUpRight size={16} weight="bold" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>

          {/* Right: Image panel */}
          <div
            className="hidden lg:block relative"
            style={{ position: "sticky", top: 0, height: "100dvh" }}
          >
            <Image
              src="/home-hero.jpg"
              alt="Dramatic event production space"
              fill
              sizes="50vw"
              className="object-cover"
              style={{ filter: "brightness(0.4) saturate(0.65)" }}
            />
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(90deg, rgba(26,29,36,0.4) 0%, transparent 100%)" }}
            />
          </div>
        </section>

        {/* SECTION 2: Contact info strip - three columns, no cards */}
        <section
          className="section-pad"
          style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
          aria-label="Contact information"
        >
          <div className="container-wide">
            <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: "2rem" }}>
              {contactInfo.map((c, i) => {
                const Icon = c.icon;
                return (
                  <motion.div
                    key={c.label}
                    className="flex flex-col"
                    initial={reduce ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
                  >
                    <Icon size={22} weight="light" style={{ color: "var(--gold)", marginBottom: "1rem" }} />
                    <p className="text-micro text-fg-dim" style={{ marginBottom: "0.375rem" }}>{c.label}</p>
                    {c.href ? (
                      <a
                        href={c.href}
                        className="text-small text-fg hover-line"
                        style={{ fontWeight: 500 }}
                      >
                        {c.value}
                      </a>
                    ) : (
                      <p className="text-small text-fg" style={{ fontWeight: 500 }}>{c.value}</p>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 3: Offices horizontal scroll-snap row */}
        <section
          className="section-pad"
          style={{ background: "var(--base)" }}
          aria-label="Our offices"
        >
          <div className="container-wide">
            <h2
              className="font-display font-semibold text-fg"
              style={{ fontSize: "var(--text-heading)", letterSpacing: "var(--tracking-display)", lineHeight: 1.15, marginBottom: "var(--space-lg)" }}
            >
              Where to find us.
            </h2>
            <div
              className="grid grid-cols-1 md:grid-cols-3"
              style={{ borderTop: "1px solid var(--border)" }}
            >
              {offices.map((o, i) => (
                <motion.div
                  key={o.city}
                  className="flex flex-col"
                  style={{
                    paddingTop: "var(--space-md)",
                    paddingBottom: "var(--space-md)",
                    paddingRight: i < offices.length - 1 ? "var(--space-lg)" : 0,
                    paddingLeft: i > 0 ? "var(--space-lg)" : 0,
                    borderRight: i < offices.length - 1 ? "1px solid var(--border)" : "none",
                  }}
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
                >
                  <span className="text-micro text-gold" style={{ marginBottom: "0.75rem" }}>{o.role}</span>
                  <h3 className="font-display font-semibold text-fg" style={{ fontSize: "1.5rem", letterSpacing: "-0.025em", marginBottom: "0.5rem" }}>
                    {o.city}
                  </h3>
                  <p className="text-small text-fg-muted" style={{ lineHeight: 1.65 }}>{o.address}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: Full-bleed image strip */}
        <section
          style={{ height: "clamp(240px, 32vh, 480px)", position: "relative", overflow: "hidden" }}
          aria-hidden="true"
        >
          <Image
            src="/corporate-detail2.jpg"
            alt="Event production in action"
            fill
            sizes="100vw"
            className="object-cover"
            style={{ filter: "brightness(0.35) saturate(0.5)" }}
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(90deg, rgba(26,29,36,0.5) 0%, transparent 50%, rgba(26,29,36,0.5) 100%)" }}
          />
        </section>

      </main>
      <Footer />
    </div>
  );
}
