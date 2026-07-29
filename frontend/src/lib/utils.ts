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
