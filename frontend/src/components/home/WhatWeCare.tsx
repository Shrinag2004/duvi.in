"use client";

import { motion } from "framer-motion";
import { Gem, ShieldCheck, Leaf } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { pillars } from "@/data/values";
import { SectionHeader } from "@/components/shared/SectionHeader";

const iconMap: Record<string, LucideIcon> = {
  Gem,
  ShieldCheck,
  Leaf,
};

export function WhatWeCare() {
  return (
    <section id="what-we-care" className="py-16 md:py-24 bg-background" aria-label="Our values">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Our Values"
          title="What We Stand For"
          subtitle="Three principles guide every gift we curate, every kit we assemble, and every relationship we build."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar, i) => {
            const Icon = iconMap[pillar.iconName];
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="flex flex-col items-center text-center p-8 rounded-2xl border border-border bg-background shadow-md hover:shadow-xl transition-shadow"
              >
                <span className={`p-4 rounded-2xl ${pillar.accentClass} mb-5`}>
                  <Icon size={28} aria-hidden="true" />
                </span>
                <h3 className="font-heading font-bold text-text-primary text-xl mb-4">
                  {pillar.title}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
