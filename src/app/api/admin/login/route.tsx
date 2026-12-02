// src/app/api/admin/login/route.tsx
// Single-admin login. Compares the submitted email + password against the
// ADMIN_EMAIL / ADMIN_PASSWORD environment variables on the server only,
// using a timing-safe comparison. On success it sets an HMAC-signed
// session cookie (see src/lib/admin-auth.ts) — never a fixed literal.
// FAILS CLOSED: when either env var is unset, every login is rejected.
import { createHash, timingSafeEqual } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  SESSION_MAX_AGE,
  createSessionToken,
  isAdminAuthConfigured,
} from "@/lib/admin-auth";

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

    // Check admin credentials (timing-safe; both checks always run)
    const emailOk = safeCompare(email, expectedEmail);
    const passwordOk = safeCompare(password, expectedPassword);
    if (!emailOk || !passwordOk) {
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
      return NextResponse.json(
        {
          success: false,
          error: "Admin login is not configured.",
        },
        { status: 500 }
      );
    }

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
