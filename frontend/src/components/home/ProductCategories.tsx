"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { products } from "@/data/products";
import { SectionHeader } from "@/components/shared/SectionHeader";

const bgColors = [
  "bg-primary/10", "bg-accent/10", "bg-primary/15", "bg-accent/15",
  "bg-primary/20", "bg-accent/20", "bg-primary/8",  "bg-accent/8",
  "bg-primary/12", "bg-accent/12", "bg-primary/18", "bg-accent/18",
  "bg-primary/22", "bg-accent/22", "bg-primary/6",  "bg-accent/6",
  "bg-primary/25",
];

export function ProductCategories() {
  return (
    <section id="product-categories" className="py-16 md:py-24 bg-background" aria-label="Product categories">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Product Range"
          title="17 Categories of Premium Gifting"
          subtitle="From tech accessories to luxury hampers — we cover every gifting occasion with curated, brandable products."
        />

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.04 }}
              className="group rounded-2xl overflow-hidden border border-border bg-background shadow-md hover:shadow-xl transition-shadow"
            >
              <div className={`relative h-40 ${bgColors[i % bgColors.length]} overflow-hidden`}>
                <Image
                  src={product.imagePath}
                  alt={product.title}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-3.5">
                <h3 className="font-heading font-semibold text-text-primary text-sm group-hover:text-primary transition-colors mb-2">
                  {product.title}
                </h3>
                <Link
                  href="/products"
                  aria-label={`View ${product.title}`}
                  className="inline-flex items-center gap-1 text-brand-from text-xs font-semibold group-hover:gap-1.5 transition-all"
                >
                  View More <ArrowRight size={12} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-colors text-sm"
            aria-label="View full catalogue"
          >
            View Full Catalogue <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
