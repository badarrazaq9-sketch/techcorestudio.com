"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { collectSourceInfo } from "@/lib/source-tracking";

interface Props {
  tool: "AI Chatbot ROI Calculator" | "Website Cost Calculator";
  summary: string;
}

/**
 * Optional lead capture shown after the calculator result. The result is
 * always free and visible first; email or phone is only asked so the team
 * can send the exact quote. Saved via /api/tool-lead into contact_messages,
 * which the unified leads dashboard already reads for TechCore Studio.
 */
export default function ToolLeadForm({ tool, summary }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">(
    "idle"
  );
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!email.trim() && !phone.trim()) {
      setError("Add an email or phone so we can send your exact quote.");
      setState("error");
      return;
    }
    setState("sending");
    setError("");
    try {
      const response = await fetch("/api/tool-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tool,
          name,
          email,
          phone,
          summary,
          company_website: honeypot,
          ...collectSourceInfo(),
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.success === false) {
        throw new Error(data.error || "Could not save. Please try again.");
      }
      setState("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save.");
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-6 text-center">
        <CheckCircle2 className="mx-auto mb-3 text-emerald-300" size={32} />
        <p className="font-semibold text-white">Saved. Thank you.</p>
        <p className="mt-1 text-sm text-gray-300">
          Our team will send your exact quote using the details you gave.
        </p>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder:text-gray-500 outline-none focus:border-[#5d67f2]";

  return (
    <form
      onSubmit={submit}
      className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
    >
      <h3 className="text-xl font-bold text-white">
        Want the exact quote for this result?
      </h3>
      <p className="mt-1 text-sm text-gray-400">
        Free, no obligation. Leave an email or phone and we will send the
        exact price for your numbers above.
      </p>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <input
          className={inputClass}
          placeholder="Your name (optional)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
        />
        <input
          className={inputClass}
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
        />
        <input
          className={inputClass}
          placeholder="Phone / WhatsApp"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          autoComplete="tel"
        />
      </div>
      {/* Honeypot: hidden from people, bots fill it and get dropped. */}
      <input
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
      />
      {state === "error" && (
        <p className="mt-3 text-sm text-red-300">{error}</p>
      )}
      <button
        type="submit"
        disabled={state === "sending"}
        className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#5d67f2] to-[#8b5cf6] px-7 py-3 font-semibold text-white transition hover:from-[#4f57d9] hover:to-[#7c4ce6] disabled:opacity-60"
      >
        {state === "sending" ? "Saving..." : "Send My Exact Quote"}
        <Send size={16} />
      </button>
      <p className="mt-3 text-xs text-gray-500">
        Your details are only used to reply to this request.
      </p>
    </form>
  );
}
