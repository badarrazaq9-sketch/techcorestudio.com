"use client";

import { useMemo, useState } from "react";
import ToolLeadForm from "./ToolLeadForm";

const money = (value: number) =>
  value.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-white">{label}</span>
      <span className="mt-0.5 block text-xs text-gray-500">{hint}</span>
      <span className="mt-2 block">{children}</span>
    </label>
  );
}

const inputClass =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none focus:border-[#5d67f2]";

export default function ChatbotRoiCalculator() {
  const [conversations, setConversations] = useState(300);
  const [minutes, setMinutes] = useState(8);
  const [hourlyCost, setHourlyCost] = useState(25);
  const [handledPercent, setHandledPercent] = useState(40);
  const [chatbotMonthly, setChatbotMonthly] = useState(0);
  const [setupCost, setSetupCost] = useState(0);

  const result = useMemo(() => {
    const handled = (conversations * handledPercent) / 100;
    const hoursSaved = (handled * minutes) / 60;
    const moneySaved = hoursSaved * hourlyCost;
    const netMonthly = moneySaved - chatbotMonthly;
    const netYearly = netMonthly * 12 - setupCost;
    const paybackMonths =
      setupCost > 0 && netMonthly > 0 ? setupCost / netMonthly : null;
    return { handled, hoursSaved, moneySaved, netMonthly, netYearly, paybackMonths };
  }, [conversations, minutes, hourlyCost, handledPercent, chatbotMonthly, setupCost]);

  const summary = [
    "AI Chatbot ROI Calculator result",
    `Conversations per month: ${conversations}`,
    `Minutes per conversation: ${minutes}`,
    `Staff cost per hour: $${hourlyCost}`,
    `Chatbot handles: ${handledPercent}% (${Math.round(result.handled)} conversations)`,
    `Hours saved per month: ${result.hoursSaved.toFixed(1)}`,
    `Staff cost saved per month: ${money(result.moneySaved)}`,
    `Chatbot monthly cost entered: ${money(chatbotMonthly)}`,
    `Setup cost entered: ${money(setupCost)}`,
    `Net saving per month: ${money(result.netMonthly)}`,
    `Net saving first year: ${money(result.netYearly)}`,
  ].join("\n");

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="space-y-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 lg:col-span-3">
        <Field
          label="Customer conversations per month"
          hint="Chats, calls and emails your team answers every month."
        >
          <input
            type="number"
            min={0}
            className={inputClass}
            value={conversations}
            onChange={(e) => setConversations(Number(e.target.value) || 0)}
          />
        </Field>
        <Field
          label="Minutes per conversation"
          hint="Average time one conversation takes your team."
        >
          <input
            type="number"
            min={0}
            className={inputClass}
            value={minutes}
            onChange={(e) => setMinutes(Number(e.target.value) || 0)}
          />
        </Field>
        <Field
          label="Staff cost per hour (USD)"
          hint="Pay plus overhead for the person answering."
        >
          <input
            type="number"
            min={0}
            className={inputClass}
            value={hourlyCost}
            onChange={(e) => setHourlyCost(Number(e.target.value) || 0)}
          />
        </Field>
        <Field
          label={`Chatbot can handle: ${handledPercent}%`}
          hint="Common questions a chatbot answers fully. 30 to 50% is a careful starting point."
        >
          <input
            type="range"
            min={5}
            max={80}
            step={5}
            className="w-full accent-[#5d67f2]"
            value={handledPercent}
            onChange={(e) => setHandledPercent(Number(e.target.value))}
          />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Chatbot monthly cost (USD)"
            hint="Your estimate. Leave 0 if you want our quote."
          >
            <input
              type="number"
              min={0}
              className={inputClass}
              value={chatbotMonthly}
              onChange={(e) => setChatbotMonthly(Number(e.target.value) || 0)}
            />
          </Field>
          <Field
            label="One-time setup cost (USD)"
            hint="Optional. Used only for payback time."
          >
            <input
              type="number"
              min={0}
              className={inputClass}
              value={setupCost}
              onChange={(e) => setSetupCost(Number(e.target.value) || 0)}
            />
          </Field>
        </div>
      </div>

      <div className="space-y-6 lg:col-span-2">
        <div className="rounded-2xl border border-[#5d67f2]/30 bg-gradient-to-b from-[#5d67f2]/15 to-white/[0.03] p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8b9dff]">
            Your result
          </p>
          <p className="mt-3 text-4xl font-bold text-white">
            {money(result.netMonthly)}
            <span className="text-base font-medium text-gray-400"> / month net saving</span>
          </p>
          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-gray-400">Conversations handled</dt>
              <dd className="font-semibold text-white">
                {Math.round(result.handled)} / month
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-gray-400">Team hours saved</dt>
              <dd className="font-semibold text-white">
                {result.hoursSaved.toFixed(1)} hrs / month
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-gray-400">Staff cost saved</dt>
              <dd className="font-semibold text-white">
                {money(result.moneySaved)} / month
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-gray-400">Net saving, first year</dt>
              <dd className="font-semibold text-white">{money(result.netYearly)}</dd>
            </div>
            {result.paybackMonths !== null && (
              <div className="flex justify-between gap-4">
                <dt className="text-gray-400">Setup pays back in</dt>
                <dd className="font-semibold text-white">
                  {result.paybackMonths.toFixed(1)} months
                </dd>
              </div>
            )}
          </dl>
          <p className="mt-5 text-xs leading-relaxed text-gray-500">
            Estimate only, from your own numbers. It counts saved staff time,
            not extra sales from answering visitors day and night.
          </p>
        </div>
        <ToolLeadForm tool="AI Chatbot ROI Calculator" summary={summary} />
      </div>
    </div>
  );
}
