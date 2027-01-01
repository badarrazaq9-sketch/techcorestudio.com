"use client";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

// Topic-based pricing slider on every blog (2027-01-01). Every figure below
// is an existing package price copied from src/app/pricing/page.tsx; services
// with no published package are "Custom quote" only — no invented prices.
type Card = { name: string; price: string; note: string; href: string };

const AI: Card[] = [
  { name: "AI Agent Development", price: "Custom quote", note: "Priced by scope, integrations and guardrails. Straight quote before work starts.", href: "/services/ai-agent-development" },
  { name: "AI Chatbot Development", price: "Custom quote", note: "Scoped by training data, channels and the enquiries it must capture.", href: "/services/ai-chatbot-development" },
  { name: "AI Automation Services", price: "Custom quote", note: "Priced by the workflows and tools being connected.", href: "/services/ai-automation" },
  { name: "Custom Development — Starter System", price: "$2,999", note: "Existing Starter System package from our pricing page.", href: "/pricing" },
];
const APP: Card[] = [
  { name: "Mobile App — Basic Package", price: "$999", note: "Existing Basic Package from our pricing page.", href: "/pricing" },
  { name: "Mobile App — Standard Package", price: "$1,999", note: "Existing Standard Package from our pricing page.", href: "/pricing" },
  { name: "Mobile App — Premium Package", price: "$4,999", note: "Existing Premium Package from our pricing page.", href: "/pricing" },
  { name: "MVP Development", price: "Custom quote", note: "A focused first build, scoped to the one workflow that proves the idea.", href: "/services/mvp-development" },
];
const ECOMMERCE: Card[] = [
  { name: "Beginners Ecommerce Website", price: "$999.99", note: "Existing e-commerce package from our pricing page.", href: "/pricing" },
  { name: "Professional Ecommerce Website", price: "$1,199.99", note: "Existing e-commerce package from our pricing page.", href: "/pricing" },
  { name: "Corporate Ecommerce Website", price: "$1,449.99", note: "Existing e-commerce package from our pricing page.", href: "/pricing" },
  { name: "Mobile App — Starter E-Commerce Package", price: "$2,999", note: "Existing app package from our pricing page.", href: "/pricing" },
];
const SEO: Card[] = [
  { name: "Local Starter SEO", price: "$399", note: "Existing SEO package from our pricing page.", href: "/pricing" },
  { name: "Local Growth SEO", price: "$699", note: "Existing SEO package from our pricing page.", href: "/pricing" },
  { name: "Local Premium SEO", price: "$999", note: "Existing SEO package from our pricing page.", href: "/pricing" },
  { name: "Answer Engine Optimization", price: "Custom quote", note: "AI-search visibility work scoped to your market and pages.", href: "/services/answer-engine-optimization" },
];
const CUSTOM: Card[] = [
  { name: "Custom Development — Starter System", price: "$2,999", note: "Existing Starter System package from our pricing page.", href: "/pricing" },
  { name: "Custom Development — Business Platform", price: "$5,999", note: "Existing Business Platform package from our pricing page.", href: "/pricing" },
  { name: "Advanced / SaaS Platform", price: "$9,999", note: "Existing Advanced / SaaS Platform package from our pricing page.", href: "/pricing" },
  { name: "Enterprise Software Development", price: "Custom quote", note: "Dedicated product team for larger platforms and systems, scoped for your requirements.", href: "/services/enterprise-software-development" },
  { name: "Custom CRM Development", price: "Custom quote", note: "Built around your sales process, not a fixed package.", href: "/services/custom-crm-development" },
];

function cardsFor(slug: string): Card[] {
  if (/ecommerce/.test(slug)) return ECOMMERCE;
  if (/answer-engine|generative-engine|chatgpt|seo/.test(slug)) return SEO;
  if (/ai-|chatbot|automation|voice-agent|customer-service-agent/.test(slug)) return AI;
  if (/app|flutter|react-native|progressive-web/.test(slug)) return APP;
  return CUSTOM;
}

export default function BlogPricingSlider({ slug }: { slug: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const cards = cardsFor(slug);
  const scroll = (d: number) => ref.current?.scrollBy({ left: d * 340, behavior: "smooth" });
  return (
    <section aria-label="Pricing" className="mt-14">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="mb-1 text-xs font-bold uppercase tracking-[0.2em] text-[#06b6d4]">Pricing</p>
          <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
            What this can cost with TechCore Studio
          </h2>
        </div>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous pricing" onClick={() => scroll(-1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white transition-colors hover:border-[#5d67f2]/60 hover:text-[#7b85ff]"><ChevronLeft size={20} /></button>
          <button type="button" aria-label="Next pricing" onClick={() => scroll(1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white transition-colors hover:border-[#5d67f2]/60 hover:text-[#7b85ff]"><ChevronRight size={20} /></button>
        </div>
      </div>
      <div ref={ref} className="flex snap-x snap-mandatory items-stretch gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {cards.map((c) => (
          <article key={c.name} className="flex w-[85%] shrink-0 snap-start flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-[#5d67f2]/60 hover:bg-white/[0.05] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
            <h3 className="mb-2 font-bold text-white">{c.name}</h3>
            <p className="mb-3 text-3xl font-bold tracking-tight">
              <span className="gradient-text">{c.price}</span>
            </p>
            <p className="mb-5 min-h-[4.5rem] text-sm leading-relaxed text-gray-400">{c.note}</p>
            <Link href={c.href} className="mt-auto inline-flex items-center gap-2 font-semibold text-[#7b85ff] hover:underline">
              See details <ArrowRight size={16} />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
