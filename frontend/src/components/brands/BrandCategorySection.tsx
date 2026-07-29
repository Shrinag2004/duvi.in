"use client";

import Image from "next/image";
import { Download } from "lucide-react";
import { motion } from "framer-motion";
import { catalogueLinkProps } from "@/lib/utils";
import type { BrandCategorySection as BrandCategorySectionType, BrandSubcategory } from "@/types";

// Tiny 1×1 placeholder shown while images load — prevents layout shift
const BLUR_PLACEHOLDER =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN8/5+hHgAHggJ/PchI6QAAAABJRU5ErkJggg==";

interface BrandCategorySectionProps {
  category: BrandCategorySectionType;
  onSelectSubcategory: (sub: BrandSubcategory) => void;
}

function SubcategoryCard({
  sub,
  onSelect,
  index,
}: {
  sub: BrandSubcategory;
  onSelect: () => void;
  index: number;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
      onClick={onSelect}
      aria-label={`View ${sub.name} — ${sub.images.length} products`}
      className="group relative rounded-2xl overflow-hidden w-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent shadow-sm hover:shadow-xl transition-shadow duration-300"
    >
      {/* Image fills the card completely — no empty space, white bg kept */}
      <div className="relative aspect-[7/5] w-full bg-white overflow-hidden">
        <Image
          src={sub.thumbnail}
          alt={sub.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          priority={index < 8}
          placeholder="blur"
          blurDataURL={BLUR_PLACEHOLDER}
        />

        {/* Variant count badge — top-right */}
        <span className="absolute top-2 right-2 bg-black/55 backdrop-blur-sm text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
          {sub.images.length} variants
        </span>

        {/* Hover overlay — slides up from bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
          <p className="text-white font-semibold text-sm text-left leading-snug">
            {sub.name}
          </p>
          <p className="text-white/70 text-xs mt-0.5">Click to browse</p>
        </div>
      </div>

      {/* Name label below image */}
      <div className="bg-background px-3 py-2.5 flex items-center justify-between gap-2 border-t border-border/50">
        <span className="font-medium text-sm text-text-primary truncate group-hover:text-primary transition-colors">
          {sub.name}
        </span>
        <span className="text-xs text-text-muted flex-shrink-0">
          {sub.images.length}
        </span>
      </div>
    </motion.button>
  );
}

export function BrandCategorySection({
  category,
  onSelectSubcategory,
}: BrandCategorySectionProps) {
  return (
    <section
      id={`section-${category.slug}`}
      aria-label={category.name}
      className="scroll-mt-20"
    >
      {/* Section header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          {/* Category icon — image only, no box */}
          <div className="flex-shrink-0 w-12 h-12 rounded-xl overflow-hidden bg-white shadow-sm">
            <Image
              src={category.thumbnail}
              alt={category.name}
              width={48}
              height={48}
              className="object-contain w-full h-full"
              priority
            />
          </div>
          <div>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-text-primary">
              {category.name}
            </h2>
            <p className="text-sm text-text-muted mt-0.5">
              {category.subcategories.length} product{category.subcategories.length !== 1 ? " types" : " type"}
            </p>
          </div>
        </div>

        {category.cataloguePdf && (
          <a
            {...catalogueLinkProps(category.cataloguePdf, `Adidas-${category.name}-Catalogue.pdf`)}
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-accent text-accent font-semibold text-sm rounded-xl hover:bg-accent hover:text-accent-foreground transition-all flex-shrink-0"
          >
            <Download size={14} />
            Download {category.name} Catalogue
          </a>
        )}
      </div>

      {/* Subcategory grid — image buttons, no outline boxes */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {category.subcategories.map((sub, i) => (
          <SubcategoryCard
            key={sub.id}
            sub={sub}
            onSelect={() => onSelectSubcategory(sub)}
            index={i}
          />
        ))}
      </div>
    </section>
  );
}
