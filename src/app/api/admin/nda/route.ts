import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import crypto from "crypto";

import { supabase } from "@/lib/supabase";
import { ADMIN_COOKIE, verifySessionToken } from "@/lib/admin-auth";
import {
  missingTableFromError,
  permissionDeniedFromError,
} from "@/lib/supabase-errors";

/** Admin-only guidance: the schema SQL creates this table. */
function tableSetupError(table: string): string {
  return `The ${table} table is not set up yet in the TechCore Supabase project — create it in the Supabase SQL Editor.`;
}

/** Admin-only guidance: the table exists but the role has no access. */
function tablePermissionError(table: string): string {
  return `The database role has no permission on the ${table} table — run the GRANT statements in supabase/migrations/002_add_admin_login_attempts_and_logs.sql in the Supabase SQL Editor.`;
}

/**
 * Exact setup cause for a Supabase error, or null when it is an ordinary
 * failure. Each database step reports its own table, so a failure in the
 * lead lookup is never blamed on the NDA table (or vice versa).
 */
function setupErrorFor(error: unknown): string | null {
  const missing = missingTableFromError(error);
  if (missing) return tableSetupError(missing);
  if (permissionDeniedFromError(error)) {
    const message =
      error && typeof error === "object" && "message" in error
        ? String((error as { message: unknown }).message)
        : "";
    const match = /for table ([A-Za-z0-9_]+)/.exec(message);
    return tablePermissionError(match ? match[1] : "website_ndas");
  }
  return null;
}

export async function POST(request: Request) {
  try {
    // ========================================
    // 1. CHECK ADMIN LOGIN
    // ========================================

    const cookieStore = await cookies();
    const session = cookieStore.get(ADMIN_COOKIE);

    if (!(await verifySessionToken(session?.value))) {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized",
        },
        { status: 401 }
      );
    }

    // ========================================
    // 2. READ REQUEST
    // ========================================

    const body = await request.json();

    const leadId = Number(body.leadId);

    if (!Number.isInteger(leadId) || leadId <= 0) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid lead ID.",
        },
        { status: 400 }
      );
    }

    console.log("");
    console.log("========================================");
    console.log("📝 Creating NDA");
    console.log("🆔 Lead ID:", leadId);
    console.log("========================================");

    // ========================================
    // 3. FIND QUESTIONNAIRE LEAD
    // ========================================

    const { data: lead, error: leadError } = await supabase
      .from("website_questionnaires")
      .select(
        "id, client_name, email, business_name"
      )
      .eq("id", leadId)
      .single();

    if (leadError) {
      console.error(
        "❌ Failed to find lead:",
        leadError
      );

      return NextResponse.json(
        {
          success: false,
          error:
            setupErrorFor(leadError) ?? "Failed to find questionnaire lead.",
        },
        { status: 500 }
      );
    }

    if (!lead) {
      return NextResponse.json(
        {
          success: false,
          error: "Questionnaire lead not found.",
        },
        { status: 404 }
      );
    }

    console.log("✅ Lead found");
    console.log("👤 Client:", lead.client_name);
    console.log("📧 Email:", lead.email);

    // ========================================
    // 4. CHECK FOR EXISTING PENDING NDA
    // ========================================

    const { data: existingNda, error: existingError } =
      await supabase
        .from("website_ndas")
        .select(
          "id, token, status, client_name, client_email, nda_version"
        )
        .eq("lead_id", leadId)
        .eq("status", "pending")
        .maybeSingle();

    if (existingError) {
      console.error(
        "❌ Failed checking existing NDA:",
        existingError
      );

      return NextResponse.json(
        {
          success: false,
          error:
            setupErrorFor(existingError) ?? "Failed to check existing NDA.",
        },
        { status: 500 }
      );
    }

    // If there is already a pending NDA,
    // return the existing link instead of creating duplicates.
    if (existingNda) {
      const origin = new URL(request.url).origin;

      const clientUrl =
        `${origin}/nda/${existingNda.token}`;

      console.log("ℹ️ Existing pending NDA found.");
      console.log("🆔 NDA ID:", existingNda.id);

      return NextResponse.json({
        success: true,
        message: "Existing pending NDA returned.",
        nda: {
          id: existingNda.id,
          leadId,
          status: existingNda.status,
          clientName: existingNda.client_name,
          clientEmail: existingNda.client_email,
          ndaVersion: existingNda.nda_version,
          clientUrl,
        },
      });
    }

    // ========================================
    // 5. GENERATE SECURE TOKEN
    // ========================================

    const token = crypto.randomBytes(32).toString("hex");

    console.log("🔐 Secure NDA token generated.");

    // ========================================
    // 6. CREATE NDA
    // ========================================

    const { data: nda, error: ndaError } =
      await supabase
        .from("website_ndas")
        .insert({
          lead_id: leadId,
          token,
          status: "pending",
          client_name: lead.client_name || null,
          client_email: lead.email || null,
          nda_version: "1.0",
        })
        .select(
          "id, lead_id, token, status, client_name, client_email, nda_version, created_at"
        )
        .single();

    if (ndaError) {
      console.error(
        "❌ Failed to create NDA:",
        ndaError
      );

      return NextResponse.json(
        {
          success: false,
          error: setupErrorFor(ndaError) ?? "Failed to create NDA.",
        },
        { status: 500 }
      );
    }

    // ========================================
    // 7. CREATE CLIENT URL
    // ========================================

    const origin = new URL(request.url).origin;

    const clientUrl = `${origin}/nda/${token}`;

    console.log("✅ NDA created successfully.");
    console.log("🆔 NDA ID:", nda.id);
    console.log("🔗 Client URL:", clientUrl);

    // ========================================
    // 8. RETURN RESULT
    // ========================================

    return NextResponse.json({
      success: true,
      message: "NDA created successfully.",
      nda: {
        id: nda.id,
        leadId: nda.lead_id,
        status: nda.status,
        clientName: nda.client_name,
        clientEmail: nda.client_email,
        ndaVersion: nda.nda_version,
        createdAt: nda.created_at,
        clientUrl,
      },
    });
  } catch (error) {
    // Log the detail server-side; the client gets a safe generic message.
    console.error(
      "❌ NDA API error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        error: "Failed to create the NDA signing link. Please try again.",
      },
      { status: 500 }
    );
  }
}