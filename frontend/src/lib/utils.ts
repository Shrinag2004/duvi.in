import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Canonical origin for the live site — the single source of truth for
 * metadata, sitemap, robots and JSON-LD absolute URLs.
 * Override per environment with NEXT_PUBLIC_SITE_URL (no trailing slash).
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://sdvventures.com"
).replace(/\/$/, "")

/**
 * Open Graph fields that should be identical on every page.
 *
 * Next.js REPLACES a parent's `openGraph` object when a child route defines
 * its own — it does not merge field by field. Anything set only in the root
 * layout is therefore dropped on every page that declares openGraph. Spread
 * this into each page's block so the shared fields survive.
 *
 * Relative image and url values resolve against `metadataBase`.
 */
export const OG_DEFAULTS = {
  // `as const` only on the literal union field — a whole-object `as const`
  // makes `images` readonly, which Next's OpenGraph type rejects.
  type: "website" as const,
  siteName: "SDV Ventures",
  locale: "en_IN",
  images: [
    {
      // Placeholder until a purpose-built 1200x630 share card exists.
      url: "/images/solutions/solution-luxury-gifting.jpeg",
      width: 2573,
      height: 1230,
      alt: "SDV Ventures premium corporate gifting",
    },
  ],
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Build anchor props for a catalogue link.
 * External URLs (http/https) open in a new browser tab; internal file paths
 * trigger a download. Spread the result onto an <a> element.
 */
export function catalogueLinkProps(
  url: string,
  filename?: string
): { href: string; target?: string; rel?: string; download?: string } {
  if (/^https?:\/\//i.test(url)) {
    return { href: url, target: "_blank", rel: "noopener noreferrer" }
  }
  return { href: url, download: filename ?? "" }
}
