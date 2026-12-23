"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/lib/format";
import type { PaymentMethod, PublicOrderSummary } from "@/types/ordering";

export function CartDrawer() {
  const router = useRouter();
  const {
    items,
    orderType,
    isDrawerOpen,
    subtotal,
    setOrderType,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("pay_at_counter");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const requestIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  const gstAmount = 0;
  const totalAmount = subtotal + gstAmount;

  const handleCheckout = async (e: FormEvent) => {
    e.preventDefault();
    if (items.length === 0 || submitting) return;

    if (customerName.trim().length < 2) {
      setError("Please enter your name (at least 2 characters).");
      return;
    }
    if (!/^[0-9+\-\s()]{7,18}$/.test(customerPhone.trim())) {
      setError("Please enter a valid phone number.");
      return;
    }
    if (orderType === "delivery" && deliveryAddress.trim().length < 8) {
      setError("Please enter a complete Pallikaranai / nearby delivery address.");
      return;
    }

    if (!requestIdRef.current) {
      requestIdRef.current =
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : `req-${Date.now()}`;
    }

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderType,
          customerName: customerName.trim(),
          customerPhone: customerPhone.trim(),
          deliveryAddress:
            orderType === "delivery" ? deliveryAddress.trim() : "",
          specialInstructions: specialInstructions.trim(),
          paymentMethod,
          clientRequestId: requestIdRef.current,
          items: items.map((item) => ({
            menuItemId: item.menuItemId,
            quantity: item.quantity,
            notes: item.notes,
          })),
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        order?: PublicOrderSummary;
      };

      if (!res.ok || !data.ok || !data.order) {
        setError(data.message || "Could not place order. Please check your details.");
        return;
      }

      requestIdRef.current = null;
      clearCart();
      closeDrawer();
      router.push(`/order/confirmation/${data.order.id}`);
    } catch {
      setError("Network error while placing order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Your Order Cart"
      className="fixed inset-0 z-[85] flex justify-end bg-[#0C0908]/80 backdrop-blur-sm"
      onClick={closeDrawer}
    >
      <div
        className="w-full max-w-md h-full border-l border-[rgba(244,238,229,0.16)] bg-[#0C0908] text-[#F4EEE5] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[rgba(244,238,229,0.12)] px-6 py-5 bg-[#15100D]">
          <div>
            <span className="micro-label text-[#E6A87C] block">YOUR ORDER</span>
            <h2 className="font-serif text-2xl font-normal text-[#F4EEE5]">
              {orderType === "takeaway"
                ? "Counter Pickup · Pallikaranai"
                : "Local Delivery · Pallikaranai"}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close cart drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(244,238,229,0.2)] text-[#F4EEE5] hover:border-[#E6A87C]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Empty State */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-8 text-center space-y-4">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-[rgba(244,238,229,0.16)] bg-[#15100D] text-[#E6A87C]">
              <ShoppingBag className="h-6 w-6" />
            </div>
            <h3 className="font-serif text-3xl font-normal text-[#F4EEE5]">
              Your plate is empty
            </h3>
            <p className="text-sm text-[#9A8E82]">
              Select dishes from our Pallikaranai kitchen to begin your takeaway
              or delivery order.
            </p>
            <button
              type="button"
              onClick={() => {
                closeDrawer();
                router.push("/order");
              }}
              className="mt-2 rounded-full bg-[#F4EEE5] px-7 py-3 text-[11px] font-medium uppercase tracking-[0.14em] text-[#0C0908] hover:bg-[#E6A87C] transition-colors"
            >
              Browse Ordering Menu
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleCheckout}
            noValidate
            className="flex-1 flex flex-col overflow-hidden"
          >
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {/* Order Mode */}
              <div className="grid grid-cols-2 gap-2 border border-[rgba(244,238,229,0.14)] bg-[#15100D] p-1">
                {(
                  [
                    { id: "takeaway", label: "Takeaway Pickup" },
                    { id: "delivery", label: "Delivery" },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => {
                      setOrderType(mode.id);
                      setPaymentMethod(
                        mode.id === "takeaway"
                          ? "pay_at_counter"
                          : "cash_on_delivery"
                      );
                    }}
                    className={`py-2.5 text-[11px] font-medium uppercase tracking-[0.12em] transition-colors ${
                      orderType === mode.id
                        ? "bg-[#F4EEE5] text-[#0C0908]"
                        : "text-[#9A8E82] hover:text-[#F4EEE5]"
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>

              {/* Cart Items */}
              <div className="divide-y divide-[rgba(244,238,229,0.1)] border-y border-[rgba(244,238,229,0.12)]">
                {items.map((item) => (
                  <div key={item.cartId} className="py-4 flex gap-3.5">
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[rgba(244,238,229,0.16)] bg-[#15100D]">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-serif text-lg leading-tight text-[#F4EEE5]">
                          {item.name}
                        </h4>
                        <button
                          type="button"
                          onClick={() => removeItem(item.cartId)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#9A8E82] hover:text-red-400 p-1"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      {item.notes && (
                        <p className="text-xs italic text-[#9A8E82]">
                          Note: {item.notes}
                        </p>
                      )}
                      <div className="flex items-center justify-between pt-1">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${item.name}`}
                            onClick={() => updateQuantity(item.cartId, -1)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(244,238,229,0.2)] text-[#F4EEE5] hover:border-[#E6A87C]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-5 text-center text-sm tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${item.name}`}
                            onClick={() => updateQuantity(item.cartId, 1)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(244,238,229,0.2)] text-[#F4EEE5] hover:border-[#E6A87C]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="font-serif text-lg italic text-[#E6A87C] tabular-nums">
                          {formatINR(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Customer Details */}
              <div className="space-y-4">
                <span className="micro-label text-[#E6A87C] block">
                  CUSTOMER DETAILS
                </span>
                <div>
                  <label
                    htmlFor="checkout-name"
                    className="micro-label text-[#9A8E82] block mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your name"
                    className="w-full border border-[rgba(244,238,229,0.16)] bg-[#15100D] px-3.5 py-2.5 text-sm text-[#F4EEE5] placeholder:text-[#9A8E82]/60 focus:border-[#E6A87C] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="micro-label text-[#9A8E82] block mb-1.5"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+91 98400 00000"
                    className="w-full border border-[rgba(244,238,229,0.16)] bg-[#15100D] px-3.5 py-2.5 text-sm text-[#F4EEE5] placeholder:text-[#9A8E82]/60 focus:border-[#E6A87C] focus:outline-none"
                  />
                </div>

                {orderType === "delivery" && (
                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="micro-label text-[#9A8E82] block mb-1.5"
                    >
                      Delivery Address (Pallikaranai &amp; Nearby) *
                    </label>
                    <textarea
                      id="checkout-address"
                      rows={2}
                      required
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="Flat / Door No., Street, Landmark"
                      className="w-full border border-[rgba(244,238,229,0.16)] bg-[#15100D] px-3.5 py-2.5 text-sm text-[#F4EEE5] placeholder:text-[#9A8E82]/60 focus:border-[#E6A87C] focus:outline-none resize-none"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="checkout-notes"
                    className="micro-label text-[#9A8E82] block mb-1.5"
                  >
                    Order Notes (Optional)
                  </label>
                  <input
                    id="checkout-notes"
                    type="text"
                    value={specialInstructions}
                    onChange={(e) => setSpecialInstructions(e.target.value)}
                    placeholder="Cutlery, spice preference, pickup ETA"
                    className="w-full border border-[rgba(244,238,229,0.16)] bg-[#15100D] px-3.5 py-2.5 text-sm text-[#F4EEE5] placeholder:text-[#9A8E82]/60 focus:border-[#E6A87C] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="micro-label text-[#9A8E82] block mb-2">
                    Payment Method (Settled at{" "}
                    {orderType === "takeaway" ? "Counter" : "Delivery"})
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {(orderType === "takeaway"
                      ? [
                          { id: "pay_at_counter", label: "Cash at Counter" },
                          { id: "upi_on_counter", label: "UPI at Counter" },
                        ]
                      : [
                          { id: "cash_on_delivery", label: "Cash on Delivery" },
                          { id: "upi_on_counter", label: "UPI on Delivery" },
                        ]
                    ).map((pm) => (
                      <button
                        key={pm.id}
                        type="button"
                        onClick={() => setPaymentMethod(pm.id as PaymentMethod)}
                        className={`border px-3 py-2.5 text-[11px] uppercase tracking-[0.1em] transition-colors ${
                          paymentMethod === pm.id
                            ? "border-[#E6A87C] bg-[#15100D] text-[#E6A87C]"
                            : "border-[rgba(244,238,229,0.14)] text-[#9A8E82] hover:text-[#F4EEE5]"
                        }`}
                      >
                        {pm.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="border border-red-400/40 bg-red-950/30 px-4 py-3 text-xs text-red-300"
                >
                  {error}
                </div>
              )}
            </div>

            {/* Totals & Submit */}
            <div className="border-t border-[rgba(244,238,229,0.14)] bg-[#15100D] px-6 py-5 space-y-4">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-[#9A8E82]">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{formatINR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#9A8E82]">
                  <span>GST (Demo)</span>
                  <span className="tabular-nums">0% ({formatINR(gstAmount)})</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[rgba(244,238,229,0.1)] text-[#F4EEE5] font-medium">
                  <span>Total Payable</span>
                  <span className="font-serif text-2xl italic text-[#E6A87C] tabular-nums">
                    {formatINR(totalAmount)}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-full bg-[#F4EEE5] py-3.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#0C0908] transition-colors hover:bg-[#E6A87C] disabled:opacity-60"
              >
                {submitting ? "Placing Order..." : "Confirm Order"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
