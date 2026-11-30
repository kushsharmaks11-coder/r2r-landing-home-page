import { NextRequest, NextResponse } from "next/server";
import { callbackFormSchema } from "@/lib/validation";

type RateEntry = { count: number; resetAt: number };
const rateLimitStore = new Map<string, RateEntry>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;

function getClientKey(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "local";
}

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const entry = rateLimitStore.get(key);
  if (!entry || entry.resetAt <= now) {
    rateLimitStore.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }
  entry.count += 1;
  return false;
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = callbackFormSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? "Please check your details.";
    return NextResponse.json(
      { error: firstIssue, fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  // Honeypot check: silently accept bots without forwarding
  if (parsed.data.website && parsed.data.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const clientKey = getClientKey(req);
  if (isRateLimited(clientKey)) {
    return NextResponse.json(
      {
        error:
          "Too many callback requests from this device. Please wait a few minutes or message us on WhatsApp.",
      },
      { status: 429 }
    );
  }

  const webhookUrl = process.env.CALLBACK_WEBHOOK_URL?.trim();
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CALLBACK_TO_EMAIL?.trim();
  const fromEmail = process.env.CALLBACK_FROM_EMAIL?.trim() || "R2R Website <noreply@r2rssb.com>";

  const submission = {
    name: parsed.data.name,
    phone: parsed.data.phone,
    ssbStage: parsed.data.ssbStage,
    programme: parsed.data.programme || "Not specified",
    message: parsed.data.message || "",
    submittedAt: new Date().toISOString(),
    source: "r2r-homepage-callback",
  };

  if (!webhookUrl && !(resendApiKey && toEmail)) {
    const isDev = process.env.NODE_ENV !== "production";
    return NextResponse.json(
      {
        error: isDev
          ? "No callback destination is configured (set CALLBACK_WEBHOOK_URL or RESEND_API_KEY + CALLBACK_TO_EMAIL in .env.local)."
          : "Callback requests are temporarily unavailable. Please reach us directly on WhatsApp or call +91 74840 58164.",
        code: "DESTINATION_NOT_CONFIGURED",
      },
      { status: 503 }
    );
  }

  try {
    if (webhookUrl) {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submission),
      });
      if (!res.ok) {
        throw new Error(`Webhook responded with ${res.status}`);
      }
    }

    if (resendApiKey && toEmail) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          subject: `R2R Callback Request: ${submission.name} (${submission.ssbStage})`,
          text: [
            `Name: ${submission.name}`,
            `Mobile: +91 ${submission.phone}`,
            `SSB Stage: ${submission.ssbStage}`,
            `Programme of interest: ${submission.programme}`,
            `Message: ${submission.message || "—"}`,
            `Submitted at: ${submission.submittedAt}`,
          ].join("\n"),
        }),
      });
      if (!res.ok) {
        throw new Error(`Resend responded with ${res.status}`);
      }
    }

    return NextResponse.json({
      ok: true,
      message: "Thanks — our team will call you back shortly.",
    });
  } catch (err) {
    console.error("Callback submission failed:", err);
    return NextResponse.json(
      {
        error:
          "We could not submit your callback request right now. Please message us directly on WhatsApp or call +91 74840 58164.",
      },
      { status: 502 }
    );
  }
}
