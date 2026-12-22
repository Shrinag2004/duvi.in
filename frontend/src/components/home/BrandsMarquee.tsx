import Image from "next/image";
import { brands } from "@/data/brands";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { hasPublicAsset } from "@/lib/assets";
import type { Brand } from "@/types";

/**
 * One marquee tile. Shows the brand's logo once its file is present under
 * public/images/brands, and the brand name as styled text until then, so
 * the row stays complete while artwork is still being collected.
 */
function BrandTile({ brand }: { brand: Brand }) {
  return (
    <div className="flex items-center justify-center px-6 py-3 bg-background rounded-xl border border-border min-w-[160px] h-16 shadow-sm">
      {hasPublicAsset(brand.logoPath) ? (
        <Image
          src={brand.logoPath}
          alt={`${brand.name} logo`}
          width={120}
          height={40}
          className="max-h-10 w-auto object-contain"
        />
      ) : (
        <span className="font-sans font-semibold text-text-muted text-sm text-center">
          {brand.name}
        </span>
      )}
    </div>
  );
}

// Split across the two rows so each shows a different set of brands,
// then duplicate each half — the -50% keyframe needs exactly two copies to loop seamlessly.
const midpoint = Math.ceil(brands.length / 2);
const rowOne = [...brands.slice(0, midpoint), ...brands.slice(0, midpoint)];
const rowTwo = [...brands.slice(midpoint), ...brands.slice(midpoint)];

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
          className="flex w-max gap-6 animate-marquee-left [animation-duration:75s] hover:[animation-play-state:paused]"
          aria-hidden="true"
        >
          {rowOne.map((brand, i) => (
            <BrandTile key={`${brand.id}-a-${i}`} brand={brand} />
          ))}
        </div>
      </div>

      {/* Row 2 — right */}
      <div className="overflow-hidden relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r from-surface to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l from-surface to-transparent pointer-events-none" />
        <div
          className="flex w-max gap-6 animate-marquee-right [animation-duration:75s] hover:[animation-play-state:paused]"
          aria-hidden="true"
        >
          {rowTwo.map((brand, i) => (
            <BrandTile key={`${brand.id}-b-${i}`} brand={brand} />
          ))}
        </div>
      </div>
    </section>
  );
}
