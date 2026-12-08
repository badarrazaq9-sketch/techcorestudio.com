
import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import {
  getService,
  serviceLabel,
} from "@/lib/questionnaire-services";

// Admin notification recipient
const ADMIN_NOTIFY_EMAIL = "kelleyjackson004@gmail.com";

/*
 * True when Supabase says a column in the insert does not exist
 * (table predates migration 001, or PostgREST schema cache is stale).
 * The insert is then retried without the new columns.
 */
function isMissingColumnError(error: {
  code?: string;
  message?: string;
}): boolean {
  if (error.code === "42703" || error.code === "PGRST204") {
    return true;
  }

  const message = error.message || "";

  return (
    message.includes("Could not find the 'service' column") ||
    message.includes('column "service" does not exist') ||
    message.includes('column "service_details" does not exist')
  );
}

export async function POST(req: Request) {
  console.log("");
  console.log("========================================");
  console.log("🚀 /api/send - New questionnaire request");
  console.log("========================================");

  try {
    // ----------------------------------------
    // READ REQUEST
    // ----------------------------------------

    console.log("📥 Reading questionnaire data...");

    const data = await req.json();

    console.log("👤 Client:", data.clientName);
    console.log("📧 Email:", data.email);

    // ----------------------------------------
    // BASIC VALIDATION
    // ----------------------------------------

    if (!data.clientName || !data.email) {
      return NextResponse.json(
        {
          success: false,
          error: "Client name and email are required.",
        },
        { status: 400 }
      );
    }

    // ----------------------------------------
    // SAVE QUESTIONNAIRE TO SUPABASE
    // ----------------------------------------

    const questionnaire = {
      client_name: data.clientName || null,
      email: data.email || null,
      phone: data.phone || null,

      industry: data.industry || null,

      business_name: data.businessName || null,
      business_slogan: data.businessSlogan || null,

      logo_choice: data.logoChoice || null,

      has_website: data.hasWebsite || null,
      existing_website_url: data.existingWebsiteUrl || null,

      purpose: data.purpose || null,

      color_preferences: data.colorPreferences || null,

      competitors: data.competitors || null,

      payment_integration: data.paymentIntegration || null,

      specific_requirements:
        data.specificRequirements || null,

      content_pages: data.contentPages || null,

      other_suggestions:
        data.otherSuggestions || null,

      has_domain: data.hasDomain || null,

      domain_provider:
        data.domainProvider || null,

      domain_username:
        data.domainUsername || null,

      has_hosting:
        data.hasHosting || null,

      hosting_provider:
        data.hostingProvider || null,

      hosting_username:
        data.hostingUsername || null,

      notes: data.notes || null,
    };

    console.log("💾 Saving questionnaire to Supabase...");

    // ----------------------------------------
    // SERVICE (migration 001)
    // ----------------------------------------
    // Which service the client asked for, plus the per-service
    // answers. These columns only exist after migration 001
    // (supabase/migrations/001_add_service_to_website_questionnaires.sql)
    // is run. If they are missing, the insert below is retried
    // without them and the service info is kept in notes instead,
    // so the submission is never lost.
    const service =
      typeof data.service === "string" &&
      data.service.trim() !== ""
        ? data.service.trim()
        : "website";

    const serviceDetails: Record<string, string> = {};
    const rawDetails =
      data.serviceDetails &&
      typeof data.serviceDetails === "object"
        ? data.serviceDetails
        : {};

    for (const [key, value] of Object.entries(rawDetails)) {
      if (
        value !== undefined &&
        value !== null &&
        String(value).trim() !== ""
      ) {
        serviceDetails[key] = String(value);
      }
    }

    const serviceDetailsJson =
      Object.keys(serviceDetails).length > 0
        ? JSON.stringify(serviceDetails)
        : null;

    const serviceDetailLines = getService(service).questions
      .filter((q) => serviceDetails[q.key])
      .map((q) => `${q.label}: ${serviceDetails[q.key]}`);

    let savedRecord: { id: number } | null = null;
    let supabaseError: { code?: string; message?: string } | null =
      null;

    const insertResult = await supabase
      .from("website_questionnaires")
      .insert({
        ...questionnaire,
        service,
        service_details: serviceDetailsJson,
      })
      .select("id, created_at")
      .single();

    savedRecord = insertResult.data;
    supabaseError = insertResult.error;

    if (supabaseError && isMissingColumnError(supabaseError)) {
      console.error(
        "⚠️ Service columns missing (migration 001 not run yet) — retrying without them."
      );

      const fallbackNotes = [
        data.notes || "",
        `Service: ${serviceLabel(service)}`,
        ...serviceDetailLines,
      ]
        .filter(Boolean)
        .join("\n");

      const retryResult = await supabase
        .from("website_questionnaires")
        .insert({
          ...questionnaire,
          notes: fallbackNotes || null,
        })
        .select("id, created_at")
        .single();

      savedRecord = retryResult.data;
      supabaseError = retryResult.error;
    }

    if (supabaseError) {
      console.error("❌ SUPABASE INSERT FAILED");
      console.error("Code:", supabaseError.code);
      console.error("Message:", supabaseError.message);

      return NextResponse.json(
        {
          success: false,
          databaseSaved: false,
          emailSent: false,
          step: "supabase",
          error: "Could not save your questionnaire. Please try again.",
        },
        { status: 500 }
      );
    }

    console.log("✅ Supabase record saved!");
    console.log("🆔 Record ID:", savedRecord?.id);

    if (!savedRecord) {
      // Unreachable in practice — a successful insert always
      // returns the row — but never let a missing record slip
      // through as a success.
      return NextResponse.json(
        {
          success: false,
          databaseSaved: false,
          emailSent: false,
          step: "supabase",
          error: "Could not save your questionnaire. Please try again.",
        },
        { status: 500 }
      );
    }

    // ----------------------------------------
    // EMAIL NOTIFICATION
    // ----------------------------------------

    const smtpEmail = process.env.SMTP_EMAIL;
    const smtpPassword = process.env.SMTP_PASSWORD;

    if (!smtpEmail || !smtpPassword) {
      console.error("⚠️ SMTP credentials are missing.");

      // Database is already saved, so do not lose the submission.
      return NextResponse.json({
        success: true,
        databaseSaved: true,
        emailSent: false,
        recordId: savedRecord.id,
        message: "Questionnaire saved successfully. Email notification is unavailable.",
      });
    }

    try {
      console.log("📧 Creating Gmail transporter...");

      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: smtpEmail,
          pass: smtpPassword,
        },
      });

      await transporter.verify();

      console.log("✅ Gmail connection verified.");

      // ----------------------------------------
      // EMAIL CONTENT
      // ----------------------------------------

      const emailText = `
NEW WEBSITE WORKBOOK SUBMISSION
================================

Client Information
------------------
Name: ${data.clientName || ""}
Email: ${data.email || ""}
Phone: ${data.phone || ""}
Industry: ${data.industry || ""}

Business Information
--------------------
Business Name: ${data.businessName || ""}
Business Slogan: ${data.businessSlogan || ""}

Service Requested
-----------------
${serviceLabel(service)}
${serviceDetailLines.join("\n")}

Logo
----
Logo Choice: ${data.logoChoice || ""}

Website
-------
Has Website: ${data.hasWebsite || ""}
Existing Website:
${data.existingWebsiteUrl || ""}

Website Purpose
---------------
${data.purpose || ""}

Colors
------
${data.colorPreferences || ""}

Competitors
-----------
${data.competitors || ""}

Payment Integration
-------------------
${data.paymentIntegration || ""}

Specific Requirements
---------------------
${data.specificRequirements || ""}

Content Pages
-------------
${data.contentPages || ""}

Other Suggestions
-----------------
${data.otherSuggestions || ""}

Domain
------
Has Domain: ${data.hasDomain || ""}
Domain Provider: ${data.domainProvider || ""}
Domain Username: ${data.domainUsername || ""}

Hosting
-------
Has Hosting: ${data.hasHosting || ""}
Hosting Provider: ${data.hostingProvider || ""}
Hosting Username: ${data.hostingUsername || ""}

Notes
-----
${data.notes || ""}

--------------------------------
DATABASE STATUS: Successfully saved to Supabase
Record ID: ${savedRecord.id}

SECURITY NOTE:
Domain and hosting passwords are intentionally NOT included in this email.
--------------------------------
`;

      console.log("📤 Sending email notification...");

      await transporter.sendMail({
        from: smtpEmail,
        to: ADMIN_NOTIFY_EMAIL,
        subject: `New Website Workbook - ${data.clientName}`,
        text: emailText,
        replyTo: data.email,
      });

      console.log("✅ Email notification sent.");

      // ----------------------------------------
      // SUCCESS RESPONSE
      // ----------------------------------------

      return NextResponse.json({
        success: true,
        databaseSaved: true,
        emailSent: true,
        recordId: savedRecord.id,
        message: "Questionnaire submitted successfully.",
      });

    } catch (emailError: any) {
      console.error("⚠️ EMAIL NOTIFICATION FAILED");
      console.error("Message:", emailError?.message);

      // Database submission is safe.
      // Email failure must not erase or invalidate saved data.

      return NextResponse.json({
        success: true,
        databaseSaved: true,
        emailSent: false,
        recordId: savedRecord.id,
        message: "Questionnaire saved successfully. Email notification could not be sent.",
      });
    }

  } catch (error: any) {
    console.error("========================================");
    console.error("❌ API ERROR");
    console.error("========================================");
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        databaseSaved: false,
        emailSent: false,
        error: error?.message || "Unknown server error",
      },
      { status: 500 }
    );
  }
}
