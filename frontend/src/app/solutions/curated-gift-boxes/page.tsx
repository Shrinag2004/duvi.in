import type { Metadata } from "next";
import { SolutionPageContent } from "@/components/shared/SolutionPageContent";
import { solutionDetails } from "@/data/solutionDetails";

const SLUG = "curated-gift-boxes";

export function generateMetadata(): Metadata {
  const detail = solutionDetails.find((d) => d.slug === SLUG)!;
  return {
    title: "Curated Gift Boxes",
    description: detail.metaDescription,
    openGraph: {
      title: "Curated Gift Boxes | SDV Ventures",
      description: detail.metaDescription,
      type: "website",
    },
    alternates: { canonical: `https://sdvventures.com/solutions/${SLUG}` },
  };
}

export default function CuratedGiftBoxesPage() {
  return <SolutionPageContent slug={SLUG} />;
}
