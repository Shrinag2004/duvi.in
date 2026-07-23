import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { CategoryTile } from "@/components/shared/CategoryTile";
import { CTASection } from "@/components/home/CTASection";
import { BrandsSection } from "@/components/brands/BrandsSection";

export const metadata: Metadata = {
  title: "Uniforms & Custom Apparel — SDV Ventures",
  description:
    "Premium corporate uniforms, medical wear, hospitality uniforms, sublimation printing & custom apparel solutions by SDV Ventures. Bulk orders welcome.",
  openGraph: {
    title: "Uniforms & Custom Apparel — SDV Ventures",
    description:
      "Corporate, medical, school, hospitality & industrial uniforms. Varsity jackets, promotional tees, sublimation printing & more.",
    type: "website",
  },
  alternates: {
    canonical: "/uniforms",
  },
};

const CATEGORIES = [
  { title: "Corporate Uniforms",              imageUrl: null },
  { title: "Medical & Healthcare Wear",       imageUrl: null },
  { title: "School & College Uniforms",       imageUrl: null },
  { title: "Hotel & Hospitality Uniforms",    imageUrl: null },
  { title: "Industrial & Work Wear",          imageUrl: null },
  { title: "Corporate Sarees",               imageUrl: null },
  { title: "Varsity Jackets & Hoodies",       imageUrl: null },
  { title: "Promotional Event T-Shirts",      imageUrl: null },
  { title: "Sublimation & Printed Apparel",   imageUrl: null },
] as const;

export default function UniformsPage() {
  return (
    <>
      <PageHero
        title="Uniforms & Custom Apparel"
        subtitle="Industry-grade uniforms and fully customised apparel crafted for your brand identity and team comfort."
        breadcrumb={[{ label: "Uniforms & Custom Apparel", href: "/uniforms" }]}
      />

      <section
        id="uniforms-categories"
        aria-label="Uniform and apparel categories"
        className="py-16 md:py-24 bg-background"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">
              Our Range
            </p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-text-primary mb-4">
              Apparel for Every Industry
            </h2>
            <p className="text-text-muted text-lg max-w-2xl mx-auto leading-relaxed">
              From boardroom formals to medical scrubs — high-quality, branded apparel delivered
              on time, every time.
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

      <BrandsSection section="uniforms" />

      <CTASection />
    </>
  );
}
