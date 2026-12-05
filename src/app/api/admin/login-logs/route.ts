// src/app/api/admin/login-logs/route.ts
// Recent admin login attempts for the "Recent logins" section of the
// admin leads page: time, email, IP, location, device, success/failed.
// Admin-only (HMAC-signed session cookie). If the admin_login_logs table
// does not exist yet (migration 002 not run), returns an empty list
// instead of an error — the section simply shows nothing.

import { NextRequest, NextResponse } from "next/server";
import { getServiceClient } from "@/lib/supabase-admin";
import { ADMIN_COOKIE, verifySessionToken } from "@/lib/admin-auth";

export const runtime = "nodejs";

const LOGS_TABLE = "admin_login_logs";
const MAX_ROWS = 20;

export async function GET(request: NextRequest) {
  const session = request.cookies.get(ADMIN_COOKIE);

  if (!(await verifySessionToken(session?.value))) {
    return NextResponse.json(
      {
        success: false,
        error: "Unauthorized",
      },
      { status: 401 }
    );
  }

  try {
    const supabase = getServiceClient();
    if (!supabase) return NextResponse.json({ success: true, logs: [] });

    const { data, error } = await supabase
      .from(LOGS_TABLE)
      .select("id, created_at, email, ip_address, location, device, success")
      .order("created_at", { ascending: false })
      .limit(MAX_ROWS);

    if (error) {
      // Table not created yet, or any other read failure: empty list,
      // the section hides itself. Detail stays in the server log.
      console.error("Login logs read failed:", error.message);
      return NextResponse.json({ success: true, logs: [] });
    }

    return NextResponse.json({ success: true, logs: data ?? [] });
  } catch (error) {
    console.error("Login logs API error:", error);
    return NextResponse.json({ success: true, logs: [] });
  }
}
