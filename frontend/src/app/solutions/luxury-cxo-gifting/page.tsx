import type { Metadata } from "next";
import { SolutionPageContent } from "@/components/shared/SolutionPageContent";
import { solutionDetails } from "@/data/solutionDetails";

const SLUG = "luxury-cxo-gifting";

export function generateMetadata(): Metadata {
  const detail = solutionDetails.find((d) => d.slug === SLUG)!;
  return {
    title: "Luxury CXO Gifting",
    description: detail.metaDescription,
    openGraph: {
      title: "Luxury CXO Gifting | SDV Ventures",
      description: detail.metaDescription,
      type: "website",
    },
    alternates: { canonical: `https://sdvventures.com/solutions/${SLUG}` },
  };
}

export default function LuxuryCxoGiftingPage() {
  return <SolutionPageContent slug={SLUG} />;
}
