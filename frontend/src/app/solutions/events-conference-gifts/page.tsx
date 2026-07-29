import type { Metadata } from "next";
import { OG_DEFAULTS } from "@/lib/utils";
import { SolutionPageContent } from "@/components/shared/SolutionPageContent";
import { solutionDetails } from "@/data/solutionDetails";

const SLUG = "events-conference-gifts";

export function generateMetadata(): Metadata {
  const detail = solutionDetails.find((d) => d.slug === SLUG)!;
  return {
    title: "Events & Conference Gifts",
    description: detail.metaDescription,
    openGraph: {
      title: "Events & Conference Gifts | SDV Ventures",
      description: detail.metaDescription,
      ...OG_DEFAULTS,
      url: `/solutions/${SLUG}`,
    },
    alternates: { canonical: `/solutions/${SLUG}` },
  };
}

export default function EventsConferenceGiftsPage() {
  return <SolutionPageContent slug={SLUG} />;
}
