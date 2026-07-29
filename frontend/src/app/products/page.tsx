import type { Metadata } from "next";
import { OG_DEFAULTS } from "@/lib/utils";
import { PageHero } from "@/components/shared/PageHero";
import { ProductCategories } from "@/components/home/ProductCategories";
import { QuoteForm } from "@/components/shared/QuoteForm";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse 17 premium corporate gift categories — branded merchandise, luxury hampers, eco-friendly gifts, apparel, tech accessories, and more from SDV Ventures.",
  openGraph: {
    title: "Products | SDV Ventures",
    description:
      "17 categories of premium corporate gifts — browse our full range and request a custom quote.",
    ...OG_DEFAULTS,
    url: "/products",
  },
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        title="Our Product Range"
        subtitle="17 categories of premium, brandable corporate gifts for every occasion and budget."
        breadcrumb={[{ label: "Products", href: "/products" }]}
      />

      <ProductCategories />

      {/* Quote CTA */}
      <section id="quote" className="py-16 md:py-24 bg-primary" aria-label="Request a catalogue quote">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-4">
              Ready to Order?
            </p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mb-4">
              Get a Custom Quote
            </h2>
            <p className="text-white/70 text-lg leading-relaxed max-w-xl mx-auto">
              Tell us which categories interest you, your quantity, and timeline — we&apos;ll send a tailored proposal within 24 hours.
            </p>
          </div>
          <QuoteForm dark />
        </div>
      </section>
    </>
  );
}
