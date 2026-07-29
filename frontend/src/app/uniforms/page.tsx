import type { Metadata } from "next";
import { OG_DEFAULTS } from "@/lib/utils";
import { PageHero } from "@/components/shared/PageHero";
import { CategoryTile } from "@/components/shared/CategoryTile";
import { CTASection } from "@/components/home/CTASection";
// import { BrandsSection } from "@/components/brands/BrandsSection";

export const metadata: Metadata = {
  title: "Uniforms & Custom Apparel — SDV Ventures",
  description:
    "Premium corporate uniforms, medical wear, hospitality uniforms, sublimation printing & custom apparel solutions by SDV Ventures. Bulk orders welcome.",
  openGraph: {
    title: "Uniforms & Custom Apparel — SDV Ventures",
    description:
      "Corporate, medical, school, hospitality & industrial uniforms. Varsity jackets, promotional tees, sublimation printing & more.",
    ...OG_DEFAULTS,
    url: "/uniforms",
  },
  alternates: {
    canonical: "/uniforms",
  },
};

/* Titles mirror the text baked into each artwork so the accessible name
   matches what is actually rendered. `href` defaults to the quote form; the
   Corporate Gifts tile instead cross-links to the gifting solutions page. */
interface UniformCategory {
  title: string;
  imageUrl: string;
  href: string;
  ariaLabel?: string;
}

const CATEGORIES: UniformCategory[] = [
  { title: "Corporate Uniforms",     imageUrl: "/images/uniforms/uniform-corporate-uniforms.jpeg",       href: "/contact-us" },
  { title: "Branded Apparels",         imageUrl: "/images/uniforms/uniform-branded-apparels.jpeg",         href: "/contact-us" },
  { title: "Custom Branded Apparels",  imageUrl: "/images/uniforms/uniform-custom-branded-apparels.jpeg",  href: "/contact-us" },
  { title: "Men’s T-Shirts",           imageUrl: "/images/uniforms/uniform-mens-t-shirts.jpeg",            href: "/contact-us" },
  { title: "Women’s T-Shirts",         imageUrl: "/images/uniforms/uniform-womens-t-shirts.jpeg",          href: "/contact-us" },
  { title: "Custom Team Jersey",       imageUrl: "/images/uniforms/uniform-custom-team-jersey.jpeg",       href: "/contact-us" },
  { title: "Winter Wear",              imageUrl: "/images/uniforms/uniform-winter-wear.jpeg",              href: "/contact-us" },
  { title: "Accessories",              imageUrl: "/images/uniforms/uniform-accessories.jpeg",              href: "/contact-us" },
  {
    title: "Corporate Gifts",
    imageUrl: "/images/uniforms/uniform-corporate-gifts.jpeg",
    href: "/corporate-gifting",
    ariaLabel: "Explore corporate gifting solutions",
  },
];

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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CATEGORIES.map((cat, i) => (
              <CategoryTile
                key={cat.title}
                title={cat.title}
                imageUrl={cat.imageUrl}
                aspectClassName="aspect-[2555/1203]"
                index={i}
                catalogueHref={cat.href}
                ariaLabel={cat.ariaLabel}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Temporarily hidden — restore when brand logo assets are ready.
          <BrandsSection section="uniforms" /> */}

      <CTASection />
    </>
  );
}
