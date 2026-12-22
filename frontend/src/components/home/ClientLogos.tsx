import Image from "next/image";
import { clients } from "@/data/clients";
import { hasPublicAsset } from "@/lib/assets";

// Duplicate for seamless infinite scroll
const doubled = [...clients, ...clients];

export function ClientLogos() {
  return (
    <section id="clients" className="py-10 border-y border-border bg-surface" aria-label="Our clients">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
        <p className="text-text-muted text-sm uppercase tracking-widest font-semibold">
          Trusted by India&apos;s Leading Brands
        </p>
      </div>

      {/* Marquee wrapper */}
      <div className="overflow-hidden relative">
        {/* Fade masks */}
        <div className="absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r from-surface to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l from-surface to-transparent pointer-events-none" />

        <div
          className="flex w-max gap-10 animate-marquee-left hover:[animation-play-state:paused]"
          aria-hidden="true"
        >
          {doubled.map((client, i) => (
            <div
              key={`${client.id}-${i}`}
              className="flex items-center justify-center px-6 py-3 bg-background rounded-xl border border-border min-w-[160px] h-16 shadow-sm"
            >
              {hasPublicAsset(client.logoPath) ? (
                <Image
                  src={client.logoPath}
                  alt={`${client.name} logo`}
                  width={120}
                  height={40}
                  // The row scrolls sideways, so tiles that start off to the
                  // right never trip the lazy-load observer in time and show
                  // up blank as they slide in. Sixteen small logos is a cheap
                  // enough load to just fetch up front.
                  loading="eager"
                  className="max-h-10 w-auto object-contain"
                />
              ) : (
                <span className="font-sans font-semibold text-text-muted text-sm text-center leading-tight">
                  {client.name}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
