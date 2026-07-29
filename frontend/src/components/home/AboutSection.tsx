"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";

export function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-background" aria-label="About SDV Ventures">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left — image */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative h-[460px] rounded-2xl overflow-hidden shadow-xl bg-primary/10 order-2 lg:order-1"
          >
            <Image
              src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80"
              alt="SDV Ventures — corporate gifting experts"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            {/* Accent tag */}
            <div className="absolute top-6 left-6 bg-accent text-accent-foreground text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full">
              Since 2009
            </div>
          </motion.div>

          {/* Right — content */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="order-1 lg:order-2"
          >
            <SectionHeader
              label="About Us"
              title="Gifting Excellence, Built Over 17+ Years"
              centered={false}
            />

            <div className="mt-6 space-y-4 text-text-muted text-base leading-relaxed">
              <p>
                SDV Ventures was founded with one belief: that a well-chosen gift, delivered at the right moment, has the power to transform a professional relationship.
              </p>
              <p>
                Over 17 years, we have partnered with 100+ organisations — from fast-growing startups to Fortune 500 enterprises — to design and deliver gifting experiences that reflect their brand values and make recipients feel genuinely valued.
              </p>
              <p>
                Our team of gifting consultants, designers, and logistics specialists work together to ensure every order — whether it&apos;s 25 kits or 25,000 — meets the same standard of precision and care.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-6">
              {[
                { value: "100+", label: "Brands Served" },
                { value: "17+", label: "Years Experience" },
                { value: "1M+", label: "Products Delivered" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-heading font-bold text-2xl text-primary">{stat.value}</p>
                  <p className="text-text-muted text-xs mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            <Link
              href="/about-us"
              className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-colors text-sm"
              aria-label="Learn more about SDV Ventures"
            >
              Learn More About Us <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
