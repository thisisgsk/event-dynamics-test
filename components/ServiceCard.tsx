"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react";
import Image from "next/image";

interface ServiceCardProps {
  label: string;
  description: string;
  href: string;
  imageSrc: string;
  /** CSS color for this service's base palette */
  baseColor: string;
  /** CSS color for chip border (for porcelain) */
  chipOutline?: string;
  comingSoon?: boolean;
  /** layoutId for shared-element transition */
  layoutId: string;
  /** When true, the card background is light — use dark text */
  lightBg?: boolean;
}

export function ServiceCard({
  label,
  description,
  href,
  imageSrc,
  baseColor,
  chipOutline,
  comingSoon = false,
  layoutId,
  lightBg = false,
}: ServiceCardProps) {
  const labelColor = lightBg ? "#1a1820" : "#f2f0eb";
  const descColor = lightBg ? "rgba(26,24,32,0.6)" : "rgba(242,240,235,0.55)";
  return (
    <motion.div layoutId={layoutId} style={{ position: "relative" }}>
      <Link
        href={href}
        className="group block overflow-hidden"
        style={{
          borderRadius: "0px",
          border: "1px solid var(--border)",
          backgroundColor: baseColor,
          position: "relative",
        }}
        aria-label={comingSoon ? `${label} (Coming Soon)` : label}
      >
        {/* Image */}
        <div style={{ aspectRatio: "3/2", overflow: "hidden", position: "relative" }}>
          <Image
            src={imageSrc}
            alt={`${label} event`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            style={{ filter: "brightness(0.7) saturate(0.8)" }}
          />
          {/* Gold accent overlay on hover */}
          <div
            className="absolute inset-0 transition-opacity duration-500 opacity-0 group-hover:opacity-100"
            style={{ background: "linear-gradient(135deg, transparent 60%, rgba(201,168,76,0.15) 100%)" }}
          />
          {comingSoon && (
            <div
              className="absolute top-4 right-4 text-micro font-medium"
              style={{
                color: "var(--gold)",
                background: "rgba(0,0,0,0.6)",
                borderRadius: "9999px",
                padding: "0.3rem 0.75rem",
                letterSpacing: "0.12em",
                backdropFilter: "blur(8px)",
              }}
            >
              Coming Soon
            </div>
          )}
        </div>

        {/* Content */}
        <div style={{ padding: "1.5rem" }}>
          <div className="flex items-center justify-between">
            <div>
              <h3
                className="font-display font-semibold text-subheading"
                style={{ color: labelColor, letterSpacing: "-0.02em", marginBottom: "0.375rem" }}
              >
                {label}
              </h3>
              <p className="text-small" style={{ color: descColor, lineHeight: 1.6, maxWidth: "32ch" }}>
                {description}
              </p>
            </div>
            <div
              className="flex-shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              style={{ color: "var(--gold)", marginLeft: "1rem" }}
            >
              <ArrowUpRight size={20} weight="regular" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
