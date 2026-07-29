"use client";

import { motion } from "framer-motion";
import {
  Users,
  TrendingUp,
  Heart,
  Star,
  UserCheck,
  PartyPopper,
  Megaphone,
  Award,
  Leaf,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { benefits } from "@/data/benefits";
import { SectionHeader } from "@/components/shared/SectionHeader";

const iconMap: Record<string, LucideIcon> = {
  Users,
  TrendingUp,
  Heart,
  Star,
  UserCheck,
  PartyPopper,
  Megaphone,
  Award,
  Leaf,
};

export function BenefitsGrid() {
  return (
    <section id="benefits" className="py-16 md:py-24 bg-background" aria-label="Benefits of corporate gifting">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Why Gift?"
          title="The Power of Corporate Gifting"
          subtitle="Strategic gifting isn't an expense — it's an investment in relationships that drive real business outcomes."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, i) => {
            const Icon = iconMap[benefit.iconName];
            return (
              <motion.div
                key={benefit.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="flex items-start gap-4 p-6 rounded-2xl border border-border bg-background shadow-md hover:shadow-xl transition-shadow group"
              >
                <span className="mt-0.5 p-3 rounded-xl bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors shrink-0">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading font-semibold text-text-primary text-base mb-1.5">
                    {benefit.title}
                  </h3>
                  <p className="text-text-muted text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
