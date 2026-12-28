"use client";

// src/components/ClickHook.tsx
// Invisible high-intent click tracker. Listens for clicks on WhatsApp,
// call, email, pricing, contact, questionnaire, chat and quote CTAs and
// beacons them to /api/click-hook, which stores them in visitor_clicks
// for the dashboard. Also sends one page_view per path per session
// (mount + pathname change) for journey / drop-off analysis.
// Renders nothing and never blocks the click.
// Privacy: for tel/mailto/WhatsApp only the scheme word is sent, never
// the actual number or email address; targets are paths only.

import { useEffect } from "react";
import { usePathname } from "next/navigation";

type ClickType =
  | "whatsapp"
  | "call"
  | "email"
  | "pricing"
  | "contact"
  | "questionnaire"
  | "chat"
  | "quote"
  | "page_view";

const QUOTE_TEXT =
  /get a quote|free quote|start your project|start a project|get started|book a|book free|book now|book consultation/i;
const CHAT_TEXT = /live chat|chat with us|chat now|start chat/i;

function sessionId(): string {
  try {
    let id = sessionStorage.getItem("click-hook-session");
    if (!id) {
      id =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
      sessionStorage.setItem("click-hook-session", id);
    }
    return id;
  } catch {
    return "";
  }
}

function referrer(): string {
  try {
    if (!document.referrer) return "";
    const url = new URL(document.referrer);
    return `${url.origin}${url.pathname}`.slice(0, 200);
  } catch {
    return "";
  }
}

function send(payload: Record<string, string>): void {
  try {
    const body = JSON.stringify(payload);
    if (navigator.sendBeacon) {
      const sent = navigator.sendBeacon(
        "/api/click-hook",
        new Blob([body], { type: "application/json" })
      );
      if (sent) return;
    }
    void fetch("/api/click-hook", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    }).catch(() => undefined);
  } catch {
    // Tracking must never break the visitor's click or navigation.
  }
}

function classify(
  el: HTMLElement,
  href: string,
  label: string
): { clickType: ClickType; target: string } | null {
  const lowerHref = href.toLowerCase();

  if (
    lowerHref.includes("wa.me/") ||
    lowerHref.includes("api.whatsapp.com") ||
    lowerHref.includes("whatsapp.com/send")
  ) {
    return { clickType: "whatsapp", target: "whatsapp" };
  }
  if (lowerHref.startsWith("tel:")) return { clickType: "call", target: "tel" };
  if (lowerHref.startsWith("mailto:"))
    return { clickType: "email", target: "mailto" };

  let path = "";
  if (href) {
    try {
      path = new URL(href, window.location.href).pathname;
    } catch {
      path = "";
    }
  }
  const lowerPath = path.toLowerCase();

  if (lowerPath.includes("questionnaire"))
    return { clickType: "questionnaire", target: path };
  if (lowerPath === "/pricing" || lowerPath.startsWith("/pricing/"))
    return { clickType: "pricing", target: path };
  if (lowerPath === "/contact" || lowerPath.startsWith("/contact/"))
    return { clickType: "contact", target: path };

  const marker = `${el.getAttribute("aria-label") || ""} ${el.getAttribute("title") || ""} ${el.id || ""} ${typeof el.className === "string" ? el.className : ""}`;
  if (
    CHAT_TEXT.test(label) ||
    /\bchat\b/i.test(marker) ||
    lowerPath === "/chat" ||
    lowerPath.endsWith("/chat")
  ) {
    return { clickType: "chat", target: path || "chat" };
  }

  if (QUOTE_TEXT.test(label)) return { clickType: "quote", target: path };

  return null;
}

export default function ClickHook() {
  const pathname = usePathname();

  // One page_view per path per session, on mount and pathname change.
  useEffect(() => {
    if (!pathname) return;
    const timer = window.setTimeout(() => {
      try {
        const pagePath = pathname.slice(0, 200);
        let viewed: string[] = [];
        try {
          viewed = JSON.parse(
            sessionStorage.getItem("click-hook-viewed") || "[]"
          ) as string[];
        } catch {
          viewed = [];
        }
        if (viewed.includes(pagePath)) return;
        viewed.push(pagePath);
        try {
          sessionStorage.setItem(
            "click-hook-viewed",
            JSON.stringify(viewed.slice(-100))
          );
        } catch {
          // Session storage unavailable; still send this view once.
        }
        send({
          click_type: "page_view",
          label: document.title.replace(/\s+/g, " ").trim().slice(0, 80),
          page_path: pagePath,
          target: pagePath,
          referrer: referrer(),
          session_id: sessionId(),
        });
      } catch {
        // Tracking must never break navigation.
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    let lastKey = "";
    let lastAt = 0;

    const onClick = (event: MouseEvent) => {
      try {
        const origin = event.target as HTMLElement | null;
        const el = origin?.closest?.(
          "a, button, [role='button']"
        ) as HTMLElement | null;
        if (!el) return;

        const href = el.getAttribute("href") || "";
        const label = (
          el.getAttribute("aria-label") ||
          el.textContent ||
          el.getAttribute("title") ||
          ""
        )
          .replace(/\s+/g, " ")
          .trim()
          .slice(0, 80);

        const hit = classify(el, href, label);
        if (!hit) return;

        const key = `${hit.clickType}|${hit.target}|${label}`;
        const now = Date.now();
        if (key === lastKey && now - lastAt < 2000) return;
        lastKey = key;
        lastAt = now;

        send({
          click_type: hit.clickType,
          label,
          page_path: window.location.pathname.slice(0, 200),
          target: hit.target.slice(0, 200),
          referrer: referrer(),
          session_id: sessionId(),
        });
      } catch {
        // Tracking must never break the visitor's click.
      }
    };

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
