import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { WhatWeCare } from "@/components/home/WhatWeCare";
import { CTASection } from "@/components/home/CTASection";
import { reasons } from "@/data/whyUs";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about SDV Ventures — India's trusted corporate gifting partner. 8+ years of excellence, 200+ brands served, and 500K+ gifts delivered with care.",
  openGraph: {
    title: "About Us | SDV Ventures",
    description:
      "India's trusted corporate gifting partner. 8+ years, 200+ brands, 500K+ gifts delivered.",
    type: "website",
  },
  alternates: { canonical: "https://sdvventures.com/about-us" },
};

const stats = [
  { value: "200+", label: "Brands Served" },
  { value: "500K+", label: "Gifts Delivered" },
  { value: "8+", label: "Years of Excellence" },
  { value: "20+", label: "Cities Covered" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About SDV Ventures"
        subtitle="India's trusted partner for premium corporate gifting since 2016."
        breadcrumb={[{ label: "About Us", href: "/about-us" }]}
      />

      {/* Story */}
      <section id="story" className="py-16 md:py-24 bg-background" aria-label="Our story">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative h-[480px] rounded-2xl overflow-hidden shadow-xl bg-surface">
              <Image
                src="/images/hero/about.jpg"
                alt="SDV Ventures team curating corporate gifts"
                fill
                className="object-cover"
              />
              <div className="absolute top-6 left-6 bg-accent text-white text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full">
                Since 2016
              </div>
            </div>

            {/* Content */}
            <div>
              <SectionHeader
                label="Our Story"
                title="Gifting Excellence, Built Over 8+ Years"
                centered={false}
              />
              <div className="mt-6 space-y-4 text-text-muted text-base leading-relaxed">
                <p>
                  SDV Ventures was founded with one belief: that a well-chosen gift, delivered at the right moment, has the power to transform a professional relationship. What started as a boutique gifting consultancy has grown into one of India&apos;s most trusted corporate gifting partners.
                </p>
                <p>
                  Over 8 years, we have partnered with 200+ organisations — from fast-growing startups to Fortune 500 enterprises — to design and deliver gifting experiences that reflect brand values and make recipients feel genuinely valued.
                </p>
                <p>
                  Our team of gifting consultants, designers, and logistics specialists work together to ensure every order — whether it&apos;s 25 kits or 25,000 — meets the same standard of precision and care.
                </p>
              </div>

              {/* Stats */}
              <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center p-4 rounded-2xl border border-border bg-surface">
                    <p className="font-heading font-bold text-2xl text-primary">{stat.value}</p>
                    <p className="text-text-muted text-xs mt-1 leading-tight">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us checklist */}
      <section id="why-us" className="py-16 md:py-24 bg-surface" aria-label="Why choose SDV Ventures">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="The SDV Difference"
            title="Why 200+ Brands Choose Us"
            subtitle="From MOQ flexibility to white-glove delivery — here's what sets SDV Ventures apart."
          />
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {reasons.map((reason) => (
              <div key={reason} className="flex items-start gap-3 p-5 rounded-2xl border border-border bg-background shadow-sm">
                <CheckCircle2 size={18} className="text-accent mt-0.5 shrink-0" aria-hidden="true" />
                <span className="text-text-primary text-sm leading-relaxed">{reason}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <WhatWeCare />

      {/* CTA */}
      <CTASection />
    </>
  );
}
