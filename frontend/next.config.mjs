/**
 * Two build targets:
 *
 *   npm run build            → Vercel. Full Next.js: on-the-fly AVIF/WebP image
 *                              optimisation and HTTP headers served by Vercel.
 *   npm run build:static     → MilesWeb Cloud (cPanel/Apache). Plain
 *                              HTML/CSS/JS in out/, uploadable
 *                              to any web host. Apache serves it; the headers
 *                              below are reproduced in out/.htaccess instead,
 *                              because next.config headers() has no effect once
 *                              the site is exported to static files.
 *
 * The site has no API routes, middleware or server actions, so exporting loses
 * no functionality — only built-in image optimisation, which is why the static
 * bundle ships pre-compressed images.
 *
 * @type {import('next').NextConfig}
 */
const isStaticExport = process.env.STATIC_EXPORT === "true";

const securityHeaders = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // Apache cannot run Next's image optimiser, so the exported build serves
    // the files in public/ as-is.
    unoptimized: isStaticExport,
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },

  ...(isStaticExport
    ? {
        output: "export",
        // Emits about-us/index.html rather than about-us.html, which Apache
        // serves from a clean /about-us/ URL with no rewrite rules needed.
        trailingSlash: true,
      }
    : {
        async headers() {
          return [{ source: "/(.*)", headers: securityHeaders }];
        },
      }),
};

export default nextConfig;
