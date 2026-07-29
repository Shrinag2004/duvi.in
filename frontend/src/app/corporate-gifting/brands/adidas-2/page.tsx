import type { Metadata } from "next";
import { OG_DEFAULTS } from "@/lib/utils";
import { BrandPageContent } from "@/components/brands/BrandPageContent";
import { adidas2Data } from "@/data/adidas2Data";

export const metadata: Metadata = {
  title: "Adidas Corporate Collection — SDV Ventures",
  description:
    "Explore the official Adidas corporate catalogue — premium apparel, bags & accessories, and winterwear for branded gifting and team uniforms. View the full flipbook catalogue.",
  openGraph: {
    title: "Adidas Corporate Collection — SDV Ventures",
    description:
      "Browse Adidas corporate-grade apparel, bags, accessories, and winterwear. Bulk orders with custom branding available.",
    ...OG_DEFAULTS,
    url: "/corporate-gifting/brands/adidas-2",
  },
  alternates: { canonical: "/corporate-gifting/brands/adidas-2" },
};

export default function Adidas2CorporateGiftingPage() {
  return (
    <BrandPageContent
      brand={adidas2Data}
      section="corporate-gifting"
      sectionLabel="Corporate Gifting"
    />
  );
}
