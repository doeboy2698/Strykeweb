import { NextResponse } from "next/server";
import { storeInquiry } from "@/lib/inquiries";
import {
  normalizeInquiry,
  validateInquiry,
} from "@/lib/inquiry-schema";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Send the form as JSON." },
      { status: 400 },
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { ok: false, message: "The inquiry payload was empty." },
      { status: 400 },
    );
  }

  const input = normalizeInquiry(body as Record<string, unknown>);

  // Honeypot: bots that fill hidden fields get a quiet success.
  if (input.company) {
    return NextResponse.json({ ok: true, id: "ignored" });
  }

  const errors = validateInquiry(input);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please fix the highlighted fields.",
        errors,
      },
      { status: 400 },
    );
  }

  try {
    const record = await storeInquiry(input);
    return NextResponse.json({
      ok: true,
      id: record.id,
      ownerName: record.ownerName,
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message:
          "We could not save the inquiry just now. Email Doubrajeibor6@gmail.com or call (647) 248-9281.",
      },
      { status: 500 },
    );
  }
}
