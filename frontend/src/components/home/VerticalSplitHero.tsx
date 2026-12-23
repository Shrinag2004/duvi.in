"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Gift, Shirt, ArrowRight } from "lucide-react";
import { StatsCounter } from "./StatsCounter";

const TILES = [
  {
    id: "gifting",
    eyebrow: "SDV Corporate Gifting",
    title: "Corporate Gifting Solutions",
    subtitle:
      "New joiner kits, luxury CXO gifts, swag packs & conference merchandise for India's top brands.",
    href: "/corporate-gifting",
    Icon: Gift,
    gradientDir: "bg-gradient-to-br",
  },
  {
    id: "uniforms",
    eyebrow: "SDV Apparel",
    title: "Uniforms & Custom Apparel",
    subtitle:
      "Corporate wear, medical, hospitality & fully printed apparel for every industry.",
    href: "/uniforms",
    Icon: Shirt,
    gradientDir: "bg-gradient-to-bl",
  },
] as const;

export function VerticalSplitHero() {
  return (
    <>
      <section
        id="hero"
        aria-label="Choose your product category"
        className="grid grid-cols-1 md:grid-cols-2"
      >
        {TILES.map((tile, i) => {
          const { Icon } = tile;
          return (
            <Link
              key={tile.id}
              href={tile.href}
              aria-label={`Explore ${tile.title}`}
              className="group relative overflow-hidden bg-brand-to flex items-center justify-center min-h-[440px] md:min-h-[600px]"
            >
              {/* Dotted halftone overlay */}
              <div
                className="absolute inset-0 sdv-dot-overlay"
                aria-hidden="true"
              />

              {/* Directional gradient — subtle difference between tiles */}
              <div
                className={[
                  "absolute inset-0 transition-opacity duration-500",
                  "bg-gradient-to-b from-brand-to via-brand-to via-15% to-brand-from",
                ].join(" ")}
                aria-hidden="true"
              />

              {/* A mirrored diagonal so the two tiles are not identical. */}
              <div
                className={[
                  "absolute inset-0 opacity-45 transition-opacity duration-500",
                  tile.gradientDir,
                  "from-brand-to via-transparent to-transparent",
                ].join(" ")}
                aria-hidden="true"
              />

              {/* Accent bottom line */}
              <div
                className="absolute bottom-0 left-0 right-0 h-1 bg-white/50 group-hover:bg-white/80 transition-colors duration-300"
                aria-hidden="true"
              />

              {/* Desktop divider between tiles */}
              {i === 0 && (
                <div
                  className="hidden md:block absolute right-0 top-[8%] bottom-[8%] w-px bg-white/15"
                  aria-hidden="true"
                />
              )}

              {/* Main content */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.12, ease: "easeOut" }}
                className="relative z-10 flex flex-col items-center text-center px-8 py-16"
              >
                {/* Icon badge */}
                <div className="mb-6 p-4 rounded-2xl bg-white/10 border border-white/25 group-hover:bg-white/20 group-hover:border-white/45 transition-all duration-300">
                  <Icon
                    size={40}
                    className="text-white"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>

                <p className="inline-block bg-primary/85 px-3.5 py-1.5 rounded-full text-white text-xs font-semibold uppercase tracking-widest mb-4">
                  {tile.eyebrow}
                </p>

                <h2 className="font-heading font-bold text-3xl md:text-4xl xl:text-5xl text-white leading-tight mb-4 max-w-sm">
                  {tile.title}
                </h2>

                <p className="text-white text-base leading-relaxed max-w-sm mb-8 [text-shadow:0_1px_3px_rgba(34,18,6,0.55)]">
                  {tile.subtitle}
                </p>

                <span className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-primary-foreground font-semibold rounded-xl text-sm shadow-xl ring-1 ring-white/25 group-hover:bg-primary/90 group-hover:ring-white/40 group-hover:shadow-2xl transition-all duration-300">
                  Explore Range
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </motion.div>
            </Link>
          );
        })}
      </section>

      <StatsCounter />
    </>
  );
}
