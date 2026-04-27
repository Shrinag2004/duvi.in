"use client";

import { useEffect, useRef, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { SectionHeader } from "@/components/shared/SectionHeader";

export function Testimonials() {
  const autoplayRef = useRef(
    Autoplay({ delay: 4000, stopOnInteraction: false })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start" },
    [autoplayRef.current]
  );

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  // Pause autoplay on hover
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const pause = () => autoplayRef.current.stop();
    const resume = () => autoplayRef.current.play();
    el.addEventListener("mouseenter", pause);
    el.addEventListener("mouseleave", resume);
    return () => {
      el.removeEventListener("mouseenter", pause);
      el.removeEventListener("mouseleave", resume);
    };
  }, []);

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-surface" aria-label="Client testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Testimonials"
          title="What Our Clients Say"
          subtitle="Hear from the HR managers, procurement leads, and marketing heads who trust SDV Ventures for their gifting needs."
        />

        <div className="mt-12 relative" ref={containerRef}>
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex gap-5">
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  className="min-w-[300px] sm:min-w-[360px] md:min-w-[400px] flex-shrink-0 bg-background rounded-2xl border border-border p-6 shadow-md flex flex-col"
                >
                  {/* Stars */}
                  <div className="flex gap-0.5 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} size={14} className="text-accent fill-accent" />
                    ))}
                  </div>
                  {/* Review */}
                  <p className="text-text-primary text-sm leading-relaxed flex-1 mb-5">
                    &ldquo;{t.review}&rdquo;
                  </p>
                  {/* Reviewer */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <span className="font-heading font-bold text-primary text-sm">
                        {t.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-text-primary text-sm">{t.name}</p>
                      <p className="text-text-muted text-xs">
                        {t.role}, {t.company}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="flex justify-center items-center gap-3 mt-8">
            <button
              onClick={scrollPrev}
              aria-label="Previous testimonial"
              className="p-2.5 rounded-full border border-border bg-background hover:bg-primary hover:text-white hover:border-primary transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={scrollNext}
              aria-label="Next testimonial"
              className="p-2.5 rounded-full border border-border bg-background hover:bg-primary hover:text-white hover:border-primary transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
