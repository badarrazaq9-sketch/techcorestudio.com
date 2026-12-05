import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import {
  missingTableFromError,
  permissionDeniedFromError,
} from "@/lib/supabase-errors";

export const runtime = "nodejs";

/**
 * The NDA table has not been created yet (or the role has no access):
 * the signing service is down for setup, not "link invalid".
 * Public-facing, so no schema details leak — the admin dashboard
 * names the table instead.
 */
function serviceUnavailable() {
  return NextResponse.json(
    {
      error:
        "The signing service is temporarily unavailable. Please try again later or contact info@techcorestudio.com.",
    },
    { status: 503 }
  );
}

/** True when a Supabase error means the NDA table cannot be used at all. */
function isNdaTableUnavailable(error: unknown): boolean {
  return (
    missingTableFromError(error) === "website_ndas" ||
    permissionDeniedFromError(error)
  );
}

export async function GET(
  request: NextRequest,
  context: {
    params: Promise<{ token: string }>;
  }
) {
  try {
    const { token } = await context.params;

    if (!token) {
      return NextResponse.json(
        { error: "NDA token is required" },
        { status: 400 }
      );
    }

    // Find NDA by secure token
    const { data: nda, error: ndaError } = await supabase
      .from("website_ndas")
      .select(
        `
        id,
        lead_id,
        created_at,
        token,
        status,
        client_name,
        client_email,
        nda_version,
        signed_at
        `
      )
      .eq("token", token)
      .maybeSingle();

    if (ndaError) {
      console.error("NDA lookup error:", ndaError);

      if (isNdaTableUnavailable(ndaError)) {
        return serviceUnavailable();
      }

      return NextResponse.json(
        { error: "Unable to load NDA" },
        { status: 500 }
      );
    }

    if (!nda) {
      return NextResponse.json(
        { error: "NDA not found or link is invalid" },
        { status: 404 }
      );
    }

    // Get related website questionnaire
    let lead = null;

    if (nda.lead_id) {
      const { data: leadData, error: leadError } = await supabase
        .from("website_questionnaires")
        .select(
          `
          id,
          client_name,
          email,
          phone,
          business_name,
          industry,
          business_slogan,
          purpose
          `
        )
        .eq("id", nda.lead_id)
        .maybeSingle();

      if (leadError) {
        console.error("Lead lookup error:", leadError);
      }

      lead = leadData ?? null;
    }

    return NextResponse.json({
      nda: {
        id: nda.id,
        createdAt: nda.created_at,
        status: nda.status,
        clientName: nda.client_name,
        clientEmail: nda.client_email,
        ndaVersion: nda.nda_version,
        signedAt: nda.signed_at,
      },
      lead,
      company: {
        name: "TechCore Studio",
        website: "https://techcorestudio.com",
        email: "info@techcorestudio.com",
        representative: "Ryan Haster",
        title: "Sr. Business Consultant",
      },
    });
  } catch (error) {
    console.error("Public NDA API error:", error);

    if (isNdaTableUnavailable(error)) {
      return serviceUnavailable();
    }

    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}

// Sign an NDA: the client types their full name as an electronic
// signature and accepts the terms. Only a pending NDA can be signed, and
// only once — the update is conditional on status still being "pending".
// The typed name is logged server-side; the stored record is status +
// signed_at (the website_ndas table has no signer-name column).
export async function POST(
  request: NextRequest,
  context: {
    params: Promise<{ token: string }>;
  }
) {
  try {
    const { token } = await context.params;

    if (!token) {
      return NextResponse.json(
        { error: "NDA token is required" },
        { status: 400 }
      );
    }

    let body: { signature?: unknown };
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request" },
        { status: 400 }
      );
    }

    const signature =
      typeof body?.signature === "string" ? body.signature.trim() : "";

    if (!signature) {
      return NextResponse.json(
        { error: "Please type your full name to sign." },
        { status: 400 }
      );
    }

    const { data: nda, error: ndaError } = await supabase
      .from("website_ndas")
      .select("id, status, client_name")
      .eq("token", token)
      .maybeSingle();

    if (ndaError) {
      console.error("NDA lookup error:", ndaError);

      if (isNdaTableUnavailable(ndaError)) {
        return serviceUnavailable();
      }

      return NextResponse.json(
        { error: "Unable to load NDA" },
        { status: 500 }
      );
    }

    if (!nda) {
      return NextResponse.json(
        { error: "NDA not found or link is invalid" },
        { status: 404 }
      );
    }

    if (nda.status !== "pending") {
      return NextResponse.json(
        { error: "This NDA has already been signed." },
        { status: 409 }
      );
    }

    const signedAt = new Date().toISOString();

    const { error: updateError } = await supabase
      .from("website_ndas")
      .update({ status: "signed", signed_at: signedAt })
      .eq("id", nda.id)
      .eq("status", "pending");

    if (updateError) {
      console.error("NDA sign error:", updateError);

      if (isNdaTableUnavailable(updateError)) {
        return serviceUnavailable();
      }

      return NextResponse.json(
        { error: "Unable to record signature" },
        { status: 500 }
      );
    }

    console.log(
      `✅ NDA signed: id=${nda.id} client="${nda.client_name}" signature="${signature}"`
    );

    return NextResponse.json({
      success: true,
      status: "signed",
      signedAt,
    });
  } catch (error) {
    console.error("Public NDA sign error:", error);

    if (isNdaTableUnavailable(error)) {
      return serviceUnavailable();
    }

    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}