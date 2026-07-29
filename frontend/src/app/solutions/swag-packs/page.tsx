import type { Metadata } from "next";
import { OG_DEFAULTS } from "@/lib/utils";
import { SolutionPageContent } from "@/components/shared/SolutionPageContent";
import { solutionDetails } from "@/data/solutionDetails";

const SLUG = "swag-packs";

export function generateMetadata(): Metadata {
  const detail = solutionDetails.find((d) => d.slug === SLUG)!;
  return {
    title: "Swag Packs",
    description: detail.metaDescription,
    openGraph: {
      title: "Swag Packs | SDV Ventures",
      description: detail.metaDescription,
      ...OG_DEFAULTS,
      url: `/solutions/${SLUG}`,
    },
    alternates: { canonical: `/solutions/${SLUG}` },
  };
}

export default function SwagPacksPage() {
  return <SolutionPageContent slug={SLUG} />;
}
