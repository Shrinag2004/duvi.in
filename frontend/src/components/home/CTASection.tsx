import Link from "next/link";

export function CTASection() {
  return (
    <section
      id="cta"
      className="py-20 bg-accent"
      aria-label="Call to action"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-accent-foreground/80 font-semibold text-sm uppercase tracking-widest mb-4">
          Ready to get started?
        </p>
        <h2 className="font-heading font-bold text-3xl md:text-5xl text-accent-foreground leading-tight mb-6 max-w-3xl mx-auto">
          Let&apos;s Build Something Your People Will Love
        </h2>
        <p className="text-accent-foreground/80 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
          Share your brief and we&apos;ll come back with a curated proposal — complete with product recommendations, branding options, and pricing.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/contact-us"
            className="px-8 py-4 bg-background text-accent-foreground font-bold rounded-xl hover:bg-background/90 transition-colors text-sm shadow-md"
            aria-label="Request a quote"
          >
            Request a Quote
          </Link>
          <Link
            href="/products"
            className="px-8 py-4 border-2 border-accent-foreground text-accent-foreground font-bold rounded-xl hover:bg-accent-foreground/10 transition-colors text-sm"
            aria-label="Browse our catalogue"
          >
            Browse Catalogue
          </Link>
        </div>
      </div>
    </section>
  );
}
