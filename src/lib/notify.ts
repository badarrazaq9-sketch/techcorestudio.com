// src/lib/notify.ts
// Free ntfy.sh notifications for form submissions (contact + questionnaire).
//
// Setup: the user installs the free ntfy app on their phone and subscribes
// to one secret topic, then NTFY_TOPIC is set in Vercel env vars. No
// account, no server, no webhook creation. When the var is missing or
// invalid, notifications are skipped with a console.warn (never logging
// the topic value) so a misconfigured deploy is visible in server logs.
//
// PRIVACY RULE (user, Dec 9): the ntfy message carries ONLY the brand,
// the lead type, and the time — e.g. "New lead — TechCore Studio —
// Contact form — 21:05". NEVER put a name, email, phone, service, or
// message text in an ntfy message. The full lead details go by EMAIL to
// Kelley Jackson and the seller Ryan (see the form routes).
//
// This helper must NEVER break a form submission: it never throws.
// Callers should still `await` it (best-effort) so the notification
// actually goes out before the response is sent.

export interface LeadNotificationInput {
  /** "Contact", "Questionnaire", or "Security" (bot-trap alert) */
  type: "Contact" | "Questionnaire" | "Security";
  // Accepted for call-site compatibility only. These personal fields are
  // NEVER sent to ntfy (privacy rule above) — the helper ignores them.
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  service?: string | null;
  /** Free-text message / summary; only the first lines are sent. */
  message?: string | null;
}

const BRAND = "TechCore Studio";
const NTFY_TIMEOUT_MS = 8000;

// Lead-type label as the user wants it shown in the ping.
const TYPE_LABELS: Record<string, string> = {
  Contact: "Contact form",
  Questionnaire: "Questionnaire",
  Security: "Security alert",
};

// Time in the user's local clock (Pakistan) — the phone ping reads e.g. 21:05.
function pkTime(): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Karachi",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

export async function sendLeadNotification(
  input: LeadNotificationInput
): Promise<boolean> {
  try {
    const topic = process.env.NTFY_TOPIC;

    // Not configured / invalid: warn so the skip is visible in server
    // logs instead of failing silently. Never log the topic value.
    if (!topic) {
      console.warn(
        "ntfy notification skipped: NTFY_TOPIC is not set. " +
          "Set it in the deployment environment variables to enable lead notifications."
      );
      return false;
    }
    if (!/^[A-Za-z0-9_-]+$/.test(topic)) {
      console.warn(
        "ntfy notification skipped: NTFY_TOPIC is set but invalid " +
          "(allowed characters: letters, digits, underscore, hyphen)."
      );
      return false;
    }

    const typeLabel = TYPE_LABELS[input.type] ?? input.type;
    const title =
      input.type === "Security"
        ? `Security alert — ${BRAND}`
        : `New lead — ${BRAND}`;
    const body = `${typeLabel} — ${pkTime()}`;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), NTFY_TIMEOUT_MS);
    try {
      const response = await fetch(
        `https://ntfy.sh/${encodeURIComponent(topic)}`,
        {
          method: "POST",
          headers: {
            Title: title,
            Priority: "high",
            Tags: "briefcase",
          },
          body,
          signal: controller.signal,
        }
      );

      if (!response.ok) {
        console.error(
          "ntfy notification failed:",
          response.status,
          await response.text().catch(() => "")
        );
        return false;
      }

      console.log("ntfy notification sent.");
      return true;
    } finally {
      clearTimeout(timeout);
    }
  } catch (error) {
    // Never let a notification failure break the form flow.
    console.error("ntfy notification error:", error);
    return false;
  }
}
