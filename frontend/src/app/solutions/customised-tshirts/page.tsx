import type { Metadata } from "next";
import { SolutionPageContent } from "@/components/shared/SolutionPageContent";
import { solutionDetails } from "@/data/solutionDetails";

const SLUG = "customised-tshirts";

export function generateMetadata(): Metadata {
  const detail = solutionDetails.find((d) => d.slug === SLUG)!;
  return {
    title: "Customised T-Shirts",
    description: detail.metaDescription,
    openGraph: {
      title: "Customised T-Shirts | SDV Ventures",
      description: detail.metaDescription,
      type: "website",
    },
    alternates: { canonical: `https://sdvventures.com/solutions/${SLUG}` },
  };
}

export default function CustomisedTshirtsPage() {
  return <SolutionPageContent slug={SLUG} />;
}
