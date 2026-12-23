import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATA_DIR = path.join(process.cwd(), ".data");
const SUBSCRIBERS_FILE = path.join(DATA_DIR, "newsletter-subscribers.json");

interface SubscriberRecord {
  email: string;
  name: string;
  subscribedAt: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: unknown;
      name?: unknown;
    };

    const email =
      typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const name = typeof body.name === "string" ? body.name.trim() : "";

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    await fs.mkdir(DATA_DIR, { recursive: true });

    let existing: SubscriberRecord[] = [];
    try {
      const raw = await fs.readFile(SUBSCRIBERS_FILE, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      existing = [];
    }

    const alreadySubscribed = existing.some((entry) => entry.email === email);
    if (!alreadySubscribed) {
      existing.push({
        email,
        name,
        subscribedAt: new Date().toISOString(),
      });
      await fs.writeFile(
        SUBSCRIBERS_FILE,
        JSON.stringify(existing, null, 2),
        "utf8"
      );
    }

    return NextResponse.json(
      {
        ok: true,
        alreadySubscribed,
        message: alreadySubscribed
          ? `${email} is already on the AR Minar Pallikaranai list.`
          : name
          ? `Thank you, ${name}. We've saved ${email} for AR Minar Pallikaranai updates.`
          : `Thank you! ${email} is saved for AR Minar Pallikaranai updates.`,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Unable to process signup right now. Please try again.",
      },
      { status: 500 }
    );
  }
}
