import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Preset gradient variants — each index % 3 picks a subtly different shade
 * so adjacent tiles don't look identical.
 */
const GRADIENT_VARIANTS = [
  "from-primary/95 via-primary/80 to-primary/60",
  "from-primary via-primary/85 to-primary/65",
  "from-primary/90 via-primary/75 to-primary/55",
] as const;

/**
 * Native aspect ratio of the solution artwork (2573×1230). Matching the source
 * exactly means object-cover performs no crop, so the self-contained card
 * design — baked-in title, chevrons and product shot — renders whole. Artwork
 * sets with a different ratio pass their own via `aspectClassName`.
 */
const ARTWORK_ASPECT = "aspect-[2573/1230]";

interface CategoryTileProps {
  /** Category name displayed as the tile heading */
  title: string;
  /**
   * Optional artwork URL. The solution artwork is a self-contained card design
   * (title, chevrons and product shot are part of the image), so when provided
   * it renders full-bleed and untouched and the whole tile becomes one link.
   * Pass null/undefined for the gradient-only style used while artwork is
   * still outstanding.
   */
  imageUrl?: string | null;
  /** Link target for the tile / its button — defaults to /contact-us */
  catalogueHref?: string;
  /**
   * Overrides the default "Get catalogue for {title}" accessible name. Use for
   * tiles that navigate somewhere else instead of requesting a catalogue.
   */
  ariaLabel?: string;
  /**
   * Tailwind aspect-ratio class matching the artwork's native dimensions.
   * Defaults to the solution artwork ratio. Must be a literal class string so
   * Tailwind's JIT scanner picks it up.
   */
  aspectClassName?: string;
  /** Position in the grid (0-based); drives gradient variant selection */
  index?: number;
  className?: string;
}

export function CategoryTile({
  title,
  imageUrl = null,
  catalogueHref = "/contact-us",
  ariaLabel,
  index = 0,
  aspectClassName = ARTWORK_ASPECT,
  className,
}: CategoryTileProps) {
  const linkLabel = ariaLabel ?? `Get catalogue for ${title}`;
  /* ── Artwork mode ───────────────────────────────────────────────────
     The artwork already carries the title and call-to-action chevrons, so
     it renders whole with no overlay and no duplicated heading. The title
     is kept for screen readers via the link's aria-label.              */
  if (imageUrl) {
    return (
      <Link
        href={catalogueHref}
        aria-label={linkLabel}
        className={cn(
          "group relative block overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300",
          aspectClassName,
          className
        )}
      >
        <Image
          src={imageUrl}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover object-center"
        />
      </Link>
    );
  }

  /* ── Gradient fallback (used while artwork is outstanding) ───────── */
  const gradient = GRADIENT_VARIANTS[index % GRADIENT_VARIANTS.length];

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl bg-primary aspect-video shadow-md hover:shadow-xl transition-shadow duration-300",
        className
      )}
    >
      {/* ── Dot halftone overlay ─────────────────────────────────────── */}
      <div className="absolute inset-0 sdv-dot-overlay" aria-hidden="true" />

      {/* ── Gradient overlay ─────────────────────────────────────────── */}
      <div
        className={cn("absolute inset-0 bg-gradient-to-br", gradient)}
        aria-hidden="true"
      />

      {/* ── Accent bottom line ───────────────────────────────────────── */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1 bg-accent"
        aria-hidden="true"
      />

      {/* ── Tile content ─────────────────────────────────────────────── */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10 px-5 pb-6 pt-4">
        <h3 className="font-heading font-bold text-base sm:text-lg md:text-xl lg:text-2xl text-white leading-tight mb-4 drop-shadow-sm">
          {title}
        </h3>

        <Link
          href={catalogueHref}
          aria-label={linkLabel}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-accent text-accent-foreground font-semibold rounded-xl text-xs sm:text-sm hover:bg-accent/90 transition-colors duration-200 shadow-md"
        >
          Get Catalogue
        </Link>
      </div>
    </div>
  );
}
