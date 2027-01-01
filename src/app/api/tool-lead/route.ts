import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { sendLeadNotification } from "@/lib/notify";
import { guardPublicApi, honeypotResponse } from "@/lib/security";
import {
  insertLeadWithSource,
  resolveSourceInfo,
} from "@/lib/source-tracking";

const ALLOWED_TOOLS = new Set([
  "AI Chatbot ROI Calculator",
  "Website Cost Calculator",
]);

function clean(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

/**
 * Saves a free-tool visitor who asked for an exact quote.
 * Goes into contact_messages, the same table the unified leads dashboard
 * already reads for TechCore Studio, with the tool name as the service and
 * the calculator inputs + result in the message. Email or phone: at least
 * one is required so the team can reply; name stays optional.
 */
export async function POST(request: NextRequest) {
  const guard = guardPublicApi(request, "tool-lead", 5);
  if (guard) return guard;

  try {
    const body = await request.json();
    const trap = honeypotResponse(body, "tool-lead", request);
    if (trap) return trap;

    const tool = clean(body.tool, 80);
    const name = clean(body.name, 120);
    const email = clean(body.email, 200);
    const phone = clean(body.phone, 40);
    const summary = clean(body.summary, 2000);

    if (!ALLOWED_TOOLS.has(tool)) {
      return NextResponse.json(
        { success: false, error: "Unknown tool." },
        { status: 400 }
      );
    }
    if (!email && !phone) {
      return NextResponse.json(
        {
          success: false,
          error: "Add an email or phone so we can send your exact quote.",
        },
        { status: 400 }
      );
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, error: "That email does not look right." },
        { status: 400 }
      );
    }

    const message = [
      `Free tool lead: ${tool}`,
      phone ? `Phone: ${phone}` : "",
      summary,
    ]
      .filter(Boolean)
      .join("\n");

    const sourceInfo = resolveSourceInfo(body, request);
    const { data: savedLead, error: databaseError } =
      await insertLeadWithSource(
        supabase,
        "contact_messages",
        {
          name: name || "Tool visitor",
          email,
          company: "",
          budget: "",
          service: tool,
          message,
        },
        sourceInfo,
        "id"
      );

    if (databaseError) {
      console.error("Tool lead save failed:", databaseError.message);
      return NextResponse.json(
        {
          success: false,
          error: "Unable to save right now. Please try again.",
        },
        { status: 500 }
      );
    }

    // Best-effort alert; never fails the save.
    await sendLeadNotification({
      type: "Contact",
      name: name || "Tool visitor",
      email: email || phone,
      service: tool,
      message,
    }).catch(() => undefined);

    return NextResponse.json({ success: true, recordId: savedLead?.id });
  } catch (error) {
    console.error("Tool lead API error:", error);
    return NextResponse.json(
      { success: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
