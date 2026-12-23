"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Plus, Search, ShoppingBag } from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategoryId,
  type MenuItem,
} from "@/data/menu";
import { RESTAURANT } from "@/data/restaurant";
import { formatINR, getDishImage } from "@/lib/format";
import { useCart } from "@/context/CartContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { DishDetailModal } from "@/components/ordering/DishDetailModal";

export default function OrderPage() {
  const { totalItems, subtotal, addItem, openDrawer } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | MenuCategoryId
  >("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [activeDish, setActiveDish] = useState<MenuItem | null>(null);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (vegOnly && !item.isVeg) return false;
      if (selectedCategory !== "all" && item.category !== selectedCategory) {
        return false;
      }
      if (
        q &&
        !item.name.toLowerCase().includes(q) &&
        !item.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [selectedCategory, searchQuery, vegOnly]);

  const handleQuickAdd = (dish: MenuItem) => {
    addItem({
      menuItemId: dish.id,
      name: dish.name,
      category: dish.category,
      isVeg: Boolean(dish.isVeg),
      unitPrice: dish.priceInr,
      image: getDishImage(dish.id, dish.category),
      quantity: 1,
      notes: "",
    });
  };

  return (
    <div className="min-h-screen bg-[#0C0908]/45 text-[#F4EEE5] flex flex-col">
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-28 pb-28">
        {/* Top Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[rgba(244,238,229,0.12)]">
          <div className="space-y-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 micro-label text-[#E6A87C] hover:text-[#F4EEE5] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to AR Minar Home
            </Link>
            <h1 className="font-serif text-4xl sm:text-6xl font-normal text-[#F4EEE5]">
              Order from our{" "}
              <span className="italic text-[#E6A87C]">Pallikaranai Kitchen.</span>
            </h1>
            <p className="text-sm text-[#9A8E82]">
              {RESTAURANT.hours.days} · {RESTAURANT.hours.display} ·{" "}
              {RESTAURANT.pricingNote}
            </p>
          </div>

          <button
            type="button"
            onClick={openDrawer}
            className="inline-flex items-center gap-3 self-start md:self-auto rounded-full bg-[#F4EEE5] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.14em] text-[#0C0908] hover:bg-[#E6A87C] transition-colors"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>
              Cart ({totalItems}) · {formatINR(subtotal)}
            </span>
          </button>
        </div>

        {/* Search, Veg Filter & Category Tabs */}
        <div className="py-7 space-y-5 border-b border-[rgba(244,238,229,0.12)]">
          <div className="flex flex-col sm:flex-row gap-4 justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="h-4 w-4 text-[#9A8E82] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                aria-label="Search dishes"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search biryani, al-faham, parotta..."
                className="w-full border border-[rgba(244,238,229,0.16)] bg-[#15100D] pl-11 pr-4 py-3 text-sm text-[#F4EEE5] placeholder:text-[#9A8E82]/60 focus:border-[#E6A87C] focus:outline-none"
              />
            </div>

            <button
              type="button"
              aria-pressed={vegOnly}
              onClick={() => setVegOnly((v) => !v)}
              className={`inline-flex items-center gap-2.5 self-start rounded-full border px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors min-h-[44px] ${
                vegOnly
                  ? "border-emerald-400/70 bg-emerald-950/40 text-emerald-300"
                  : "border-[rgba(244,238,229,0.16)] text-[#9A8E82] hover:text-[#F4EEE5]"
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Veg Only
            </button>
          </div>

          <div
            role="tablist"
            aria-label="Order categories"
            className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              className={`shrink-0 rounded-full px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors min-h-[44px] ${
                selectedCategory === "all"
                  ? "bg-[#F4EEE5] text-[#0C0908]"
                  : "border border-[rgba(244,238,229,0.16)] text-[#F4EEE5]/80 hover:border-[#E6A87C]"
              }`}
            >
              All Dishes ({MENU_ITEMS.length})
            </button>

            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`shrink-0 rounded-full px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors min-h-[44px] ${
                  selectedCategory === cat.id
                    ? "bg-[#F4EEE5] text-[#0C0908]"
                    : "border border-[rgba(244,238,229,0.16)] text-[#F4EEE5]/80 hover:border-[#E6A87C]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-20 text-center space-y-3">
            <p className="font-serif text-3xl text-[#F4EEE5]">
              No matching dishes found.
            </p>
            <p className="text-sm text-[#9A8E82]">
              Try clearing your search or switching categories.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 pt-10">
            {filteredItems.map((dish) => {
              const img = getDishImage(dish.id, dish.category);
              return (
                <article
                  key={dish.id}
                  className="group border border-[rgba(244,238,229,0.12)] bg-[#15100D]/55 flex flex-col justify-between overflow-hidden transition-colors hover:border-[#E6A87C]/50"
                >
                  <button
                    type="button"
                    onClick={() => setActiveDish(dish)}
                    className="text-left focus:outline-none"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0C0908]">
                      <Image
                        src={img}
                        alt={dish.name}
                        fill
                        sizes="(max-width: 768px) 92vw, (max-width: 1200px) 46vw, 30vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#15100D]/80 via-transparent to-transparent" />
                      {dish.tag && (
                        <span className="absolute top-3 left-3 micro-label rounded-full border border-[rgba(230,168,124,0.45)] bg-[#0C0908]/80 px-3 py-1 text-[10px] text-[#E6A87C] backdrop-blur-sm">
                          {dish.tag}
                        </span>
                      )}
                    </div>

                    <div className="p-6 space-y-2.5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-baseline gap-2">
                          <span
                            title={dish.isVeg ? "Vegetarian" : "Non-Vegetarian"}
                            className={`inline-block h-2 w-2 shrink-0 translate-y-[-2px] rounded-full ${
                              dish.isVeg ? "bg-emerald-400" : "bg-[#E6A87C]"
                            }`}
                          />
                          <h2 className="font-serif text-2xl font-normal text-[#F4EEE5] group-hover:text-[#E6A87C] transition-colors">
                            {dish.name}
                          </h2>
                        </div>
                        <span className="font-serif text-2xl italic text-[#E6A87C] shrink-0 tabular-nums">
                          {formatINR(dish.priceInr)}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm leading-relaxed text-[#9A8E82]">
                        {dish.description}
                      </p>
                    </div>
                  </button>

                  <div className="px-6 pb-6 pt-2 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveDish(dish)}
                      className="micro-label text-[#9A8E82] hover:text-[#F4EEE5] py-2"
                    >
                      Details &amp; Notes
                    </button>

                    <button
                      type="button"
                      onClick={() => handleQuickAdd(dish)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(244,238,229,0.22)] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F4EEE5] hover:border-[#E6A87C] hover:bg-[#E6A87C] hover:text-[#0C0908] transition-colors min-h-[40px]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* Mobile Floating Cart Bar */}
      {totalItems > 0 && (
        <div className="fixed bottom-4 inset-x-4 z-40 sm:hidden">
          <button
            type="button"
            onClick={openDrawer}
            className="w-full rounded-full bg-[#F4EEE5] px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#0C0908] shadow-2xl flex items-center justify-between"
          >
            <span>
              {totalItems} {totalItems === 1 ? "item" : "items"} in cart
            </span>
            <span className="font-serif text-lg italic tabular-nums">
              View Cart · {formatINR(subtotal)}
            </span>
          </button>
        </div>
      )}

      <DishDetailModal dish={activeDish} onClose={() => setActiveDish(null)} />
      <Footer />
    </div>
  );
}
