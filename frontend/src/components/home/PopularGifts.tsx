"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { products } from "@/data/products";
import { SectionHeader } from "@/components/shared/SectionHeader";

const categories = ["All", "Apparel", "Tech", "Drinkware", "Hampers", "Eco"];

const categoryMap: Record<string, string[]> = {
  Apparel: ["apparel", "bags"],
  Tech: ["tech"],
  Drinkware: ["drinkware"],
  Hampers: ["hampers"],
  Eco: ["eco"],
};

const bgColors = [
  "bg-primary/10", "bg-accent/10", "bg-primary/15", "bg-accent/15",
  "bg-primary/20", "bg-accent/20", "bg-primary/8", "bg-accent/8",
  "bg-primary/12", "bg-accent/12", "bg-primary/18", "bg-accent/18",
];

export function PopularGifts() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? products.slice(0, 8)
      : products.filter((p) => categoryMap[active]?.includes(p.category ?? "")).slice(0, 8);

  const displayed = filtered.length ? filtered : products.slice(0, 8);

  return (
    <section id="popular-gifts" className="py-16 md:py-24 bg-surface" aria-label="Popular gifts">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Top Picks"
          title="Popular Corporate Gifts"
          subtitle="Explore our most-loved product categories — handpicked by gifting experts, loved by recipients."
        />

        {/* Filter tabs */}
        <div className="mt-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Gift categories">
          {categories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={active === cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
                active === cat
                  ? "bg-primary text-white"
                  : "bg-background border border-border text-text-muted hover:border-primary hover:text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
          {displayed.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              className="group rounded-2xl overflow-hidden border border-border bg-background shadow-md hover:shadow-xl transition-shadow"
            >
              <div className={`relative h-44 ${bgColors[i % bgColors.length]} overflow-hidden`}>
                <Image
                  src={product.imagePath}
                  alt={product.title}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h3 className="font-heading font-semibold text-text-primary text-sm group-hover:text-primary transition-colors">
                  {product.title}
                </h3>
                <p className="text-text-muted text-xs mt-1 leading-relaxed line-clamp-2">
                  {product.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
