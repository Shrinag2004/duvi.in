import type { Metadata } from "next";
import { OG_DEFAULTS } from "@/lib/utils";
import { BrandPageContent } from "@/components/brands/BrandPageContent";
import { adidas2Data } from "@/data/adidas2Data";

export const metadata: Metadata = {
  title: "Adidas Uniform Collection — SDV Ventures",
  description:
    "Official Adidas uniform-grade apparel and accessories for corporate teams — track suits, t-shirts, winterwear and more. View the full flipbook catalogue.",
  openGraph: {
    title: "Adidas Uniform Collection — SDV Ventures",
    description:
      "Corporate-grade Adidas track suits, t-shirts, jackets, and accessories. Minimum quantities, custom branding, fast turnaround.",
    ...OG_DEFAULTS,
    url: "/uniforms/brands/adidas-2",
  },
  alternates: { canonical: "/uniforms/brands/adidas-2" },
};

export default function Adidas2UniformsPage() {
  return (
    <BrandPageContent
      brand={adidas2Data}
      section="uniforms"
      sectionLabel="Uniforms & Custom Apparel"
    />
  );
}
