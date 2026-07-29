"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { reasons } from "@/data/whyUs";

export function WhyUs() {
  return (
    <section id="why-us" className="py-16 md:py-24 bg-surface" aria-label="Why choose SDV Ventures">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left — content */}
          <div>
            <SectionHeader
              label="Why SDV"
              title="The SDV Ventures Difference"
              centered={false}
            />
            <p className="mt-4 text-text-muted text-base leading-relaxed max-w-lg">
              We don&apos;t just ship gifts — we build gifting programs that deliver measurable impact for your brand and your people.
            </p>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {reasons.map((reason, i) => (
                <motion.div
                  key={reason}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.04 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 size={18} className="text-accent mt-0.5 shrink-0" />
                  <span className="text-text-primary text-sm leading-relaxed">{reason}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right — image */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative h-[480px] rounded-2xl overflow-hidden shadow-xl bg-primary/10"
          >
            <Image
              src="https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=900&q=80"
              alt="SDV Ventures team curating corporate gifts"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            {/* Floating stat card */}
            <div className="absolute bottom-6 left-6 bg-white rounded-2xl shadow-xl p-5">
              <p className="font-heading font-bold text-3xl text-primary">1M+</p>
              <p className="text-text-muted text-sm mt-0.5">Products delivered across India</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
