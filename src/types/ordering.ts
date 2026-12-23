import type { MenuCategoryId } from "@/data/menu";

export type OrderType = "takeaway" | "delivery";
export type PaymentMethod = "pay_at_counter" | "cash_on_delivery" | "upi_on_counter";
export type OrderStatus = "received" | "preparing" | "ready" | "completed" | "cancelled";

export interface CartItem {
  cartId: string;
  menuItemId: string;
  name: string;
  category: MenuCategoryId;
  isVeg: boolean;
  unitPrice: number;
  image: string;
  quantity: number;
  notes: string;
}

export interface OrderLineItem {
  menuItemId: string;
  name: string;
  isVeg: boolean;
  unitPrice: number;
  quantity: number;
  notes?: string;
  lineTotal: number;
}

export interface PublicOrderSummary {
  id: string;
  orderNumber: number;
  orderType: OrderType;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  specialInstructions: string;
  items: OrderLineItem[];
  subtotal: number;
  gstAmount: number;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  paymentStatus: "pending";
  orderStatus: OrderStatus;
  createdAt: string;
}

export interface StoredOrder extends PublicOrderSummary {
  clientRequestId?: string;
}
