import type { Metadata } from "next";
import Link from "next/link";
import { Bot, Calculator } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const url = "https://techcorestudio.com/tools";
const description =
  "Free business tools from TechCore Studio: an AI chatbot ROI calculator and a website cost calculator. Instant results, no sign-up.";

export const metadata: Metadata = {
  title: "Free Business Tools | Calculators by TechCore Studio",
  description,
  alternates: { canonical: url },
  openGraph: {
    title: "Free Business Tools | Calculators by TechCore Studio",
    description,
    url,
    siteName: "TechCore Studio",
    type: "website",
    locale: "en_GB",
  },
};

const tools = [
  {
    href: "/tools/ai-chatbot-roi-calculator",
    icon: Bot,
    title: "AI Chatbot ROI Calculator",
    text: "See how many team hours and how much money an AI chatbot could save your business every month.",
  },
  {
    href: "/tools/website-cost-calculator",
    icon: Calculator,
    title: "Website Cost Calculator",
    text: "Choose your website type, pages and features to see your project size. Websites start from $244.",
  },
];

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="bg-[#08080e] px-6 pb-24 pt-36 text-white">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <span className="inline-flex rounded-full border border-[#5d67f2]/30 bg-[#5d67f2]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#8b9dff]">
              Free Tools
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight md:text-6xl">
              Free Business{" "}
              <span className="bg-gradient-to-r from-[#5d67f2] via-[#8b5cf6] to-[#ec4899] bg-clip-text text-transparent">
                Calculators
              </span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-400">
              Instant answers before you spend anything. No sign-up needed to
              see your result.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {tools.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="group rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition hover:border-[#5d67f2]/50"
              >
                <tool.icon className="text-[#8b9dff]" size={36} />
                <h2 className="mt-5 text-2xl font-bold group-hover:text-[#8b9dff]">
                  {tool.title}
                </h2>
                <p className="mt-3 leading-relaxed text-gray-400">{tool.text}</p>
                <span className="mt-6 inline-block font-semibold text-[#8b9dff]">
                  Use the free tool
                </span>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
