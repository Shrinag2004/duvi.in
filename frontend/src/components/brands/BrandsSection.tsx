"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { catalogueBrands } from "@/data/catalogueBrands";
import type { CatalogueBrand } from "@/types";

interface BrandsSectionProps {
  /** Determines link prefix: /corporate-gifting/brands or /uniforms/brands */
  section: "corporate-gifting" | "uniforms";
}

function BrandCard({
  brand,
  section,
  index,
}: {
  brand: CatalogueBrand;
  section: string;
  index: number;
}) {
  const href = `/${section}/brands/${brand.slug}`;

  // Brands with a logo image: bare logo IS the button — no box, no bg, no shadow
  if (brand.logoPath) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: index * 0.04 }}
      >
        <Link href={href} aria-label={`View ${brand.name} collection`} className="group block">
          <div className="relative h-40">
            <Image
              src={brand.logoPath}
              alt={`${brand.name} logo`}
              fill
              sizes="(max-width: 640px) 50vw, 20vw"
              className="object-contain p-6 transition-transform duration-500 group-hover:scale-110"
              priority={index < 5}
            />
          </div>
          <span className="flex items-center justify-center gap-1 text-xs font-semibold text-accent opacity-0 group-hover:opacity-100 transition-opacity">
            View Collection <ArrowRight size={11} />
          </span>
        </Link>
      </motion.div>
    );
  }

  // Text-only brands: bare floating text, no box
  const inner = (
    <div
      className={cn(
        "group flex flex-col items-center justify-center gap-2 h-40 text-center transition-transform duration-300",
        brand.hasPage ? "cursor-pointer group-hover:scale-105" : "opacity-50 cursor-default"
      )}
    >
      <span className="font-heading font-bold text-lg text-text-primary leading-tight group-hover:text-primary transition-colors">
        {brand.name}
      </span>
      {brand.tagline && (
        <p className="text-xs text-text-muted leading-snug line-clamp-2">{brand.tagline}</p>
      )}
      {brand.hasPage ? (
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent opacity-0 group-hover:opacity-100 transition-opacity mt-1">
          View Collection <ArrowRight size={12} />
        </span>
      ) : (
        <span className="inline-flex items-center gap-1 text-xs text-text-muted opacity-0 group-hover:opacity-100 transition-opacity mt-1">
          <Clock size={11} /> Coming Soon
        </span>
      )}
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
    >
      {brand.hasPage ? (
        <Link href={href} aria-label={`View ${brand.name} collection`}>{inner}</Link>
      ) : (
        inner
      )}
    </motion.div>
  );
}

export function BrandsSection({ section }: BrandsSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      id="brands-catalogue"
      aria-label="Shop by brand"
      className="py-16 md:py-24 bg-surface"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">
            Premium Brands
          </p>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-text-primary mb-4">
            Shop by Brand
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto leading-relaxed">
            We partner with 20+ globally recognised brands to bring you authentic, premium
            products for every corporate need.
          </p>
        </motion.div>

        {/* Brand grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {catalogueBrands.map((brand, i) => (
            <BrandCard key={brand.id} brand={brand} section={section} index={i} />
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center text-text-muted text-sm mt-10"
        >
          More brands being added regularly.{" "}
          <Link href="/contact-us" className="text-accent font-medium hover:underline">
            Contact us
          </Link>{" "}
          if you&apos;re looking for a specific brand.
        </motion.p>
      </div>
    </section>
  );
}
