"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { heroSlides } from "@/data/heroSlides";
import { StatsCounter } from "./StatsCounter";

export function HeroSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000, stopOnInteraction: false }),
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi]
  );

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <>
      <section id="hero" className="relative overflow-hidden" aria-label="Hero banner">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {heroSlides.map((slide) => (
              <div
                key={slide.id}
                className="relative min-w-full h-[520px] md:h-[620px] bg-primary flex-shrink-0"
              >
                {/* Background image */}
                <Image
                  src={slide.imagePath}
                  alt={slide.headline}
                  fill
                  className="object-cover opacity-30"
                  priority={slide.id === "1"}
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/50 to-transparent" />

                {/* Content */}
                <div className="relative z-10 h-full flex items-center">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <div className="max-w-xl">
                      <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-4">
                        SDV Ventures
                      </p>
                      <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-5">
                        {slide.headline}
                      </h1>
                      <p className="text-white/80 text-lg leading-relaxed mb-8 max-w-lg">
                        {slide.subheadline}
                      </p>
                      <div className="flex flex-wrap gap-3">
                        <Link
                          href={slide.href}
                          className="px-7 py-3.5 bg-accent text-accent-foreground font-semibold rounded-xl hover:bg-accent/90 transition-colors text-sm"
                          aria-label={slide.cta}
                        >
                          {slide.cta}
                        </Link>
                        <Link
                          href="/contact-us"
                          className="px-7 py-3.5 border border-white/40 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors text-sm"
                          aria-label="Get a quote"
                        >
                          Get a Quote
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Prev arrow */}
        <button
          onClick={scrollPrev}
          aria-label="Previous slide"
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-colors backdrop-blur-sm"
        >
          <ChevronLeft size={20} />
        </button>

        {/* Next arrow */}
        <button
          onClick={scrollNext}
          aria-label="Next slide"
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-colors backdrop-blur-sm"
        >
          <ChevronRight size={20} />
        </button>

        {/* Dot navigation */}
        <div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2"
          role="tablist"
          aria-label="Slide navigation"
        >
          {heroSlides.map((slide, i) => (
            <button
              key={slide.id}
              role="tab"
              aria-selected={selectedIndex === i}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => scrollTo(i)}
              className={cn(
                "rounded-full transition-all duration-300",
                selectedIndex === i
                  ? "w-6 h-2 bg-accent"
                  : "w-2 h-2 bg-white/50 hover:bg-white/80"
              )}
            />
          ))}
        </div>
      </section>

      <StatsCounter />
    </>
  );
}
