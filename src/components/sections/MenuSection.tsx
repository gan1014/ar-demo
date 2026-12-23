"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MENU_CATEGORIES, MENU_ITEMS, type MenuCategoryId } from "@/data/menu";
import { RESTAURANT } from "@/data/restaurant";
import { FramedEyebrow, RevealBlock } from "@/components/ui/EditorialReveal";

export function MenuSection() {
  const [activeCategory, setActiveCategory] =
    useState<MenuCategoryId>("biryani");

  const currentCategory = MENU_CATEGORIES.find(
    (c) => c.id === activeCategory
  );
  const items = MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="menu"
      className="relative py-24 sm:py-32 border-b border-[rgba(244,238,229,0.12)] bg-[#0C0908]/20 editorial-grid-lines"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[rgba(244,238,229,0.12)]">
          <div className="space-y-4">
            <RevealBlock>
              <FramedEyebrow>(MENU) DINE-IN &amp; TAKEAWAY</FramedEyebrow>
            </RevealBlock>
            <RevealBlock delay={0.08}>
              <h2 className="font-serif text-4xl sm:text-6xl font-normal text-[#F4EEE5]">
                The Kitchen{" "}
                <span className="italic text-[#E6A87C]">Explorer</span>
              </h2>
            </RevealBlock>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <p className="micro-label text-[#9A8E82]">{RESTAURANT.pricingNote}</p>
            <Link
              href="/order"
              className="inline-flex items-center gap-2 rounded-full bg-[#F4EEE5] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#0C0908] transition-colors hover:bg-[#E6A87C]"
            >
              Start Ordering
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="flex gap-2.5 overflow-x-auto py-7 border-b border-[rgba(244,238,229,0.12)] no-scrollbar"
        >
          {MENU_CATEGORIES.map((cat) => {
            const isActive = cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 rounded-full px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors min-h-[44px] ${
                  isActive
                    ? "bg-[#F4EEE5] text-[#0C0908]"
                    : "border border-[rgba(244,238,229,0.16)] text-[#F4EEE5]/80 hover:border-[#E6A87C] hover:text-[#E6A87C]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Category Subtitle */}
        {currentCategory && (
          <div className="py-6 flex items-center justify-between">
            <p className="font-serif text-xl sm:text-2xl italic text-[#E6A87C]">
              {currentCategory.subtitle}
            </p>
            <span className="hidden sm:inline micro-label text-[#9A8E82]">
              {items.length} dishes
            </span>
          </div>
        )}

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
          {items.map((item) => (
            <article
              key={item.id}
              className="py-6 border-b border-[rgba(244,238,229,0.1)] flex flex-col justify-between gap-2"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-baseline gap-2.5">
                    <span
                      title={item.isVeg ? "Vegetarian" : "Non-Vegetarian"}
                      className={`inline-block h-2 w-2 shrink-0 translate-y-[-2px] rounded-full ${
                        item.isVeg ? "bg-emerald-400/80" : "bg-[#E6A87C]"
                      }`}
                    />
                    <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#F4EEE5]">
                      {item.name}
                    </h3>
                  </div>
                  {item.tag && (
                    <span className="inline-block ml-4.5 micro-label rounded-full border border-[rgba(230,168,124,0.35)] px-2.5 py-0.5 text-[10px] text-[#E6A87C]">
                      {item.tag}
                    </span>
                  )}
                </div>

                <span className="font-serif text-xl sm:text-2xl italic text-[#E6A87C] shrink-0 tabular-nums">
                  ₹{item.priceInr}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-[#9A8E82] pl-4.5">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
