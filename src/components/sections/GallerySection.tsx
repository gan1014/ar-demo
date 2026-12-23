"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/menu";

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex]);

  const activeItem: GalleryItem | null =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="relative py-24 sm:py-32 border-b border-[rgba(244,238,229,0.12)] bg-[#0C0908]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="micro-label text-[#E6A87C]">(07)</span>
              <span className="micro-label text-[#9A8E82]">
                GALLERY &amp; MOMENTS
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#F4EEE5]">
              From copper deg{" "}
              <span className="italic text-[#E6A87C]">to late-night table.</span>
            </h2>
          </div>
          <span className="micro-label text-[#9A8E82]">
            Click any frame to inspect
          </span>
        </div>

        {/* Curated 3-Column Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              data-cursor="View"
              className="group text-left space-y-4 focus:outline-none"
            >
              <div
                className={`relative w-full overflow-hidden border border-[rgba(244,238,229,0.14)] bg-[#15100D] transition-colors duration-500 group-hover:border-[#E6A87C]/55 ${
                  item.aspect === "arch"
                    ? "aspect-[4/5] arch-mask"
                    : item.aspect === "tall"
                    ? "aspect-[4/5]"
                    : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0908]/45 via-transparent to-transparent group-hover:opacity-60 transition-opacity duration-500" />
              </div>

              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-serif text-2xl font-normal text-[#F4EEE5] group-hover:text-[#E6A87C] transition-colors">
                  {item.title}
                </h3>
                <span className="micro-label text-[#9A8E82] shrink-0">
                  {item.category}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[#9A8E82]">
                {item.caption}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#0C0908]/95 backdrop-blur-md p-4 sm:p-8"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="micro-label text-[#E6A87C]">
                {activeItem.category} · {(selectedIndex ?? 0) + 1} /{" "}
                {GALLERY_ITEMS.length}
              </span>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(244,238,229,0.2)] text-[#F4EEE5] hover:border-[#E6A87C] hover:text-[#E6A87C]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden border border-[rgba(244,238,229,0.16)] bg-[#15100D]">
              <Image
                src={activeItem.image}
                alt={activeItem.imageAlt}
                fill
                sizes="(max-width: 1024px) 95vw, 900px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-serif text-3xl text-[#F4EEE5]">
                  {activeItem.title}
                </h3>
                <p className="text-sm text-[#9A8E82] mt-1">
                  {activeItem.caption}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((prev) =>
                      prev === null
                        ? 0
                        : (prev - 1 + GALLERY_ITEMS.length) %
                          GALLERY_ITEMS.length
                    )
                  }
                  aria-label="Previous photo"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(244,238,229,0.2)] text-[#F4EEE5] hover:border-[#E6A87C]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((prev) =>
                      prev === null ? 0 : (prev + 1) % GALLERY_ITEMS.length
                    )
                  }
                  aria-label="Next photo"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(244,238,229,0.2)] text-[#F4EEE5] hover:border-[#E6A87C]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
