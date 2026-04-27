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

interface CategoryTileProps {
  /** Category name displayed as the tile heading */
  title: string;
  /**
   * Optional background image URL. When provided the image renders at 50%
   * opacity behind the gradient overlay. Pass null/undefined to show the
   * gradient-only style (default during initial build).
   */
  imageUrl?: string | null;
  /**
   * When true an image (if provided) is positioned on the right-hand side of
   * the tile rather than as a full-bleed background. The layout will not break
   * either way — this flag is a hook for future enhancement.
   */
  sideImage?: boolean;
  /** href for the "Get Catalogue" button — defaults to /contact-us */
  catalogueHref?: string;
  /** Position in the grid (0-based); drives gradient variant selection */
  index?: number;
  className?: string;
}

export function CategoryTile({
  title,
  imageUrl = null,
  sideImage = false,
  catalogueHref = "/contact-us",
  index = 0,
  className,
}: CategoryTileProps) {
  const gradient = GRADIENT_VARIANTS[index % GRADIENT_VARIANTS.length];

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl bg-primary aspect-video shadow-md hover:shadow-xl transition-shadow duration-300",
        className
      )}
    >
      {/* ── Background image (full-bleed mode) ──────────────────────── */}
      {imageUrl && !sideImage && (
        <Image
          src={imageUrl}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      )}

      {/* ── Side image (right-aligned, future use) ──────────────────── */}
      {imageUrl && sideImage && (
        <div className="absolute right-0 top-0 bottom-0 w-1/2">
          <Image
            src={imageUrl}
            alt={title}
            fill
            sizes="25vw"
            className="object-cover"
          />
        </div>
      )}

      {/* ── Dot halftone overlay ─────────────────────────────────────── */}
      <div className="absolute inset-0 sdv-dot-overlay" aria-hidden="true" />

      {/* ── Gradient overlay ─────────────────────────────────────────── */}
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-br",
          gradient,
          imageUrl ? "opacity-75" : "opacity-100"
        )}
        aria-hidden="true"
      />

      {/* ── Accent bottom line ───────────────────────────────────────── */}
      <div
        className="absolute bottom-0 left-0 right-0 h-1 bg-accent"
        aria-hidden="true"
      />

      {/* ── Tile content ─────────────────────────────────────────────── */}
      <div
        className={cn(
          "absolute inset-0 flex flex-col items-center justify-center text-center z-10 px-5 pb-6 pt-4",
          sideImage && imageUrl && "items-start text-left pr-[52%] pl-6"
        )}
      >
        <h3 className="font-heading font-bold text-base sm:text-lg md:text-xl lg:text-2xl text-white leading-tight mb-4 drop-shadow-sm">
          {title}
        </h3>

        <Link
          href={catalogueHref}
          aria-label={`Get catalogue for ${title}`}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-accent text-white font-semibold rounded-xl text-xs sm:text-sm hover:bg-accent/90 transition-colors duration-200 shadow-md"
        >
          Get Catalogue
        </Link>
      </div>
    </div>
  );
}
