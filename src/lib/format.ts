import type { MenuCategoryId } from "@/data/menu";

export function formatINR(amount: number): string {
  const rounded = Math.round(amount * 100) / 100;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: Number.isInteger(rounded) ? 0 : 2,
  }).format(rounded);
}

const CATEGORY_IMAGE_MAP: Record<MenuCategoryId, string> = {
  biryani: "/images/dish-biryani.jpg",
  grills: "/images/dish-grill.jpg",
  chinese: "/images/dish-chinese.jpg",
  "ghee-rice": "/images/dish-ghee-rice.jpg",
  parotta: "/images/dish-parotta.jpg",
  sides: "/images/craft-dum.jpg",
};

export function getDishImage(itemId: string, category: MenuCategoryId): string {
  if (itemId === "chicken-dum-biryani") return "/images/hero-biryani.jpg";
  return CATEGORY_IMAGE_MAP[category] ?? "/images/dish-biryani.jpg";
}
