import type { Metadata } from "next";
import { SolutionPageContent } from "@/components/shared/SolutionPageContent";
import { solutionDetails } from "@/data/solutionDetails";

const SLUG = "sustainable-eco-friendly";

export function generateMetadata(): Metadata {
  const detail = solutionDetails.find((d) => d.slug === SLUG)!;
  return {
    title: "Sustainable & Eco-Friendly Gifts",
    description: detail.metaDescription,
    openGraph: {
      title: "Sustainable & Eco-Friendly Gifts | SDV Ventures",
      description: detail.metaDescription,
      type: "website",
    },
    alternates: { canonical: `https://sdvventures.com/solutions/${SLUG}` },
  };
}

export default function SustainableEcoFriendlyPage() {
  return <SolutionPageContent slug={SLUG} />;
}
