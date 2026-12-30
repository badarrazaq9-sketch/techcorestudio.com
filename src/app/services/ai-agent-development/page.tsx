import type { Metadata } from "next";
import ServiceDetailTemplate, { ServiceDetailData } from "@/components/sections/ServiceDetailTemplate";
import ServiceJsonLd from "@/components/sections/ServiceJsonLd";

export const metadata: Metadata = {
  title: "AI Agent Development Company UK | Automate Business Tasks",
  description: "AI agent development for USA, UK and Canada businesses. AI agents that follow up leads, update your CRM, draft emails and complete routine tasks with human approval.",
  alternates: { canonical: "https://techcorestudio.com/services/ai-agent-development" },
  openGraph: {
    title: "AI Agent Development Company UK | Automate Business Tasks",
    description: "AI agent development for USA, UK and Canada businesses. AI agents that follow up leads, update your CRM, draft emails and complete routine tasks with human approval.",
    url: "https://techcorestudio.com/services/ai-agent-development",
    siteName: "TechCore Studio",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Agent Development Company UK | Automate Business Tasks",
    description: "AI agent development for USA, UK and Canada businesses. AI agents that follow up leads, update your CRM, draft emails and complete routine tasks with human approval.",
  },
};

const data: ServiceDetailData = {
  slug: "ai-agent-development",
  badge: "AI AGENT DEVELOPMENT",
  heroTitle: "AI Agents That Do",
  heroHighlight: "The Busywork",
  heroSub:
    "An AI agent is software that completes a task for you, not just answers questions. We build AI agents that follow up new leads, update your CRM, draft emails, prepare reports and keep routine work moving, with your team approving anything important.",
  metaTitle: "AI Agent Development Company UK | Automate Business Tasks",
  metaDescription:
    "AI agent development for USA, UK and Canada businesses. AI agents that follow up leads, update your CRM, draft emails and complete routine tasks with human approval.",
  serviceType: "AI Agent Development",
  deliverablesTitle: "What Your AI Agent Can Do",
  packages: [
    {
      name: "Single Task Agent",
      price: "Custom quote",
      description: "One clear job automated, such as lead follow up or inbox triage.",
      features: [
        "One workflow designed around your process",
        "Connected to the tools you already use",
        "Human approval before anything is sent",
        "Activity log so you see every action",
        "Testing with your real examples",
        "Handover and training for your team",
      ],
    },
    {
      name: "Business Agent",
      price: "Custom quote",
      popular: true,
      description: "Best choice for a team that wants several routine tasks handled.",
      features: [
        "Everything in Single Task Agent",
        "CRM updates and lead follow up",
        "Email drafts in your tone of voice",
        "Reports and summaries on a schedule",
        "Alerts when a person must decide",
        "Monthly review and improvements",
      ],
    },
    {
      name: "Custom AI System",
      price: "Custom quote",
      description: "For operations that need agents joined across departments.",
      features: [
        "Everything in Business Agent",
        "Multiple agents working together",
        "Custom dashboard and permissions",
        "API integrations with your systems",
        "Security review and access controls",
        "Priority support and roadmap",
      ],
    },
  ],
  deliverables: [
    "A workflow map of the tasks worth automating first",
    "An AI agent connected to your CRM, inbox and tools",
    "Human approval steps for messages and decisions",
    "A clear log of what the agent did and why",
    "Guardrails so it never invents prices or promises",
    "Testing on real examples before it goes live",
    "Team training so staff trust and use it",
    "Ongoing tuning as your process changes",
  ],
  steps: [
    { n: "1", title: "Find The Time Drain", text: "We look at your week and pick the routine tasks that cost the most time and are safe to automate." },
    { n: "2", title: "Design The Workflow", text: "We agree exactly what the agent does, what it must never do, and where a person approves." },
    { n: "3", title: "Build and Test", text: "We connect your tools, build the agent and test it on real examples with your team watching." },
    { n: "4", title: "Launch and Improve", text: "The agent goes live with logs and alerts, and we improve it from real results." },
  ],
  faqs: [
    { q: "What is the difference between a chatbot and an AI agent?", a: "A chatbot answers questions. An AI agent completes tasks across your tools, such as following up a lead, updating the CRM and drafting the email." },
    { q: "Will the agent send messages without asking?", a: "Only if you want it to. Most clients start with human approval on every message, then automate the safe parts once trust is proven." },
    { q: "Which tools can it connect to?", a: "Common CRMs, inboxes, calendars, spreadsheets and many tools with an API. We confirm your exact tools before quoting." },
    { q: "How much does AI agent development cost?", a: "It depends on the workflow and integrations. Contact us for a clear custom quote, starting with the one task that saves the most time." },
  ],
};

export default function AiAgentDevelopmentPage() {
  return (
    <>
      <ServiceDetailTemplate data={data} />
      <ServiceJsonLd slug={data.slug} metaTitle={data.metaTitle} metaDescription={data.metaDescription} serviceType={data.serviceType} faqs={data.faqs} />
    </>
  );
}
