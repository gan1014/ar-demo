"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Clock, MapPin } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { RESTAURANT } from "@/data/restaurant";
import { formatINR } from "@/lib/format";
import type { PublicOrderSummary } from "@/types/ordering";

function OrderConfirmationContent() {
  const params = useParams<{ id: string }>();
  const orderId = params?.id ?? "";
  const [order, setOrder] = useState<PublicOrderSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!orderId) return;
    let active = true;

    fetch(`/api/orders/${encodeURIComponent(orderId)}`)
      .then(async (res) => {
        const data = (await res.json()) as {
          ok?: boolean;
          message?: string;
          order?: PublicOrderSummary;
        };
        if (!res.ok || !data.ok || !data.order) {
          throw new Error(data.message || "Order record not found.");
        }
        if (active) setOrder(data.order);
      })
      .catch((err: Error) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [orderId]);

  return (
    <div className="min-h-screen bg-[#0C0908]/45 text-[#F4EEE5] flex flex-col">
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-[780px] px-5 sm:px-8 pt-32 pb-24">
        {loading ? (
          <div className="py-20 text-center space-y-3">
            <p className="micro-label text-[#E6A87C]">VERIFYING ORDER</p>
            <p className="font-serif text-3xl text-[#F4EEE5]">
              Confirming with our Pallikaranai kitchen...
            </p>
          </div>
        ) : error || !order ? (
          <div className="border border-[rgba(244,238,229,0.16)] bg-[#15100D] p-8 sm:p-12 text-center space-y-5">
            <h1 className="font-serif text-3xl text-[#F4EEE5]">
              Order Not Found
            </h1>
            <p className="text-sm text-[#9A8E82]">
              {error || "We could not locate that order reference."}
            </p>
            <Link
              href="/order"
              className="inline-flex items-center gap-2 rounded-full bg-[#F4EEE5] px-7 py-3 text-[11px] font-medium uppercase tracking-[0.14em] text-[#0C0908]"
            >
              Return to Ordering
            </Link>
          </div>
        ) : (
          <div className="border border-[rgba(244,238,229,0.16)] bg-[#15100D] p-7 sm:p-12 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[rgba(244,238,229,0.12)] pb-7">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-[#E6A87C]">
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="micro-label">
                    ORDER RECEIVED · #{order.orderNumber}
                  </span>
                </div>
                <h1 className="font-serif text-3xl sm:text-5xl font-normal text-[#F4EEE5]">
                  Thank you,{" "}
                  <span className="italic text-[#E6A87C]">
                    {order.customerName}.
                  </span>
                </h1>
                <p className="text-xs text-[#9A8E82]">
                  Reference ID: <span className="text-[#F4EEE5]">{order.id}</span>{" "}
                  · Status:{" "}
                  <span className="uppercase text-[#E6A87C]">
                    {order.orderStatus}
                  </span>
                </p>
              </div>

              <div className="border border-[rgba(230,168,124,0.35)] bg-[#0C0908] px-4 py-3 text-left sm:text-right">
                <span className="micro-label text-[#9A8E82] block">
                  {order.orderType === "takeaway"
                    ? "Counter Pickup"
                    : "Delivery"}
                </span>
                <span className="font-serif text-2xl italic text-[#E6A87C] tabular-nums">
                  {formatINR(order.totalAmount)}
                </span>
                <span className="micro-label text-[#9A8E82] block">
                  Payment Pending ({order.paymentMethod.replace(/_/g, " ")})
                </span>
              </div>
            </div>

            {/* Ordered Items */}
            <div className="space-y-4">
              <span className="micro-label text-[#9A8E82] block">
                ORDERED DISHES
              </span>
              <div className="divide-y divide-[rgba(244,238,229,0.1)] border-y border-[rgba(244,238,229,0.12)]">
                {order.items.map((item, idx) => (
                  <div
                    key={`${item.menuItemId}-${idx}`}
                    className="py-3.5 flex items-start justify-between gap-4"
                  >
                    <div>
                      <p className="font-serif text-xl text-[#F4EEE5]">
                        {item.quantity} × {item.name}
                      </p>
                      {item.notes && (
                        <p className="text-xs italic text-[#9A8E82] mt-0.5">
                          Note: {item.notes}
                        </p>
                      )}
                    </div>
                    <span className="font-serif text-xl italic text-[#E6A87C] tabular-nums">
                      {formatINR(item.lineTotal)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Totals */}
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#9A8E82]">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatINR(order.subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#9A8E82]">
                <span>GST (Demo)</span>
                <span className="tabular-nums">0% ({formatINR(order.gstAmount)})</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[rgba(244,238,229,0.12)] text-[#F4EEE5] font-medium">
                <span>Total Payable</span>
                <span className="font-serif text-2xl italic text-[#E6A87C] tabular-nums">
                  {formatINR(order.totalAmount)}
                </span>
              </div>
            </div>

            {/* Location & Actions */}
            <div className="border-t border-[rgba(244,238,229,0.12)] pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#9A8E82]">
              <div className="space-y-1">
                <p className="flex items-center gap-2 text-[#F4EEE5]">
                  <MapPin className="h-3.5 w-3.5 text-[#E6A87C]" />
                  {RESTAURANT.location.addressLine1},{" "}
                  {RESTAURANT.location.neighborhood}
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-[#E6A87C]" />
                  Open daily {RESTAURANT.hours.display}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/order"
                  className="inline-flex items-center gap-2 rounded-full border border-[rgba(244,238,229,0.22)] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F4EEE5] hover:border-[#E6A87C]"
                >
                  Order More
                </Link>
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F4EEE5] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#0C0908] hover:bg-[#E6A87C]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Back Home
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default function OrderConfirmationPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0C0908] text-[#F4EEE5] flex items-center justify-center">
          <p className="font-serif text-2xl text-[#E6A87C]">
            Loading order confirmation...
          </p>
        </div>
      }
    >
      <OrderConfirmationContent />
    </Suspense>
  );
}
