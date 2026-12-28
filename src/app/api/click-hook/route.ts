// src/app/api/click-hook/route.ts
// Receives high-intent visitor clicks from src/components/ClickHook.tsx
// and stores them in the visitor_clicks table (brand fixed to
// "TechCore Studio") for the dashboard. Service-role insert via
// getServiceClient(). A database failure returns 200 { ok: false } so
// the visitor is never blocked or shown an error.

import { NextRequest, NextResponse } from "next/server";
import { getServiceClient } from "@/lib/supabase-admin";
import {
  clientIp,
  isAllowedOrigin,
  payloadTooLarge,
  rateLimit,
} from "@/lib/security";

const ALLOWED_CLICK_TYPES = new Set([
  "whatsapp",
  "call",
  "email",
  "pricing",
  "contact",
  "questionnaire",
  "chat",
  "quote",
  "page_view",
]);

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);
}

function cleanPath(value: unknown, max: number): string {
  const raw = clean(value, max).split(/[?#]/)[0];
  return raw.startsWith("/") ? raw : "";
}

function cleanTarget(value: unknown): string {
  const raw = clean(value, 200);
  const lower = raw.toLowerCase();
  // Never store an actual phone number or email address.
  if (lower.startsWith("tel:") || lower === "tel") return "tel";
  if (lower.startsWith("mailto:") || lower === "mailto") return "mailto";
  if (
    lower.includes("wa.me") ||
    lower.includes("whatsapp") ||
    lower === "chat"
  ) {
    return lower === "chat" ? "chat" : "whatsapp";
  }
  return cleanPath(raw, 200);
}

function cleanReferrer(value: unknown): string {
  const raw = clean(value, 200);
  if (!raw) return "";
  try {
    const url = new URL(raw);
    return `${url.origin}${url.pathname}`.slice(0, 200);
  } catch {
    return "";
  }
}

export async function POST(request: NextRequest) {
  if (payloadTooLarge(request, 4096)) {
    return NextResponse.json({ ok: false }, { status: 413 });
  }
  if (!isAllowedOrigin(request)) {
    return NextResponse.json({ ok: false }, { status: 403 });
  }
  if (!rateLimit(request, "click-hook", 60, 60 * 1000)) {
    return NextResponse.json(
      { ok: false },
      { status: 429, headers: { "Retry-After": "60" } }
    );
  }

  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const clickType = clean(body.click_type, 32).toLowerCase();
  if (!ALLOWED_CLICK_TYPES.has(clickType)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const country = clean(request.headers.get("x-vercel-ip-country"), 8)
    .toUpperCase()
    .replace(/[^A-Z]/g, "");

  const row = {
    brand: "TechCore Studio",
    click_type: clickType,
    label: clean(body.label, 80),
    page_path: cleanPath(body.page_path, 200) || "/",
    target: cleanTarget(body.target),
    referrer: cleanReferrer(body.referrer),
    session_id: clean(body.session_id, 64).replace(/[^a-zA-Z0-9_-]/g, ""),
    country,
    ip: clientIp(request).slice(0, 64),
    user_agent: clean(request.headers.get("user-agent"), 200),
  };

  try {
    const supabase = getServiceClient();
    if (!supabase) {
      console.error("[click-hook] service client unavailable");
      return NextResponse.json({ ok: false });
    }
    const { error } = await supabase.from("visitor_clicks").insert(row);
    if (error) {
      console.error("[click-hook] insert failed:", error.message);
      return NextResponse.json({ ok: false });
    }
  } catch (error) {
    console.error(
      "[click-hook] insert failed:",
      error instanceof Error ? error.message : "unknown"
    );
    return NextResponse.json({ ok: false });
  }

  return NextResponse.json({ ok: true });
}
