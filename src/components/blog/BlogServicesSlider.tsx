"use client";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

// Services cards slider on every blog (2027-01-01). Same service list as the
// footer/services pages; the card matching the article topic comes first.
// Descriptions only — no prices or results claims here.
const SERVICES: [string, string, string, string][] = [
  ["Mobile App Development", "Apps your customers love to use", "Custom iOS and Android apps built for startups, businesses and growing digital brands.", "mobile-app-development"],
  ["Custom Development", "Tailored digital solutions", "Custom web applications and software solutions built around your unique business goals.", "custom-development"],
  ["Enterprise Software Development", "Custom systems for growing teams", "Custom software, SaaS, portals, dashboards and integrations, scoped for your requirements.", "enterprise-software-development"],
  ["Custom CRM Development", "A CRM around your sales process", "Pipelines, contacts, tasks, dashboards and integrations built around how your team sells.", "custom-crm-development"],
  ["AI Chatbot Development", "Answer customers and capture leads", "A trained AI chat assistant that answers common questions and collects serious enquiries.", "ai-chatbot-development"],
  ["AI Agent Development", "Agents that do the work", "AI agents that complete multi-step tasks across your systems, with guardrails and human handover.", "ai-agent-development"],
  ["AI Automation Services", "Automate repetitive work", "Workflow automation that removes manual steps between the tools your team already uses.", "ai-automation"],
  ["Answer Engine Optimization", "Get found in AI search answers", "Help AI search tools understand, trust and cite your business in their answers.", "answer-engine-optimization"],
  ["MVP Development", "Launch the first version fast", "A focused first build that proves the idea with real users before you scale it.", "mvp-development"],
  ["SaaS Development", "Products built to scale", "Multi-tenant SaaS platforms with billing, dashboards and room to grow.", "saas-development"],
  ["E-commerce Development", "Online stores built to sell", "Scalable e-commerce websites with smooth shopping experiences and high-converting product pages.", "ecommerce-development"],
  ["SEO Services", "Rank higher on Google", "SEO strategies that increase your visibility, drive organic traffic and grow long-term revenue.", "seo"],
  ["Lead Generation", "More enquiries, less guesswork", "Campaigns and landing pages built to turn clicks into qualified leads.", "lead-generation"],
  ["Social Media Marketing", "Content that builds demand", "Planned social content that keeps your brand visible where buyers scroll.", "social-media-marketing"],
  ["Branding", "Complete brand identity systems", "From colours to typography and brand style guides, branding that builds trust and recognition.", "branding"],
  ["Logo Design", "Build a brand people remember", "Professional logo designs that make your business look trustworthy, modern and memorable.", "logo-design"],
  ["3D Logo Design", "Premium logos with depth and style", "Modern 3D logo concepts designed to give your brand a premium, powerful identity.", "3d-logo-design"],
  ["Mascot Logo Design", "Bold mascot branding that stands out", "Creative mascot logos for gaming, sports, esports and modern digital brands.", "mascot-logo-design"],
  ["Video Editing", "Edits that hold attention", "Short-form and promotional video editing for campaigns and social channels.", "video-editing"],
  ["eBook Services", "Publish with a professional finish", "Formatting, cover design and publishing support for your book.", "ebook-services"],
];

function firstSlugFor(slug: string): string {
  if (/chatbot|customer-service-agent/.test(slug)) return "ai-chatbot-development";
  if (/ai-agent|voice-agent|ai-app|ai-developer/.test(slug)) return "ai-agent-development";
  if (/automation/.test(slug)) return "ai-automation";
  if (/answer-engine|generative-engine|chatgpt/.test(slug)) return "answer-engine-optimization";
  if (/crm/.test(slug)) return "custom-crm-development";
  if (/saas/.test(slug)) return "saas-development";
  if (/mvp/.test(slug)) return "mvp-development";
  if (/ecommerce/.test(slug)) return "ecommerce-development";
  if (/app|flutter|react-native|progressive-web/.test(slug)) return "mobile-app-development";
  return "custom-development";
}

export default function BlogServicesSlider({ slug }: { slug: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (d: number) => ref.current?.scrollBy({ left: d * 340, behavior: "smooth" });
  const first = firstSlugFor(slug);
  const ordered = [...SERVICES].sort(
    (a, b) => (b[3] === first ? 1 : 0) - (a[3] === first ? 1 : 0),
  );
  return (
    <section aria-label="Our services" className="mt-14">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="mb-1 text-xs font-bold uppercase tracking-[0.2em] text-[#06b6d4]">Services</p>
          <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
            Want this done for your business?
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/services" className="mr-1 hidden font-semibold text-[#7b85ff] hover:underline sm:inline">
            See more
          </Link>
          <button type="button" aria-label="Previous services" onClick={() => scroll(-1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white transition-colors hover:border-[#5d67f2]/60 hover:text-[#7b85ff]"><ChevronLeft size={20} /></button>
          <button type="button" aria-label="Next services" onClick={() => scroll(1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white transition-colors hover:border-[#5d67f2]/60 hover:text-[#7b85ff]"><ChevronRight size={20} /></button>
        </div>
      </div>
      <div ref={ref} className="flex snap-x snap-mandatory items-stretch gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {ordered.map(([title, tagline, desc, s]) => (
          <article key={s} className="flex w-[85%] shrink-0 snap-start flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-[#5d67f2]/60 hover:bg-white/[0.05] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-widest text-[#06b6d4]">{tagline}</p>
            <h3 className="mb-3 text-xl font-bold text-white">{title}</h3>
            <p className="mb-5 min-h-[5.5rem] text-sm leading-relaxed text-gray-400">{desc}</p>
            <Link href={`/services/${s}`} className="mt-auto inline-flex items-center gap-2 font-semibold text-[#7b85ff] hover:underline">
              Explore service <ArrowRight size={16} />
            </Link>
          </article>
        ))}
      </div>
      <Link href="/services" className="inline-flex items-center gap-2 font-semibold text-[#7b85ff] hover:underline">
        See more services <ArrowRight size={16} />
      </Link>
    </section>
  );
}
