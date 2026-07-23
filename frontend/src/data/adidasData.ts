import type { BrandDetail, ProductImage } from "@/types";

const B = "/images/brands/adidas";

// ── Helpers ──────────────────────────────────────────────────────────────────

/** Format image number: single-digit gets leading zero (matches actual filenames) */
function fmt(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

/** Build an array of ProductImage objects for a given folder and number range */
function imgs(folder: string, nums: number[], label: string): ProductImage[] {
  return nums.map((n, i) => ({
    src: `${B}/${folder}/Untitled-5-${fmt(n)}.png`,
    alt: `Adidas ${label} — variant ${i + 1}`,
  }));
}

/** Inclusive integer range helper */
function range(start: number, end: number): number[] {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

// ── Adidas brand data ─────────────────────────────────────────────────────────

export const adidasData: BrandDetail = {
  id: "adidas",
  name: "Adidas",
  slug: "adidas",
  logoPath: `${B}/logo.png`,
  logoLightPath: `${B}/logo-light.png`,
  tagline: "Impossible is Nothing",
  description:
    "Adidas is a global leader in sportswear and lifestyle apparel trusted by top corporates for premium branded merchandise. Every piece embodies performance, style, and brand prestige — making it the ideal choice for corporate gifting, team uniforms, and event merchandise.",
  mainCataloguePdf: "/pdfs/adidas/master-catalogue.pdf",

  categories: [
    // ── APPAREL ────────────────────────────────────────────────────────────
    {
      id: "apparel",
      name: "Apparel",
      slug: "apparel",
      thumbnail: `${B}/thumbnails/apparel.png`,
      cataloguePdf: "/pdfs/adidas/apparel-catalogue.pdf",
      subcategories: [
        {
          id: "clima-lite-t-shirt",
          name: "Clima Lite T-Shirt",
          slug: "clima-lite-t-shirt",
          thumbnail: `${B}/apparel/clima-lite-t-shirt/Untitled-5-13.png`,
          images: imgs("apparel/clima-lite-t-shirt", [13, 14, 15, 16, 17, 18, 19], "Clima Lite T-Shirt"),
        },
        {
          id: "cotton-t-shirt",
          name: "Cotton T-Shirt",
          slug: "cotton-t-shirt",
          thumbnail: `${B}/apparel/cotton-t-shirt/Untitled-5-24.png`,
          images: imgs("apparel/cotton-t-shirt", range(24, 60), "Cotton T-Shirt"),
        },
        {
          id: "dryfit-t-shirt",
          name: "Dryfit T-Shirt",
          slug: "dryfit-t-shirt",
          thumbnail: `${B}/apparel/dryfit-t-shirt/Untitled-5-02.png`,
          images: imgs("apparel/dryfit-t-shirt", range(2, 12), "Dryfit T-Shirt"),
        },
        {
          id: "round-neck-t-shirt",
          name: "Round Neck T-Shirt",
          slug: "round-neck-t-shirt",
          thumbnail: `${B}/apparel/round-neck-t-shirt/Untitled-5-20.png`,
          images: imgs("apparel/round-neck-t-shirt", [20, 21, 22, 23], "Round Neck T-Shirt"),
        },
        {
          id: "shorts",
          name: "Shorts",
          slug: "shorts",
          thumbnail: `${B}/apparel/shorts/Untitled-5-143.png`,
          images: imgs("apparel/shorts", range(143, 148), "Shorts"),
        },
        {
          id: "track-pant",
          name: "Track Pant",
          slug: "track-pant",
          thumbnail: `${B}/apparel/track-pant/Untitled-5-149.png`,
          images: imgs("apparel/track-pant", [149, 150], "Track Pant"),
        },
        {
          id: "track-suit",
          name: "Track Suit",
          slug: "track-suit",
          thumbnail: `${B}/apparel/track-suit/Untitled-5-70.png`,
          images: imgs("apparel/track-suit", range(70, 74), "Track Suit"),
        },
        {
          id: "track-top",
          name: "Track Top",
          slug: "track-top",
          thumbnail: `${B}/apparel/track-top/Untitled-5-64.png`,
          images: imgs("apparel/track-top", [64, 65], "Track Top"),
        },
      ],
    },

    // ── BAGS & ACCESSORIES ─────────────────────────────────────────────────
    {
      id: "bags-accessories",
      name: "Bags & Accessories",
      slug: "bags-accessories",
      thumbnail: `${B}/thumbnails/bags-accessories.png`,
      cataloguePdf: "/pdfs/adidas/bags-catalogue.pdf",
      subcategories: [
        {
          id: "backpack",
          name: "Backpack",
          slug: "backpack",
          thumbnail: `${B}/bags-accessories/backpack/Untitled-5-107.png`,
          images: imgs("bags-accessories/backpack", [107, 108, 109], "Backpack"),
        },
        {
          id: "bag",
          name: "Bag",
          slug: "bag",
          thumbnail: `${B}/bags-accessories/bag/Untitled-5-110.png`,
          images: imgs("bags-accessories/bag", range(110, 119), "Bag"),
        },
        {
          id: "bottle",
          name: "Bottle",
          slug: "bottle",
          thumbnail: `${B}/bags-accessories/bottle/Untitled-5-122.png`,
          images: imgs("bags-accessories/bottle", [122, 123, 124], "Bottle"),
        },
        {
          id: "caps",
          name: "Caps",
          slug: "caps",
          thumbnail: `${B}/bags-accessories/caps/Untitled-5-75.png`,
          images: imgs("bags-accessories/caps", range(75, 90), "Cap"),
        },
        {
          id: "shoes",
          name: "Shoes",
          slug: "shoes",
          thumbnail: `${B}/bags-accessories/shoes/Untitled-5-125.png`,
          images: imgs("bags-accessories/shoes", range(125, 141), "Shoes"),
        },
        {
          id: "shoes-case",
          name: "Shoe Case",
          slug: "shoes-case",
          thumbnail: `${B}/bags-accessories/shoes-case/Untitled-5-120.png`,
          images: imgs("bags-accessories/shoes-case", [120, 121], "Shoe Case"),
        },
        {
          id: "socks",
          name: "Socks",
          slug: "socks",
          thumbnail: `${B}/bags-accessories/socks/Untitled-5-91.png`,
          images: imgs("bags-accessories/socks", range(91, 104), "Socks"),
        },
        {
          id: "waist-pouch",
          name: "Waist Pouch",
          slug: "waist-pouch",
          thumbnail: `${B}/bags-accessories/waist-pouch/Untitled-5-106.png`,
          images: imgs("bags-accessories/waist-pouch", [106], "Waist Pouch"),
        },
        {
          id: "wrist-band",
          name: "Wrist Band",
          slug: "wrist-band",
          thumbnail: `${B}/bags-accessories/wrist-band/Untitled-5-105.png`,
          images: imgs("bags-accessories/wrist-band", [105], "Wrist Band"),
        },
      ],
    },

    // ── WINTERWEAR ─────────────────────────────────────────────────────────
    {
      id: "winterwear",
      name: "Winterwear",
      slug: "winterwear",
      thumbnail: `${B}/thumbnails/winterwear.png`,
      cataloguePdf: "/pdfs/adidas/winterwear-catalogue.pdf",
      subcategories: [
        {
          id: "jacket",
          name: "Jacket",
          slug: "jacket",
          thumbnail: `${B}/winterwear/jacket/Untitled-5-61.png`,
          images: imgs("winterwear/jacket", [61, 62, 63], "Jacket"),
        },
        {
          id: "hoodie-jacket",
          name: "Hoodie Jacket",
          slug: "hoodie-jacket",
          thumbnail: `${B}/winterwear/hoodie-jacket/Untitled-5-66.png`,
          images: imgs("winterwear/hoodie-jacket", [66, 67, 68, 69], "Hoodie Jacket"),
        },
      ],
    },
  ],
};
