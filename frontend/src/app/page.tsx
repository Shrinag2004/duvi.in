import type { Metadata } from "next";
import { OG_DEFAULTS } from "@/lib/utils";
import { VerticalSplitHero } from "@/components/home/VerticalSplitHero";
import { ClientLogos } from "@/components/home/ClientLogos";
import { SolutionsGrid } from "@/components/home/SolutionsGrid";
import { RecentProjects } from "@/components/home/RecentProjects";
import { BenefitsGrid } from "@/components/home/BenefitsGrid";
import { PopularGifts } from "@/components/home/PopularGifts";
import { CTASection } from "@/components/home/CTASection";
import { ProductCategories } from "@/components/home/ProductCategories";
import { WhyUs } from "@/components/home/WhyUs";
import { AboutSection } from "@/components/home/AboutSection";
import { Testimonials } from "@/components/home/Testimonials";
import { WhatWeCare } from "@/components/home/WhatWeCare";
import { FAQSection } from "@/components/home/FAQSection";
import { BrandsMarquee } from "@/components/home/BrandsMarquee";

export const metadata: Metadata = {
  title: "SDV Ventures — Premium Corporate Gifting & Event Management",
  description:
    "SDV Ventures crafts memorable corporate gifting experiences — new joiner kits, luxury CXO gifts, swag packs, and event merchandise for India's leading brands.",
  openGraph: {
    title: "SDV Ventures — Premium Corporate Gifting & Event Management",
    description:
      "Trusted by 100+ brands. New joiner kits, luxury CXO gifts, swag packs, conference merchandise, and more.",
    ...OG_DEFAULTS,
    url: "/",
  },
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <VerticalSplitHero />
      <ClientLogos />
      <SolutionsGrid />
      <RecentProjects />
      <BenefitsGrid />
      <PopularGifts />
      <CTASection />
      <ProductCategories />
      <WhyUs />
      <AboutSection />
      <Testimonials />
      <WhatWeCare />
      <FAQSection />
      <BrandsMarquee />
    </>
  );
}
