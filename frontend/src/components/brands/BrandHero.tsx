"use client";

import Image from "next/image";
import Link from "next/link";
import { Download, CheckCircle, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { catalogueLinkProps } from "@/lib/utils";
import type { BrandDetail } from "@/types";

interface BrandHeroProps {
  brand: BrandDetail;
  /** Used to build the breadcrumb — "corporate-gifting" or "uniforms" */
  section: string;
  sectionLabel: string;
}

const STATS = [
  { value: "3", label: "Categories" },
  { value: "20+", label: "Product Types" },
  { value: "150+", label: "Variants" },
];

export function BrandHero({ brand, section, sectionLabel }: BrandHeroProps) {
  return (
    <section aria-label={`${brand.name} brand hero`} className="bg-primary text-white">
      {/* Breadcrumb */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-sm text-white/60">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <ChevronRight size={14} />
          <Link href={`/${section}`} className="hover:text-white transition-colors capitalize">
            {sectionLabel}
          </Link>
          <ChevronRight size={14} />
          <span className="text-white">{brand.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-10">

          {/* Logo — no white box, image renders directly */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="flex-shrink-0"
          >
            <Image
              src={brand.logoLightPath ?? brand.logoPath}
              alt={`${brand.name} logo`}
              width={220}
              height={110}
              className="object-contain w-52 h-24"
              priority
            />
          </motion.div>

          {/* Brand info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex-1 min-w-0"
          >
            <div className="inline-flex items-center gap-2 bg-accent/20 text-accent border border-accent/30 px-3 py-1 rounded-full text-xs font-semibold mb-4">
              <CheckCircle size={12} />
              Official Brand Partner
            </div>

            <h1 className="font-heading font-bold text-4xl md:text-5xl text-white mb-3 leading-tight">
              {brand.name}
            </h1>

            <p className="text-white/70 text-lg italic mb-4">&ldquo;{brand.tagline}&rdquo;</p>

            <p className="text-white/65 text-base leading-relaxed mb-8 max-w-xl">
              {brand.description}
            </p>

            <a
              {...catalogueLinkProps(brand.mainCataloguePdf, `${brand.name}-Master-Catalogue.pdf`)}
              className="inline-flex items-center gap-2.5 bg-accent text-accent-foreground px-7 py-3.5 rounded-xl font-semibold text-sm hover:bg-accent/90 active:scale-95 transition-all shadow-lg"
            >
              <Download size={16} />
              Download Master Catalogue
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex-shrink-0 grid grid-cols-3 md:grid-cols-1 gap-3 w-full md:w-auto"
          >
            {STATS.map((s) => (
              <div
                key={s.label}
                className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl px-6 py-5 text-center"
              >
                <div className="font-heading font-bold text-3xl text-accent">{s.value}</div>
                <div className="text-xs text-white/60 mt-1">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
