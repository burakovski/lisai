import { NextResponse } from "next/server";
import {
  contactFormVariants,
  formatContactEmailBody,
  validateContactSubmission,
  type ContactVariantId,
} from "@/lib/contact-form";
import { site } from "@/data/site";

const rateLimit = new Map<string, { count: number; reset: number }>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimit.get(ip);
  if (!entry || entry.reset < now) {
    rateLimit.set(ip, { count: 1, reset: now + 60 * 60 * 1000 });
    return false;
  }
  entry.count += 1;
  return entry.count > 8;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "local";

  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, message: "rate_limit" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const variant = (body as { variant?: string }).variant as ContactVariantId | undefined;
  const fields = (body as { fields?: Record<string, string> }).fields ?? {};
  const company = (body as { company?: string }).company ?? fields.company ?? "";

  if (!variant || !contactFormVariants[variant]) {
    return NextResponse.json({ ok: false, errors: { _form: "unknown_variant" } }, { status: 400 });
  }

  const payload = { ...fields, company, consent: fields.consent ?? "" };
  const validated = validateContactSubmission(variant, payload);

  if (!validated.ok) {
    return NextResponse.json({ ok: false, errors: validated.errors }, { status: 400 });
  }

  if (company.trim()) {
    return NextResponse.json({ ok: true });
  }

  const to = site.email;
  const subject = contactFormVariants[variant].emailSubject;
  const text = formatContactEmailBody(variant, payload);
  const emailOrPhone = fields.email_or_phone?.trim() ?? "";
  const replyTo =
    fields.email?.trim() ||
    (emailOrPhone && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailOrPhone) ? emailOrPhone : undefined);

  if (process.env.CONTACT_FORM_WEBHOOK_URL) {
    try {
      await fetch(process.env.CONTACT_FORM_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ to, subject, text, replyTo, variant }),
      });
    } catch {
      return NextResponse.json({ ok: false, message: "mail_failed" }, { status: 500 });
    }
    return NextResponse.json({ ok: true });
  }

  if (process.env.NODE_ENV === "development") {
    console.info("[contact-form]", { to, subject, replyTo, text });
    return NextResponse.json({ ok: true, mock: true });
  }

  return NextResponse.json({ ok: false, message: "mail_not_configured" }, { status: 503 });
}