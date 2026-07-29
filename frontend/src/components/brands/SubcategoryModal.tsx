"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { X, Download, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn, catalogueLinkProps } from "@/lib/utils";
import type { BrandSubcategory } from "@/types";

interface SubcategoryModalProps {
  subcategory: BrandSubcategory;
  categoryName: string;
  /** Category-level PDF path for the download button */
  cataloguePdf?: string;
  onClose: () => void;
}

export function SubcategoryModal({
  subcategory,
  categoryName,
  cataloguePdf,
  onClose,
}: SubcategoryModalProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const goNext = useCallback(() => {
    setLightboxIndex((i) =>
      i !== null ? Math.min(i + 1, subcategory.images.length - 1) : null
    );
  }, [subcategory.images.length]);

  const goPrev = useCallback(() => {
    setLightboxIndex((i) => (i !== null ? Math.max(i - 1, 0) : null));
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxIndex !== null) setLightboxIndex(null);
        else onClose();
      }
      if (lightboxIndex !== null) {
        if (e.key === "ArrowRight") goNext();
        if (e.key === "ArrowLeft") goPrev();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [lightboxIndex, onClose, goNext, goPrev]);

  // Lock body scroll while modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <>
      {/* ── Backdrop ─────────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
        aria-hidden="true"
        onClick={() => (lightboxIndex !== null ? setLightboxIndex(null) : onClose())}
      />

      {/* ── Slide-in panel ───────────────────────────────────────────────── */}
      <motion.aside
        role="dialog"
        aria-modal="true"
        aria-label={subcategory.name}
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "tween", duration: 0.32, ease: "easeOut" }}
        className="fixed right-0 top-0 z-50 h-full w-full max-w-3xl bg-background shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Panel header */}
        <header className="flex-shrink-0 flex items-start justify-between gap-4 px-6 py-5 border-b border-border">
          <div>
            <p className="text-xs font-medium text-text-muted uppercase tracking-widest mb-1">
              {categoryName}
            </p>
            <h2 className="font-heading text-xl font-bold text-text-primary">
              {subcategory.name}
            </h2>
            <p className="text-sm text-text-muted mt-0.5">
              {subcategory.images.length} product
              {subcategory.images.length !== 1 ? "s" : ""}
            </p>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {cataloguePdf && (
              <a
                {...catalogueLinkProps(cataloguePdf, `Adidas-${subcategory.name}-Catalogue.pdf`)}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-accent text-accent-foreground text-sm font-semibold rounded-lg hover:bg-accent/90 transition-colors"
              >
                <Download size={13} />
                Download Catalogue
              </a>
            )}
            <button
              onClick={onClose}
              aria-label="Close product panel"
              className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </header>

        {/* Product image grid — no box outlines, images fill buttons */}
        <div className="flex-1 overflow-y-auto p-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {subcategory.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setLightboxIndex(i)}
                aria-label={`View ${subcategory.name} image ${i + 1}`}
                className="group relative aspect-[7/5] rounded-xl overflow-hidden cursor-pointer shadow-sm hover:shadow-lg transition-shadow duration-200 bg-white"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  priority={i < 6}
                  placeholder="blur"
                  blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN8/5+hHgAHggJ/PchI6QAAAABJRU5ErkJggg=="
                />
                {/* Zoom overlay on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200 flex items-center justify-center">
                  <ZoomIn
                    size={24}
                    className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 drop-shadow-lg"
                  />
                </div>
                {/* Image number */}
                <span className="absolute bottom-1.5 right-2 text-[10px] font-semibold text-black/40 group-hover:text-white/80 transition-colors">
                  {i + 1}
                </span>
              </button>
            ))}
          </div>
        </div>
      </motion.aside>

      {/* ── Lightbox ─────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Close */}
            <button
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 p-2 text-white/60 hover:text-white transition-colors z-10"
            >
              <X size={26} />
            </button>

            {/* Counter */}
            <p className="absolute top-5 left-1/2 -translate-x-1/2 text-white/50 text-sm tabular-nums">
              {lightboxIndex + 1} / {subcategory.images.length}
            </p>

            {/* Prev */}
            <button
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              aria-label="Previous image"
              disabled={lightboxIndex === 0}
              className={cn(
                "absolute left-4 p-3 rounded-full text-white transition-all",
                lightboxIndex === 0
                  ? "opacity-20 cursor-not-allowed"
                  : "hover:bg-white/10"
              )}
            >
              <ChevronLeft size={32} />
            </button>

            {/* Image */}
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="relative max-w-2xl w-full mx-20 max-h-[80vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={subcategory.images[lightboxIndex].src}
                alt={subcategory.images[lightboxIndex].alt}
                width={800}
                height={800}
                className="object-contain max-h-[80vh] w-full"
                priority
              />
              <p className="text-center text-white/40 text-xs mt-3">
                {subcategory.images[lightboxIndex].alt}
              </p>
            </motion.div>

            {/* Next */}
            <button
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              aria-label="Next image"
              disabled={lightboxIndex === subcategory.images.length - 1}
              className={cn(
                "absolute right-4 p-3 rounded-full text-white transition-all",
                lightboxIndex === subcategory.images.length - 1
                  ? "opacity-20 cursor-not-allowed"
                  : "hover:bg-white/10"
              )}
            >
              <ChevronRight size={32} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
