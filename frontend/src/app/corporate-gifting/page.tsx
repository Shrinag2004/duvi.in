import type { Metadata } from "next";
import { OG_DEFAULTS } from "@/lib/utils";
import { PageHero } from "@/components/shared/PageHero";
import { CategoryTile } from "@/components/shared/CategoryTile";
import { CTASection } from "@/components/home/CTASection";
import { solutions } from "@/data/solutions";
// import { BrandsSection } from "@/components/brands/BrandsSection";

export const metadata: Metadata = {
  title: "Corporate Gifting Solutions — SDV Ventures",
  description:
    "Explore SDV Ventures' full range of corporate gifting solutions — new joiner kits, luxury CXO gifts, swag packs, eco-friendly gifts & more for India's leading brands.",
  openGraph: {
    title: "Corporate Gifting Solutions — SDV Ventures",
    description:
      "New joiner kits, curated gift boxes, luxury gifting, sustainable gifts & custom projects. Trusted by 100+ brands.",
    ...OG_DEFAULTS,
    url: "/corporate-gifting",
  },
  alternates: {
    canonical: "/corporate-gifting",
  },
};

/* Categories mirror the nine solutions 1:1 — reuse their imagery rather than
   maintaining a second list of paths. */
const CATEGORIES = solutions.map((s) => ({
  title: s.title,
  imageUrl: s.imagePath,
}));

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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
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

      {/* Temporarily hidden — restore when brand logo assets are ready.
          <BrandsSection section="corporate-gifting" /> */}

      <CTASection />
    </>
  );
}
