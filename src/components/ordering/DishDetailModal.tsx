"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Minus, Plus, X } from "lucide-react";
import { MENU_CATEGORIES, type MenuItem } from "@/data/menu";
import { formatINR, getDishImage } from "@/lib/format";
import { useCart } from "@/context/CartContext";

interface DishDetailModalProps {
  dish: MenuItem | null;
  onClose: () => void;
}

export function DishDetailModal({ dish, onClose }: DishDetailModalProps) {
  const { addItem, openDrawer } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (!dish) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dish, onClose]);

  if (!dish) return null;

  const image = getDishImage(dish.id, dish.category);
  const categoryLabel =
    MENU_CATEGORIES.find((c) => c.id === dish.category)?.label ?? dish.category;
  const total = dish.priceInr * quantity;

  const handleAdd = () => {
    addItem({
      menuItemId: dish.id,
      name: dish.name,
      category: dish.category,
      isVeg: Boolean(dish.isVeg),
      unitPrice: dish.priceInr,
      image,
      quantity,
      notes,
    });
    setQuantity(1);
    setNotes("");
    onClose();
    openDrawer();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
      className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center bg-[#0C0908]/85 backdrop-blur-md p-0 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg max-h-[92vh] overflow-hidden border border-[rgba(244,238,229,0.16)] bg-[#15100D] text-[#F4EEE5] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Photo Header */}
        <div className="relative h-56 sm:h-64 w-full shrink-0 overflow-hidden bg-[#0C0908]">
          <Image
            src={image}
            alt={dish.name}
            fill
            sizes="(max-width: 640px) 100vw, 520px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#15100D] via-[#0C0908]/30 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dish details"
            className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(244,238,229,0.24)] bg-[#0C0908]/80 text-[#F4EEE5] hover:border-[#E6A87C] hover:text-[#E6A87C] transition-colors"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="absolute bottom-4 left-6 right-6 space-y-1.5">
            <div className="flex items-center gap-2.5">
              <span
                className={`inline-block h-2 w-2 rounded-full ${
                  dish.isVeg ? "bg-emerald-400/90" : "bg-[#E6A87C]"
                }`}
              />
              <span className="micro-label text-[#E6A87C]">{categoryLabel}</span>
              {dish.tag && (
                <span className="micro-label rounded-full border border-[rgba(230,168,124,0.4)] px-2 py-0.5 text-[10px] text-[#E6A87C]">
                  {dish.tag}
                </span>
              )}
            </div>
            <h2
              id="dish-modal-title"
              className="font-serif text-3xl font-normal text-[#F4EEE5] leading-tight"
            >
              {dish.name}
            </h2>
          </div>
        </div>

        {/* Details & Controls */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          <p className="text-sm leading-relaxed text-[#9A8E82]">
            {dish.description}
          </p>

          <div className="flex items-center justify-between border-y border-[rgba(244,238,229,0.12)] py-4">
            <div>
              <span className="micro-label text-[#9A8E82] block">
                Unit Price
              </span>
              <span className="font-serif text-2xl italic text-[#E6A87C] tabular-nums">
                {formatINR(dish.priceInr)}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(244,238,229,0.2)] text-[#F4EEE5] hover:border-[#E6A87C]"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-6 text-center font-serif text-2xl tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(244,238,229,0.2)] text-[#F4EEE5] hover:border-[#E6A87C]"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="dish-kitchen-notes"
              className="micro-label text-[#9A8E82] block mb-2"
            >
              Kitchen Instructions (Optional)
            </label>
            <textarea
              id="dish-kitchen-notes"
              rows={2}
              maxLength={200}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Less spicy, extra mint, pack raita separately"
              className="w-full border border-[rgba(244,238,229,0.16)] bg-[#0C0908] px-4 py-3 text-sm text-[#F4EEE5] placeholder:text-[#9A8E82]/60 focus:border-[#E6A87C] focus:outline-none resize-none"
            />
          </div>
        </div>

        {/* Action Footer */}
        <div className="border-t border-[rgba(244,238,229,0.12)] bg-[#0C0908] px-6 py-4">
          <button
            type="button"
            onClick={handleAdd}
            className="w-full rounded-full bg-[#F4EEE5] py-3.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#0C0908] transition-colors hover:bg-[#E6A87C] flex items-center justify-between px-6"
          >
            <span>Add to Order</span>
            <span className="font-serif text-lg italic tabular-nums">
              {formatINR(total)}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
