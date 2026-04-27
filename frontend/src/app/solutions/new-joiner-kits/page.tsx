import type { Metadata } from "next";
import { SolutionPageContent } from "@/components/shared/SolutionPageContent";
import { solutionDetails } from "@/data/solutionDetails";

const SLUG = "new-joiner-kits";

export function generateMetadata(): Metadata {
  const detail = solutionDetails.find((d) => d.slug === SLUG)!;
  return {
    title: "New Joiner Kits",
    description: detail.metaDescription,
    openGraph: {
      title: "New Joiner Kits | SDV Ventures",
      description: detail.metaDescription,
      type: "website",
    },
    alternates: { canonical: `https://sdvventures.com/solutions/${SLUG}` },
  };
}

export default function NewJoinerKitsPage() {
  return <SolutionPageContent slug={SLUG} />;
}
