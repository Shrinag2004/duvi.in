"use client";

import { useState } from "react";
import Image from "next/image";
import { Download, FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn, catalogueLinkProps } from "@/lib/utils";
import { BrandHero } from "./BrandHero";
import { BrandCategorySection } from "./BrandCategorySection";
import { SubcategoryModal } from "./SubcategoryModal";
import type { BrandDetail, BrandSubcategory } from "@/types";

interface BrandPageContentProps {
  brand: BrandDetail;
  section: "corporate-gifting" | "uniforms";
  sectionLabel: string;
}

// ── Category nav tab types ────────────────────────────────────────────────────
type TabId = string | "download-all";

const CATALOGUE_CARDS = [
  {
    key: "master",
    title: "Master Catalogue",
    desc: "Complete Adidas product line — all categories in one PDF.",
    pdfKey: "mainCataloguePdf" as const,
    filename: "Adidas-Master-Catalogue.pdf",
  },
  {
    key: "apparel",
    title: "Apparel Catalogue",
    desc: "Full Adidas apparel range — tees, tracks, shorts & more.",
    catSlug: "apparel",
    filename: "Adidas-Apparel-Catalogue.pdf",
  },
  {
    key: "bags",
    title: "Bags & Accessories",
    desc: "Backpacks, caps, socks, shoes and all accessories.",
    catSlug: "bags-accessories",
    filename: "Adidas-Bags-Catalogue.pdf",
  },
  {
    key: "winterwear",
    title: "Winterwear Catalogue",
    desc: "Jackets and hoodies for the season.",
    catSlug: "winterwear",
    filename: "Adidas-Winterwear-Catalogue.pdf",
  },
];

export function BrandPageContent({
  brand,
  section,
  sectionLabel,
}: BrandPageContentProps) {
  const [activeTab, setActiveTab] = useState<TabId>(brand.categories[0].id);
  const [selectedSub, setSelectedSub] = useState<BrandSubcategory | null>(null);

  const activeCategory = brand.categories.find((c) => c.id === activeTab);

  // Build PDF path for a catalogue card
  function getPdf(card: (typeof CATALOGUE_CARDS)[number]): string {
    if (card.key === "master") return brand.mainCataloguePdf;
    const cat = brand.categories.find((c) => c.slug === card.catSlug);
    return cat?.cataloguePdf ?? "";
  }

  return (
    <>
      {/* ── Brand Hero ─────────────────────────────────────────────────── */}
      <BrandHero brand={brand} section={section} sectionLabel={sectionLabel} />

      {/* ── Category overview cards (2×2 + download) ───────────────────── */}
      <section className="bg-surface py-14 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-2">
              Browse Collection
            </p>
            <h2 className="font-heading font-bold text-3xl text-text-primary">
              Choose a Category
            </h2>
          </div>

          {/* 3 category image buttons + 1 download button — pure image buttons, no card boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {brand.categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                aria-pressed={activeTab === cat.id}
                className="group cursor-pointer focus:outline-none text-left"
              >
                {/* Bare image — no bg, no box, no shadow. Letterbox is transparent. */}
                <div className="relative aspect-video">
                  <Image
                    src={cat.thumbnail}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-contain transition-transform duration-500 group-hover:scale-105"
                    priority
                  />
                </div>
                {/* Label floats below image — not in a card box */}
                <div className="pt-3 text-center">
                  <p className={cn(
                    "font-semibold transition-colors",
                    activeTab === cat.id ? "text-accent" : "text-text-primary group-hover:text-primary"
                  )}>
                    {cat.name}
                  </p>
                  <p className="text-xs text-text-muted mt-0.5">
                    {cat.subcategories.length} types
                  </p>
                </div>
              </button>
            ))}

            {/* Download All — bare icon button with floating label */}
            <button
              onClick={() => setActiveTab("download-all")}
              aria-pressed={activeTab === "download-all"}
              className="group cursor-pointer focus:outline-none text-left"
            >
              <div className="relative aspect-video flex items-center justify-center">
                <div className={cn(
                  "p-5 rounded-2xl transition-all duration-300 group-hover:scale-105",
                  activeTab === "download-all"
                    ? "bg-accent text-accent-foreground"
                    : "bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground"
                )}>
                  <Download size={30} />
                </div>
              </div>
              <div className="pt-3 text-center">
                <p className={cn(
                  "font-semibold transition-colors",
                  activeTab === "download-all" ? "text-accent" : "text-text-primary group-hover:text-primary"
                )}>
                  Download Catalogue
                </p>
                <p className="text-xs text-text-muted mt-0.5">All categories in PDF</p>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* ── Tab content ────────────────────────────────────────────────── */}
      <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {activeCategory && activeTab !== "download-all" ? (
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3 }}
              >
                <BrandCategorySection
                  category={activeCategory}
                  onSelectSubcategory={(sub) => setSelectedSub(sub)}
                />
              </motion.div>
            ) : (
              // Download All view
              <motion.div
                key="download-all"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-center mb-10">
                  <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-2">
                    Catalogues
                  </p>
                  <h2 className="font-heading font-bold text-3xl text-text-primary">
                    Download Adidas Catalogues
                  </h2>
                  <p className="text-text-muted mt-2 max-w-xl mx-auto">
                    Download individual category catalogues or the complete master catalogue.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
                  {CATALOGUE_CARDS.map((card) => {
                    const pdfPath = getPdf(card);
                    return (
                      <div
                        key={card.key}
                        className="flex items-start gap-4 p-6 bg-background border border-border rounded-2xl hover:border-accent hover:shadow-md transition-all"
                      >
                        <div className="flex-shrink-0 p-3 bg-accent/10 text-accent rounded-xl">
                          <FileText size={22} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-text-primary">{card.title}</p>
                          <p className="text-xs text-text-muted mt-1 leading-snug">{card.desc}</p>
                          {pdfPath ? (
                            <a
                              {...catalogueLinkProps(pdfPath, card.filename)}
                              className="inline-flex items-center gap-1.5 mt-3 text-sm font-semibold text-accent hover:underline"
                            >
                              <Download size={13} />
                              {/^https?:\/\//i.test(pdfPath) ? "View Catalogue" : "Download PDF"}
                            </a>
                          ) : (
                            <span className="inline-block mt-3 text-xs text-text-muted italic">
                              Not available
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ── Subcategory product modal ──────────────────────────────────── */}
      <AnimatePresence>
        {selectedSub && (
          <SubcategoryModal
            subcategory={selectedSub}
            categoryName={activeCategory?.name ?? ""}
            cataloguePdf={activeCategory?.cataloguePdf}
            onClose={() => setSelectedSub(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
