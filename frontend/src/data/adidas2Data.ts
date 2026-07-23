import type { BrandDetail } from "@/types";
import { adidasData } from "./adidasData";

/**
 * Second Adidas entry — identical product images, categories, and formatting
 * to {@link adidasData}, but every catalogue button points to an external
 * flipbook URL (opens in a new tab) instead of a downloadable PDF.
 * Used to A/B the two "Download Catalogue" behaviors.
 */
const FLIPBOOK_URL =
  "https://www.flipbookpdf.net/web/site/98c5d8c66baf3a4d0b421c8d6af71a05e1e858e7202606.pdf.html#page/16";

export const adidas2Data: BrandDetail = {
  ...adidasData,
  id: "adidas-2",
  slug: "adidas-2",
  mainCataloguePdf: FLIPBOOK_URL,
  categories: adidasData.categories.map((category) => ({
    ...category,
    cataloguePdf: FLIPBOOK_URL,
  })),
};
