// src/app/api/admin/login/route.tsx
// Single-admin login. Compares the submitted email + password against the
// ADMIN_EMAIL / ADMIN_PASSWORD environment variables on the server only,
// using a timing-safe comparison. On success it sets an HMAC-signed
// session cookie (see src/lib/admin-auth.ts) — never a fixed literal.
// FAILS CLOSED: when either env var is unset, every login is rejected.
//
// Brute-force protection (src/lib/admin-login-rate-limit.ts): 5 failed
// attempts per IP or per email inside 15 minutes locks that key out for
// 15 minutes. Wrong credentials always return the same generic message
// (no user enumeration); only a locked-out key gets a 429.
// Every attempt — success or failure — is also logged with IP, location
// and device (src/lib/login-activity.ts); logging never breaks login.
import { createHash, timingSafeEqual } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  SESSION_MAX_AGE,
  createSessionToken,
  isAdminAuthConfigured,
} from "@/lib/admin-auth";
import {
  clearLoginAttempts,
  isLoginBlocked,
  recordLoginFailure,
} from "@/lib/admin-login-rate-limit";
import { clientIp, recordLoginAttempt } from "@/lib/login-activity";

export const runtime = "nodejs";

function digest(value: string): Buffer {
  return createHash("sha256").update(value, "utf8").digest();
}

/** Timing-safe comparison that also hides the expected value's length. */
function safeCompare(submitted: string, expected: string): boolean {
  return timingSafeEqual(digest(submitted), digest(expected));
}

export async function POST(request: NextRequest) {
  try {
    if (!isAdminAuthConfigured()) {
      console.error("❌ ADMIN_EMAIL or ADMIN_PASSWORD is missing");

      return NextResponse.json(
        {
          success: false,
          error: "Admin login is not configured.",
        },
        { status: 500 }
      );
    }

    const body = await request.json();

    const email =
      typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const password =
      typeof body?.password === "string" ? body.password : "";

    if (!email || !password) {
      return NextResponse.json(
        {
          success: false,
          error: "Email and password are required.",
        },
        { status: 400 }
      );
    }

    const expectedEmail = process.env.ADMIN_EMAIL!.trim().toLowerCase();
    const expectedPassword = process.env.ADMIN_PASSWORD!;

    const ip = clientIp(request);
    const userAgent = request.headers.get("user-agent");

    // Locked out? Answer before checking credentials, so the lockout
    // itself reveals nothing about whether the email or password is right.
    const { blocked, retryAfterSeconds } = await isLoginBlocked(ip, email);
    if (blocked) {
      await recordLoginAttempt({ email, ip, userAgent, success: false });

      return NextResponse.json(
        {
          success: false,
          error:
            "Too many failed login attempts. Please wait a few minutes and try again.",
        },
        {
          status: 429,
          headers: { "Retry-After": String(retryAfterSeconds) },
        }
      );
    }

    // Check admin credentials (timing-safe; both checks always run)
    const emailOk = safeCompare(email, expectedEmail);
    const passwordOk = safeCompare(password, expectedPassword);
    if (!emailOk || !passwordOk) {
      // Same generic error either way — no user enumeration.
      await Promise.all([
        recordLoginFailure(ip, email),
        recordLoginAttempt({ email, ip, userAgent, success: false }),
      ]);

      console.log("❌ Failed admin login attempt:", email);

      return NextResponse.json(
        {
          success: false,
          error: "Invalid email or password.",
        },
        { status: 401 }
      );
    }

    const token = await createSessionToken(expectedEmail);
    if (!token) {
      await recordLoginAttempt({ email, ip, userAgent, success: false });

      return NextResponse.json(
        {
          success: false,
          error: "Admin login is not configured.",
        },
        { status: 500 }
      );
    }

    await Promise.all([
      clearLoginAttempts(ip, email),
      recordLoginAttempt({ email, ip, userAgent, success: true }),
    ]);

    // Create secure HTTP-only login cookie (HMAC-signed session token)
    const response = NextResponse.json({
      success: true,
      message: "Login successful.",
    });

    response.cookies.set(ADMIN_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: SESSION_MAX_AGE,
    });

    console.log("✅ Admin login successful:", email);

    return response;
  } catch (error) {
    console.error("❌ Admin login error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Something went wrong. Please try again.",
      },
      { status: 500 }
    );
  }
}
