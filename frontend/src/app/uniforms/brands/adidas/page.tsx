import type { Metadata } from "next";
import { OG_DEFAULTS } from "@/lib/utils";
import { BrandPageContent } from "@/components/brands/BrandPageContent";
import { adidasData } from "@/data/adidasData";

export const metadata: Metadata = {
  title: "Adidas Uniform Collection — SDV Ventures",
  description:
    "Official Adidas uniform-grade apparel and accessories for corporate teams — track suits, t-shirts, winterwear and more. Bulk custom branding by SDV Ventures.",
  openGraph: {
    title: "Adidas Uniform Collection — SDV Ventures",
    description:
      "Corporate-grade Adidas track suits, t-shirts, jackets, and accessories. Minimum quantities, custom branding, fast turnaround.",
    ...OG_DEFAULTS,
    url: "/uniforms/brands/adidas",
  },
  alternates: { canonical: "/uniforms/brands/adidas" },
};

export default function AdidasUniformsPage() {
  return (
    <BrandPageContent
      brand={adidasData}
      section="uniforms"
      sectionLabel="Uniforms & Custom Apparel"
    />
  );
}
