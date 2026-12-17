
import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { sendLeadNotification } from "@/lib/notify";
import { guardPublicApi, honeypotResponse } from "@/lib/security";
import {
  insertLeadWithSource,
  resolveSourceInfo,
} from "@/lib/source-tracking";

// Admin notification recipients (user rule, Dec 9): the full lead
// details go to Kelley Jackson AND the seller Ryan.
const ADMIN_NOTIFY_EMAIL = "kelleyjackson004@gmail.com";
const SELLER_NOTIFY_EMAIL = "ryan@dezignloop.com";

export async function POST(req: Request) {
  const guard = guardPublicApi(req, "questionnaire", 5);
  if (guard) return guard;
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

    const trap = honeypotResponse(data, "questionnaire", req);
    if (trap) return trap;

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

    // Source tracking (UTM + referrer, classified): frontend fields win,
    // Referer header fills the landing page + UTM when they are absent.
    // The insert retries without the source fields when the columns do
    // not exist yet (migration 003 not run) — the lead is still saved.
    const sourceInfo = resolveSourceInfo(data, req);
    const { data: savedRecord, error: supabaseError } =
      await insertLeadWithSource(
        supabase,
        "website_questionnaires",
        questionnaire,
        sourceInfo,
        "id, created_at"
      );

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

    // Best-effort ntfy notification. It never throws and never
    // fails the submission; it is sent on every successful save,
    // including when the email notification below cannot be sent.
    const notifyLead = () =>
      sendLeadNotification({
        type: "Questionnaire",
        name: data.clientName,
        email: data.email,
        phone: data.phone || undefined,
        service: data.industry || undefined,
        message: [data.purpose, data.specificRequirements]
          .filter(Boolean)
          .join("\n"),
      });

    // ----------------------------------------
    // EMAIL NOTIFICATION
    // ----------------------------------------

    const smtpEmail = process.env.SMTP_EMAIL;
    const smtpPassword = process.env.SMTP_PASSWORD;

    if (!smtpEmail || !smtpPassword) {
      console.error("⚠️ SMTP credentials are missing.");

      await notifyLead();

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
        to: [ADMIN_NOTIFY_EMAIL, SELLER_NOTIFY_EMAIL],
        subject: `New Website Workbook - ${data.clientName}`,
        text: emailText,
        replyTo: data.email,
      });

      console.log("✅ Email notification sent.");

      await notifyLead();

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

      await notifyLead();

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
