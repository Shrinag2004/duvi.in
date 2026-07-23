import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { CategoryTile } from "@/components/shared/CategoryTile";
import { CTASection } from "@/components/home/CTASection";
import { BrandsSection } from "@/components/brands/BrandsSection";

export const metadata: Metadata = {
  title: "Corporate Gifting Solutions — SDV Ventures",
  description:
    "Explore SDV Ventures' full range of corporate gifting solutions — new joiner kits, luxury CXO gifts, swag packs, eco-friendly gifts & more for India's leading brands.",
  openGraph: {
    title: "Corporate Gifting Solutions — SDV Ventures",
    description:
      "New joiner kits, curated gift boxes, luxury gifting, sustainable gifts & custom projects. Trusted by 200+ brands.",
    type: "website",
  },
  alternates: {
    canonical: "/corporate-gifting",
  },
};

const CATEGORIES = [
  { title: "New Joiner Kit",              imageUrl: null },
  { title: "Curated Gift Box",            imageUrl: null },
  { title: "The Unified Pack",            imageUrl: null },
  { title: "Customized Apparel",          imageUrl: null },
  { title: "Sustainable & Eco Friendly",  imageUrl: null },
  { title: "Events & Conference Gifts",   imageUrl: null },
  { title: "Travel Gear",                 imageUrl: null },
  { title: "Luxury Gifting",             imageUrl: null },
  { title: "Special Custom Projects",     imageUrl: null },
] as const;

export default function CorporateGiftingPage() {
  return (
    <>
      <PageHero
        title="Corporate Gifting Solutions"
        subtitle="Thoughtfully curated gifting experiences for every milestone, occasion, and brand moment."
        breadcrumb={[{ label: "Corporate Gifting", href: "/corporate-gifting" }]}
      />

      <section
        id="corporate-gifting-categories"
        aria-label="Corporate gifting categories"
        className="py-16 md:py-24 bg-background"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">
              Our Offerings
            </p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-text-primary mb-4">
              Explore Every Gifting Category
            </h2>
            <p className="text-text-muted text-lg max-w-2xl mx-auto leading-relaxed">
              From first-day welcome kits to CXO luxury hampers — every category is designed to
              reinforce your brand and delight your people.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
            {CATEGORIES.map((cat, i) => (
              <CategoryTile
                key={cat.title}
                title={cat.title}
                imageUrl={cat.imageUrl}
                index={i}
                catalogueHref="/contact-us"
              />
            ))}
          </div>
        </div>
      </section>

      <BrandsSection section="corporate-gifting" />

      <CTASection />
    </>
  );
}
