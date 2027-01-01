"use client";

import { useMemo, useState } from "react";
import ToolLeadForm from "./ToolLeadForm";

const TYPES = [
  { id: "landing", label: "Landing page", points: 1 },
  { id: "business", label: "Business website", points: 2 },
  { id: "ecommerce", label: "Online store", points: 4 },
  { id: "custom", label: "Custom platform / portal", points: 6 },
] as const;

const FEATURES = [
  { id: "booking", label: "Online booking", points: 2 },
  { id: "payments", label: "Payments / checkout", points: 2 },
  { id: "blog", label: "Blog / guides", points: 1 },
  { id: "chatbot", label: "AI chatbot", points: 2 },
  { id: "crm", label: "CRM / dashboard", points: 3 },
  { id: "multilingual", label: "Multi-language", points: 2 },
  { id: "accounts", label: "Customer accounts", points: 3 },
  { id: "seo", label: "SEO setup", points: 1 },
] as const;

export default function WebsiteCostCalculator() {
  const [type, setType] = useState<(typeof TYPES)[number]["id"]>("business");
  const [pages, setPages] = useState(5);
  const [features, setFeatures] = useState<string[]>(["blog", "seo"]);

  const result = useMemo(() => {
    const typePoints = TYPES.find((t) => t.id === type)?.points ?? 2;
    const featurePoints = FEATURES.filter((f) => features.includes(f.id)).reduce(
      (sum, f) => sum + f.points,
      0
    );
    const pagePoints = pages <= 3 ? 0 : pages <= 10 ? 1 : pages <= 25 ? 2 : 4;
    const score = typePoints + featurePoints + pagePoints;
    const size = score <= 4 ? "Small" : score <= 8 ? "Medium" : "Large";
    const timeline =
      size === "Small"
        ? "About 1 to 2 weeks"
        : size === "Medium"
          ? "About 2 to 4 weeks"
          : "Planned in stages, quoted after a short call";
    return { score, size, timeline };
  }, [type, pages, features]);

  const typeLabel = TYPES.find((t) => t.id === type)?.label;
  const featureLabels = FEATURES.filter((f) => features.includes(f.id)).map(
    (f) => f.label
  );
  const summary = [
    "Website Cost Calculator result",
    `Website type: ${typeLabel}`,
    `Pages: ${pages}`,
    `Features: ${featureLabels.join(", ") || "None selected"}`,
    `Project size: ${result.size}`,
    `Timeline guide: ${result.timeline}`,
    "Starting point shown: websites from $244, exact fixed quote requested",
  ].join("\n");

  const toggle = (id: string) =>
    setFeatures((current) =>
      current.includes(id)
        ? current.filter((f) => f !== id)
        : [...current, id]
    );

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="space-y-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6 lg:col-span-3">
        <div>
          <p className="text-sm font-semibold text-white">What are you building?</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {TYPES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setType(t.id)}
                className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${
                  type === t.id
                    ? "border-[#5d67f2] bg-[#5d67f2]/15 text-white"
                    : "border-white/10 bg-white/[0.03] text-gray-300 hover:border-white/25"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <label className="block">
          <span className="text-sm font-semibold text-white">
            Pages: {pages}
          </span>
          <span className="mt-0.5 block text-xs text-gray-500">
            Home, services, about, contact and similar pages.
          </span>
          <input
            type="range"
            min={1}
            max={50}
            className="mt-3 w-full accent-[#5d67f2]"
            value={pages}
            onChange={(e) => setPages(Number(e.target.value))}
          />
        </label>
        <div>
          <p className="text-sm font-semibold text-white">Features you need</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {FEATURES.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => toggle(f.id)}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  features.includes(f.id)
                    ? "border-[#8b5cf6] bg-[#8b5cf6]/20 text-white"
                    : "border-white/10 bg-white/[0.03] text-gray-300 hover:border-white/25"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-6 lg:col-span-2">
        <div className="rounded-2xl border border-[#5d67f2]/30 bg-gradient-to-b from-[#5d67f2]/15 to-white/[0.03] p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8b9dff]">
            Your result
          </p>
          <p className="mt-3 text-4xl font-bold text-white">
            From $244
          </p>
          <p className="mt-1 text-sm text-gray-400">
            TechCore Studio websites start from $244. Your exact fixed price
            depends on the scope below, quoted free before any work starts.
          </p>
          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-gray-400">Project size</dt>
              <dd className="font-semibold text-white">{result.size}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-gray-400">Website type</dt>
              <dd className="font-semibold text-white">{typeLabel}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-gray-400">Pages</dt>
              <dd className="font-semibold text-white">{pages}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-gray-400">Timeline guide</dt>
              <dd className="text-right font-semibold text-white">
                {result.timeline}
              </dd>
            </div>
          </dl>
          <p className="mt-5 text-xs leading-relaxed text-gray-500">
            No surprise pricing: you get one fixed quote for this scope first,
            and you decide after seeing it.
          </p>
        </div>
        <ToolLeadForm tool="Website Cost Calculator" summary={summary} />
      </div>
    </div>
  );
}
