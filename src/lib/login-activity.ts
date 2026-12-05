// src/lib/login-activity.ts
// Login-info logging: on every admin login attempt (success AND failure)
// record the IP address, the location resolved from that IP (city +
// country, best effort), and the device name parsed from the user-agent
// (browser + OS in plain words, e.g. "Chrome on Windows").
//
// Stored in the admin_login_logs table (see
// supabase/migrations/002_add_admin_login_attempts_and_logs.sql) and
// shown in the admin as "Recent logins". If the table is missing, the
// database is unreachable, or the location lookup fails, logging is
// skipped silently — it NEVER breaks login. Only the attempted email is
// stored; passwords and session tokens are never logged or stored.

import { getServiceClient } from "@/lib/supabase-admin";

const LOGS_TABLE = "admin_login_logs";

/** Best-effort client IP behind Vercel's proxy (first entry wins). */
export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function parseBrowser(userAgent: string): string | null {
  if (/Edg\//i.test(userAgent)) return "Edge";
  if (/OPR\//i.test(userAgent) || /Opera/i.test(userAgent)) return "Opera";
  if (/SamsungBrowser\//i.test(userAgent)) return "Samsung Internet";
  if (/Chrome\//i.test(userAgent)) return "Chrome";
  if (/Firefox\//i.test(userAgent)) return "Firefox";
  if (/Safari\//i.test(userAgent) && /Version\//i.test(userAgent))
    return "Safari";
  return null;
}

function parseOs(userAgent: string): string | null {
  if (/iPhone/i.test(userAgent)) return "iPhone";
  if (/iPad/i.test(userAgent)) return "iPad";
  if (/Android/i.test(userAgent)) return "Android";
  if (/Windows NT/i.test(userAgent)) return "Windows";
  if (/Mac OS X/i.test(userAgent)) return "Mac";
  if (/CrOS/i.test(userAgent)) return "ChromeOS";
  if (/Linux/i.test(userAgent)) return "Linux";
  return null;
}

/**
 * "Chrome on Windows", "Safari on iPhone" — plain words, no raw
 * user-agent string stored (it is long and noisy).
 */
export function parseDevice(userAgent: string | null | undefined): string {
  if (!userAgent) return "Unknown device";
  const browser = parseBrowser(userAgent);
  const os = parseOs(userAgent);
  if (browser && os) return `${browser} on ${os}`;
  if (browser) return browser;
  if (os) return os;
  return "Unknown device";
}

function isPublicIp(ip: string): boolean {
  if (ip === "unknown") return false;
  if (ip === "::1" || ip === "127.0.0.1") return false;
  if (/^10\./.test(ip)) return false;
  if (/^192\.168\./.test(ip)) return false;
  if (/^172\.(1[6-9]|2[0-9]|3[0-1])\./.test(ip)) return false;
  return true;
}

/**
 * City + country for an IP, best effort. No key needed; short timeout so
 * a slow lookup never holds up login. Returns null on any failure.
 */
export async function resolveLocation(ip: string): Promise<string | null> {
  if (!isPublicIp(ip)) return null;
  try {
    const res = await fetch(
      `https://ip-api.com/json/${encodeURIComponent(ip)}?fields=status,city,country`,
      { signal: AbortSignal.timeout(1500), cache: "no-store" }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as {
      status?: string;
      city?: string;
      country?: string;
    };
    if (data.status !== "success") return null;
    const parts = [data.city, data.country].filter(Boolean);
    return parts.length > 0 ? parts.join(", ") : null;
  } catch {
    return null;
  }
}

/**
 * Record one login attempt. Never throws — any failure (table missing,
 * database down, lookup down) is swallowed so login always proceeds.
 */
export async function recordLoginAttempt(input: {
  email: string;
  ip: string;
  userAgent: string | null | undefined;
  success: boolean;
}): Promise<void> {
  try {
    const supabase = getServiceClient();
    if (!supabase) return;

    const location = await resolveLocation(input.ip);
    const insert = supabase.from(LOGS_TABLE).insert({
      email: input.email.trim().toLowerCase(),
      ip_address: input.ip,
      location,
      device: parseDevice(input.userAgent),
      success: input.success,
    });
    // A hung database must never hang login.
    const { error } = await Promise.race([
      Promise.resolve(insert),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("log store timeout")), 2000)
      ),
    ]);
    if (error) {
      console.error("Login activity log failed:", error.message);
    }
  } catch {
    // Logging must never break login.
  }
}
