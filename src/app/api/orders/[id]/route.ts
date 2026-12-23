import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import type { PublicOrderSummary, StoredOrder } from "@/types/ordering";

const ORDERS_FILE = path.join(process.cwd(), ".data", "orders.json");

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const cleanId = id.trim();

    const raw = await fs.readFile(ORDERS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    const orders: StoredOrder[] = Array.isArray(parsed) ? parsed : [];

    const found = orders.find(
      (o) => o.id === cleanId || String(o.orderNumber) === cleanId
    );

    if (!found) {
      return NextResponse.json(
        { ok: false, message: "Order not found." },
        { status: 404 }
      );
    }

    const { clientRequestId: _omit, ...summary } = found;
    void _omit;

    return NextResponse.json(
      { ok: true, order: summary as PublicOrderSummary },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: "Order not found." },
      { status: 404 }
    );
  }
}
