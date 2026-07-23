import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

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
