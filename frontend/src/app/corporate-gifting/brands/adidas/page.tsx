import type { Metadata } from "next";
import { BrandPageContent } from "@/components/brands/BrandPageContent";
import { adidasData } from "@/data/adidasData";

export const metadata: Metadata = {
  title: "Adidas Corporate Collection — SDV Ventures",
  description:
    "Explore the official Adidas corporate catalogue — premium apparel, bags & accessories, and winterwear for branded gifting and team uniforms. Download catalogues.",
  openGraph: {
    title: "Adidas Corporate Collection — SDV Ventures",
    description:
      "Browse Adidas corporate-grade apparel, bags, accessories, and winterwear. Bulk orders with custom branding available.",
    type: "website",
  },
  alternates: { canonical: "/corporate-gifting/brands/adidas" },
};

export default function AdidasCorporateGiftingPage() {
  return (
    <BrandPageContent
      brand={adidasData}
      section="corporate-gifting"
      sectionLabel="Corporate Gifting"
    />
  );
}
