import { brands } from "@/data/brands";
import { SectionHeader } from "@/components/shared/SectionHeader";

// Duplicate for seamless infinite scroll
const doubled = [...brands, ...brands];

export function BrandsMarquee() {
  return (
    <section id="brands" className="py-12 bg-surface border-t border-border" aria-label="Brands we work with">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <SectionHeader
          label="Brand Partners"
          title="Brands We Source From"
          subtitle="We partner with the world's most respected brands to deliver gifting experiences that reflect your standards."
        />
      </div>

      {/* Row 1 — left */}
      <div className="overflow-hidden relative mb-4">
        <div className="absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r from-surface to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l from-surface to-transparent pointer-events-none" />
        <div
          className="flex w-max gap-6 animate-marquee-left hover:[animation-play-state:paused]"
          aria-hidden="true"
        >
          {doubled.slice(0, 20).map((brand, i) => (
            <div
              key={`${brand.id}-a-${i}`}
              className="flex items-center justify-center px-6 py-3 bg-background rounded-xl border border-border min-w-[140px] h-14 shadow-sm"
            >
              <span className="font-sans font-semibold text-text-muted text-sm text-center">
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 — right */}
      <div className="overflow-hidden relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r from-surface to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l from-surface to-transparent pointer-events-none" />
        <div
          className="flex w-max gap-6 animate-marquee-right hover:[animation-play-state:paused]"
          aria-hidden="true"
        >
          {doubled.slice(0, 20).map((brand, i) => (
            <div
              key={`${brand.id}-b-${i}`}
              className="flex items-center justify-center px-6 py-3 bg-background rounded-xl border border-border min-w-[140px] h-14 shadow-sm"
            >
              <span className="font-sans font-semibold text-text-muted text-sm text-center">
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
