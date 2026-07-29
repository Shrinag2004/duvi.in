import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { QuoteForm } from "@/components/shared/QuoteForm";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { solutions } from "@/data/solutions";
import { solutionDetails } from "@/data/solutionDetails";

interface SolutionPageContentProps {
  slug: string;
}

export function SolutionPageContent({ slug }: SolutionPageContentProps) {
  const solution = solutions.find((s) => s.slug === slug)!;
  const detail = solutionDetails.find((d) => d.slug === slug)!;

  return (
    <>
      <PageHero
        title={solution.title}
        subtitle={detail.heroSubtitle}
        breadcrumb={[{ label: "Solutions", href: "/#solutions" }]}
      />

      {/* Overview */}
      <section id="overview" className="py-16 md:py-24 bg-background" aria-label="Solution overview">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeader
                label="Overview"
                title={`What Are ${solution.title}?`}
                centered={false}
              />
              <div className="mt-6 space-y-4">
                {detail.overview.map((para, i) => (
                  <p key={i} className="text-text-muted text-base leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
              <Link
                href="/contact-us"
                aria-label="Get a custom quote"
                className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 bg-accent text-accent-foreground font-semibold rounded-xl hover:bg-accent/90 transition-colors text-sm"
              >
                Get a Custom Quote <ChevronRight size={16} aria-hidden="true" />
              </Link>
            </div>

            {/* Match the source images' native 2573x1230 ratio so nothing is cropped */}
            <div className="relative w-full aspect-[2573/1230] rounded-2xl overflow-hidden bg-surface shadow-xl">
              <Image
                src={solution.imagePath}
                alt={solution.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section id="inclusions" className="py-16 md:py-24 bg-surface" aria-label="What's included">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="Inclusions"
            title="What's Typically Included"
            subtitle="Every kit is fully customised to your brief — the following are common inclusions across most orders."
          />
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {detail.inclusions.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-5 rounded-2xl border border-border bg-background shadow-sm"
              >
                <CheckCircle2 size={18} className="text-accent mt-0.5 shrink-0" aria-hidden="true" />
                <span className="text-text-primary text-sm leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="py-16 md:py-24 bg-background" aria-label="How it works">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="How It Works"
            title="Our Simple 5-Step Process"
            subtitle="From brief to delivery — we make every step of corporate gifting effortless."
          />
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-8">
            {detail.process.map((step) => (
              <div key={step.step} className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-primary text-white font-heading font-bold text-xl flex items-center justify-center mb-4 shadow-md">
                  {step.step}
                </div>
                <h3 className="font-heading font-semibold text-text-primary text-base mb-2">
                  {step.title}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote CTA */}
      <section id="quote" className="py-16 md:py-24 bg-primary" aria-label="Request a quote">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-4">
              Get Started
            </p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mb-4">
              Request a Custom Quote
            </h2>
            <p className="text-white/70 text-lg leading-relaxed max-w-xl mx-auto">
              Share your brief and we&apos;ll respond within 24 hours with a tailored proposal, product recommendations, and pricing.
            </p>
          </div>
          <QuoteForm dark />
        </div>
      </section>
    </>
  );
}
