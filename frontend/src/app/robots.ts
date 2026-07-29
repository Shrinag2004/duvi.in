import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/utils";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Alternate layout variants of the Adidas catalogue — same content as the
      // primary pages, kept out of the index to avoid duplicate-content penalties.
      disallow: [
        "/corporate-gifting/brands/adidas-2",
        "/uniforms/brands/adidas-2",
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
