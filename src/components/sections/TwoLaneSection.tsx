"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Building2, CheckCircle2, Store } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

const lanes = [
  {
    icon: <Store size={24} />,
    label: "Lane One",
    title: "For Small Businesses",
    description:
      "A clear starting point to get online, take enquiries and sell, without enterprise complexity. Start with the service you need now and add more as you grow.",
    items: [
      { label: "Websites and custom web pages", href: "/services/custom-development" },
      { label: "Mobile apps for bookings and customers", href: "/services/mobile-app-development" },
      { label: "Online stores and e-commerce", href: "/services/ecommerce-development" },
      { label: "AI chatbot for questions and lead capture", href: "/services/ai-chatbot-development" },
      { label: "AI automation for routine follow-up", href: "/services/ai-automation" },
    ],
    primaryCta: { label: "See Packages and Pricing", href: "/pricing" },
    secondaryCta: { label: "Get a Quote", href: "/contact" },
  },
  {
    icon: <Building2 size={24} />,
    label: "Lane Two",
    title: "For Growing and Enterprise Teams",
    description:
      "Custom systems for teams with established processes, multiple users and integrations. Scoped through discovery, built with architecture, security and QA, and quoted for your exact requirements.",
    items: [
      { label: "Enterprise software development", href: "/services/enterprise-software-development" },
      { label: "Custom CRM and ERP-style systems", href: "/services/custom-crm-development" },
      { label: "SaaS platforms, portals and dashboards", href: "/services/saas-development" },
      { label: "API integrations and internal tools", href: "/services/custom-development" },
      { label: "AI agents for team workflows", href: "/services/ai-agent-development" },
    ],
    primaryCta: { label: "Book a Discovery Call", href: "/contact" },
    secondaryCta: { label: "Get a Custom Quote", href: "/questionnaire?service=enterprise-software-development" },
  },
];

export default function TwoLaneSection() {
  return (
    <section id="who-we-help" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.04),transparent_50%)]" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionHeader
          label="Who We Help"
          title={
            <>
              Two clear lanes,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5d67f2] via-[#8b5cf6] to-[#ec4899]">
                one team
              </span>
            </>
          }
          description="Websites, apps and digital systems for small businesses, growing companies and enterprise teams in the USA, UK and Canada. Choose the lane that matches where your business is today."
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {lanes.map((lane, index) => (
            <motion.div
              key={lane.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative flex flex-col h-full p-8 rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm hover:border-[#5d67f2]/50 transition-all duration-500 overflow-hidden"
            >
              <div className="w-14 h-14 rounded-xl bg-[#5d67f2]/10 border border-[#5d67f2]/20 flex items-center justify-center text-[#7b85ff] mb-6">
                {lane.icon}
              </div>
              <span className="text-xs font-medium text-[#7b85ff] uppercase tracking-wider mb-2">{lane.label}</span>
              <h3 className="text-2xl font-semibold text-white mb-4">{lane.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm mb-6">{lane.description}</p>
              <ul className="space-y-3 mb-8 flex-grow">
                {lane.items.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="flex items-start gap-3 text-sm text-gray-300 hover:text-white transition-colors">
                      <CheckCircle2 size={18} className="flex-shrink-0 text-emerald-400 mt-0.5" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3 pt-4 border-t border-white/[0.06]">
                <Link href={lane.primaryCta.href} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#5d67f2] to-[#8b5cf6] text-white text-sm font-semibold hover:opacity-90 transition-opacity">
                  {lane.primaryCta.label} <ArrowRight size={16} />
                </Link>
                <Link href={lane.secondaryCta.href} className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 text-white text-sm font-semibold hover:bg-white/5 transition-colors">
                  {lane.secondaryCta.label}
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
