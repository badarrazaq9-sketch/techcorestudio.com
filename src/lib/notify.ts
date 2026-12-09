// src/lib/notify.ts
// Free Discord notifications for form submissions (contact + questionnaire).
//
// Setup: create a private Discord server + channel webhook on your phone
// (Server Settings → Integrations → Webhooks → New Webhook) and set
// DISCORD_WEBHOOK_URL in Vercel env vars. Discord works in Pakistan
// (Telegram is blocked there). When the var is missing, notifications are
// skipped silently.
//
// This helper must NEVER break a form submission: it never throws.
// Callers should still `await` it (best-effort) so the notification
// actually goes out before the response is sent.

export interface LeadNotificationInput {
  /** "Contact" or "Questionnaire" */
  type: "Contact" | "Questionnaire";
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  service?: string | null;
  /** Free-text message / summary; only the first lines are sent. */
  message?: string | null;
}

const BRAND = "TechCore Studio";
const DISCORD_TIMEOUT_MS = 8000;
const MAX_MESSAGE_CHARS = 1800; // Discord message content limit is 2000.

export async function sendLeadNotification(
  input: LeadNotificationInput
): Promise<boolean> {
  try {
    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;

    // Not configured: skip silently, no error, no log spam.
    if (!webhookUrl) {
      return false;
    }
    if (
      !webhookUrl.startsWith("https://discord.com/api/webhooks/") &&
      !webhookUrl.startsWith("https://discordapp.com/api/webhooks/")
    ) {
      return false;
    }

    const lines: string[] = [
      `New ${input.type} lead — ${BRAND}`,
      "",
      `Name: ${input.name || "Not provided"}`,
      `Email: ${input.email || "Not provided"}`,
      `Phone: ${input.phone || "Not provided"}`,
    ];

    if (input.service) {
      lines.push(`Service: ${input.service}`);
    }

    if (input.message) {
      const firstLines = input.message
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean)
        .slice(0, 5)
        .join("\n");
      if (firstLines) {
        lines.push("", firstLines);
      }
    }

    const text = lines.join("\n").slice(0, MAX_MESSAGE_CHARS);

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), DISCORD_TIMEOUT_MS);
    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: text }),
        signal: controller.signal,
      });

      if (!response.ok) {
        console.error(
          "Discord notification failed:",
          response.status,
          await response.text().catch(() => "")
        );
        return false;
      }

      console.log("Discord notification sent.");
      return true;
    } finally {
      clearTimeout(timeout);
    }
  } catch (error) {
    // Never let a notification failure break the form flow.
    console.error("Discord notification error:", error);
    return false;
  }
}
