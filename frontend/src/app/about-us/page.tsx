import type { Metadata } from "next";
import { OG_DEFAULTS } from "@/lib/utils";
import Image from "next/image";
import { CheckCircle2, ShieldCheck, Users, Sparkles } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { WhatWeCare } from "@/components/home/WhatWeCare";
import { CTASection } from "@/components/home/CTASection";
import {
  aboutParagraphs,
  teamParagraphs,
  qualityParagraph,
  whyUsParagraph,
  strengths,
  divisions,
  uniformSegments,
  partnerBrands,
} from "@/data/about";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "SDV Group — customised apparels, uniforms and corporate gifts from Bangalore. Associated with the garment industry since 2009, serving a pan-India client base.",
  openGraph: {
    title: "About Us | SDV Ventures",
    description:
      "Custom apparels, uniforms and gifting solutions. In the garment industry since 2009, with a pan-India customer base.",
    ...OG_DEFAULTS,
    url: "/about-us",
  },
  alternates: { canonical: "/about-us" },
};

const stats = [
  { value: "2009", label: "In the Industry Since" },
  { value: "100+", label: "Brands Served" },
  { value: "1M+", label: "Products Delivered" },
  { value: "Pan-India", label: "Customer Base" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About SDV Group"
        subtitle="Custom apparels, uniforms and gifting solutions — centrally located in Bangalore."
        breadcrumb={[{ label: "About Us", href: "/about-us" }]}
      />

      {/* Story */}
      <section id="story" className="py-16 md:py-24 bg-background" aria-label="Our story">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-xl bg-surface">
              <Image
                src="https://images.unsplash.com/photo-1577894947058-cfdae4276bef?auto=format&fit=crop&w=900&q=80"
                alt="SDV Group garment production floor"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute top-6 left-6 bg-accent text-accent-foreground text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full">
                Since 2009
              </div>
            </div>

            <div>
              <SectionHeader
                label="About Us"
                title="Quality, Sustainability, Service &amp; Credibility"
                centered={false}
              />
              <div className="mt-6 space-y-4 text-text-muted text-base leading-relaxed">
                {aboutParagraphs.map((para) => (
                  <p key={para.slice(0, 40)}>{para}</p>
                ))}
              </div>

              <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="text-center p-4 rounded-2xl border border-border bg-surface"
                  >
                    <p className="font-heading font-bold text-xl text-primary">{stat.value}</p>
                    <p className="text-text-muted text-xs mt-1 leading-tight">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Strength */}
      <section id="strength" className="py-16 md:py-24 bg-surface" aria-label="Our strength">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="Our Strength"
            title="What We Bring to Every Order"
            subtitle="From in-house production to ethical practice — the capabilities behind our work."
          />
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {strengths.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 p-5 rounded-2xl border border-border bg-background shadow-sm"
              >
                <CheckCircle2 size={18} className="text-accent mt-0.5 shrink-0" aria-hidden="true" />
                <span className="text-text-primary text-sm leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Do — divisions */}
      <section id="divisions" className="py-16 md:py-24 bg-background" aria-label="What we do">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="What We Do"
            title="Four Divisions, One Standard"
            subtitle="Apparel, work wear, gifting and printing — delivered end to end under one roof."
          />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {divisions.map((division) => (
              <div
                key={division.title}
                className="p-7 rounded-2xl border border-border bg-surface shadow-md hover:shadow-xl transition-shadow"
              >
                <h3 className="font-heading font-bold text-text-primary text-xl mb-3">
                  {division.title}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed">{division.description}</p>
                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                  {division.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-text-muted text-sm leading-relaxed">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Uniform segments */}
      <section id="segments" className="py-16 md:py-24 bg-surface" aria-label="Sectors we serve">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="Sectors We Serve"
            title="Industrial, Institutional &amp; Work Wear"
            subtitle="Purpose-built uniforms for the environments they are worn in."
          />
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {uniformSegments.map((seg) => (
              <div
                key={seg.name}
                className="p-6 rounded-2xl border border-border bg-background shadow-sm"
              >
                <h3 className="font-heading font-semibold text-primary text-base mb-2">
                  {seg.name}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed">{seg.description}</p>
              </div>
            ))}
          </div>

          {/* Partner brands */}
          <div className="mt-10 p-6 rounded-2xl border border-border bg-background">
            <p className="text-text-primary text-sm font-semibold mb-3">
              Corporate partners for uniform &amp; apparel supply
            </p>
            <div className="flex flex-wrap gap-2">
              {partnerBrands.map((brand) => (
                <span
                  key={brand}
                  className="px-3 py-1.5 rounded-lg bg-surface border border-border text-text-muted text-xs font-medium"
                >
                  {brand}
                </span>
              ))}
              <span className="px-3 py-1.5 text-text-muted text-xs font-medium">
                and many more, as per client requirement
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Team / Quality / Why Us */}
      <section id="team" className="py-16 md:py-24 bg-background" aria-label="Our team and quality">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeader label="Our Team" title="The People Behind the Work" centered={false} />
              <div className="mt-6 space-y-4 text-text-muted text-base leading-relaxed">
                {teamParagraphs.map((para) => (
                  <p key={para.slice(0, 40)}>{para}</p>
                ))}
              </div>
            </div>

            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-xl bg-surface">
              <Image
                src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80"
                alt="SDV Group team reviewing a client brief"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Quality + Why Us cards */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-7 rounded-2xl border border-border bg-surface">
              <span className="inline-flex p-3 rounded-xl bg-accent/10 text-accent mb-4">
                <ShieldCheck size={20} aria-hidden="true" />
              </span>
              <h3 className="font-heading font-bold text-text-primary text-xl mb-3">Our Quality</h3>
              <p className="text-text-muted text-sm leading-relaxed">{qualityParagraph}</p>
            </div>

            <div className="p-7 rounded-2xl border border-border bg-surface">
              <span className="inline-flex p-3 rounded-xl bg-accent/10 text-accent mb-4">
                <Sparkles size={20} aria-hidden="true" />
              </span>
              <h3 className="font-heading font-bold text-text-primary text-xl mb-3">Why Us?</h3>
              <p className="text-text-muted text-sm leading-relaxed">{whyUsParagraph}</p>
            </div>
          </div>

          {/* Outsourcing / auditors note */}
          <div className="mt-6 p-7 rounded-2xl border border-border bg-surface">
            <span className="inline-flex p-3 rounded-xl bg-accent/10 text-accent mb-4">
              <Users size={20} aria-hidden="true" />
            </span>
            <h3 className="font-heading font-bold text-text-primary text-xl mb-3">
              How We Maintain Standards
            </h3>
            <p className="text-text-muted text-sm leading-relaxed">
              We outsource select processes to specialists to maintain the quality of production,
              and our quality auditors have enabled us to gain the utmost trust of our clients. With
              their support we have been able to achieve and acquire a strong market share in India.
            </p>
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
