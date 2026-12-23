import { NextResponse } from "next/server";
import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { MENU_ITEMS } from "@/data/menu";
import type {
  OrderLineItem,
  OrderType,
  PaymentMethod,
  PublicOrderSummary,
  StoredOrder,
} from "@/types/ordering";

const DATA_DIR = path.join(process.cwd(), ".data");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");

const PHONE_REGEX = /^[0-9+\-\s()]{7,18}$/;

async function readOrders(): Promise<StoredOrder[]> {
  try {
    const raw = await fs.readFile(ORDERS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredOrder[]) : [];
  } catch {
    return [];
  }
}

function toPublicSummary(order: StoredOrder): PublicOrderSummary {
  const { clientRequestId: _omit, ...summary } = order;
  void _omit;
  return summary;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      orderType?: unknown;
      customerName?: unknown;
      customerPhone?: unknown;
      deliveryAddress?: unknown;
      specialInstructions?: unknown;
      paymentMethod?: unknown;
      clientRequestId?: unknown;
      items?: unknown;
    };

    const orderType: OrderType | null =
      body.orderType === "takeaway" || body.orderType === "delivery"
        ? body.orderType
        : null;
    if (!orderType) {
      return NextResponse.json(
        { ok: false, message: "Invalid order type selected." },
        { status: 400 }
      );
    }

    const customerName =
      typeof body.customerName === "string" ? body.customerName.trim() : "";
    const customerPhone =
      typeof body.customerPhone === "string" ? body.customerPhone.trim() : "";
    const deliveryAddress =
      typeof body.deliveryAddress === "string"
        ? body.deliveryAddress.trim()
        : "";
    const specialInstructions =
      typeof body.specialInstructions === "string"
        ? body.specialInstructions.trim().slice(0, 300)
        : "";
    const clientRequestId =
      typeof body.clientRequestId === "string"
        ? body.clientRequestId.trim().slice(0, 64)
        : "";

    if (customerName.length < 2 || customerName.length > 100) {
      return NextResponse.json(
        { ok: false, message: "Please enter your name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!PHONE_REGEX.test(customerPhone)) {
      return NextResponse.json(
        { ok: false, message: "Please enter a valid 10-digit phone number." },
        { status: 400 }
      );
    }

    if (orderType === "delivery" && deliveryAddress.length < 8) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Please enter a complete Pallikaranai / nearby delivery address.",
        },
        { status: 400 }
      );
    }

    const allowedPayments: PaymentMethod[] =
      orderType === "takeaway"
        ? ["pay_at_counter", "upi_on_counter"]
        : ["cash_on_delivery", "upi_on_counter"];
    const paymentMethod: PaymentMethod =
      typeof body.paymentMethod === "string" &&
      allowedPayments.includes(body.paymentMethod as PaymentMethod)
        ? (body.paymentMethod as PaymentMethod)
        : allowedPayments[0];

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json(
        { ok: false, message: "Your cart is empty." },
        { status: 400 }
      );
    }

    // Recompute prices authoritatively on the server from MENU_ITEMS
    const lineItems: OrderLineItem[] = [];
    for (const rawItem of body.items) {
      if (!rawItem || typeof rawItem !== "object") continue;
      const itemObj = rawItem as {
        menuItemId?: unknown;
        quantity?: unknown;
        notes?: unknown;
      };
      const menuItemId =
        typeof itemObj.menuItemId === "string" ? itemObj.menuItemId : "";
      const quantity =
        typeof itemObj.quantity === "number" &&
        Number.isInteger(itemObj.quantity) &&
        itemObj.quantity >= 1 &&
        itemObj.quantity <= 20
          ? itemObj.quantity
          : 0;

      const dish = MENU_ITEMS.find((m) => m.id === menuItemId);
      if (!dish || quantity === 0) {
        return NextResponse.json(
          {
            ok: false,
            message: "One or more selected dishes are invalid or out of range.",
          },
          { status: 400 }
        );
      }

      const notes =
        typeof itemObj.notes === "string"
          ? itemObj.notes.trim().slice(0, 200)
          : "";
      const lineTotal = dish.priceInr * quantity;

      lineItems.push({
        menuItemId: dish.id,
        name: dish.name,
        isVeg: Boolean(dish.isVeg),
        unitPrice: dish.priceInr,
        quantity,
        notes: notes || undefined,
        lineTotal,
      });
    }

    if (lineItems.length === 0) {
      return NextResponse.json(
        { ok: false, message: "Please include at least one valid dish." },
        { status: 400 }
      );
    }

    await fs.mkdir(DATA_DIR, { recursive: true });
    const existingOrders = await readOrders();

    // Prevent duplicate submission if client retries with same idempotency key
    if (clientRequestId) {
      const duplicate = existingOrders.find(
        (o) => o.clientRequestId === clientRequestId
      );
      if (duplicate) {
        return NextResponse.json(
          { ok: true, order: toPublicSummary(duplicate) },
          { status: 200 }
        );
      }
    }

    const subtotal = lineItems.reduce((sum, item) => sum + item.lineTotal, 0);
    // 0% GST configured for this demo
    const gstAmount = 0;
    const totalAmount = subtotal;

    const maxOrderNumber = existingOrders.reduce(
      (max, o) => Math.max(max, o.orderNumber || 1000),
      1000
    );

    const newOrder: StoredOrder = {
      id: `ord-${crypto.randomUUID().slice(0, 8)}`,
      orderNumber: maxOrderNumber + 1,
      orderType,
      customerName,
      customerPhone,
      deliveryAddress: orderType === "delivery" ? deliveryAddress : "",
      specialInstructions,
      items: lineItems,
      subtotal,
      gstAmount,
      totalAmount,
      paymentMethod,
      paymentStatus: "pending",
      orderStatus: "received",
      createdAt: new Date().toISOString(),
      clientRequestId: clientRequestId || undefined,
    };

    existingOrders.unshift(newOrder);
    await fs.writeFile(
      ORDERS_FILE,
      JSON.stringify(existingOrders, null, 2),
      "utf8"
    );

    return NextResponse.json(
      { ok: true, order: toPublicSummary(newOrder) },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Unable to place your order right now. Please try again.",
      },
      { status: 500 }
    );
  }
}
