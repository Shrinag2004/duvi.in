"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { solutions } from "@/data/solutions";
import { SectionHeader } from "@/components/shared/SectionHeader";

/* Background colors sampled from each image — fills any gap seamlessly */
const CARD_BG: string[] = [
  "#4A5CE8", // New Joiner Kit — indigo-blue
  "#DF7B34", // Curated Gift Box — orange
  "#1D8A6C", // The Unified Pack — teal
  "#7740B8", // Customized Apparel — purple
  "#2A8E8E", // Sustainable & Eco Friendly — teal-cyan
  "#C83C3C", // Events & Conference Gifts — coral red
  "#3570A8", // Travel Gear — steel blue
  "#B68818", // Luxury Gifting — gold
  "#3C2E22", // Special Custom Projects — dark brown
];

export function SolutionsGrid() {
  return (
    <section id="solutions" className="py-16 md:py-24 bg-background" aria-label="Our solutions">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="What We Do"
          title="Solutions for Every Gifting Need"
          subtitle="From new joiner kits to luxury CXO gifts — we craft experiences that strengthen relationships and reflect your brand's values."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {solutions.map((solution, i) => (
            <motion.div
              key={solution.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
              style={{ backgroundColor: CARD_BG[i % CARD_BG.length] }}
            >
              <Link
                href={`/solutions/${solution.slug}`}
                aria-label={`Learn more about ${solution.title}`}
                className="relative block w-full overflow-hidden"
                style={{ aspectRatio: "2573 / 1160" }}
              >
                <Image
                  src={solution.imagePath}
                  alt={solution.title}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
