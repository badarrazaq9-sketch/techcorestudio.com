import type { Metadata } from "next";
import ServiceDetailTemplate, { ServiceDetailData } from "@/components/sections/ServiceDetailTemplate";
import ServiceJsonLd from "@/components/sections/ServiceJsonLd";

export const metadata: Metadata = {
  title: "AI Automation Services UK | Workflow Automation for Business",
  description: "AI automation services for USA, UK and Canada businesses. We connect your CRM, inbox, invoices and spreadsheets so routine work runs itself, with human approval where it matters.",
  alternates: { canonical: "https://techcorestudio.com/services/ai-automation" },
  openGraph: {
    title: "AI Automation Services UK | Workflow Automation for Business",
    description: "AI automation services for USA, UK and Canada businesses. We connect your CRM, inbox, invoices and spreadsheets so routine work runs itself, with human approval where it matters.",
    url: "https://techcorestudio.com/services/ai-automation",
    siteName: "TechCore Studio",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Automation Services UK | Workflow Automation for Business",
    description: "AI automation services for USA, UK and Canada businesses. We connect your CRM, inbox, invoices and spreadsheets so routine work runs itself, with human approval where it matters.",
  },
};

const data: ServiceDetailData = {
  slug: "ai-automation",
  badge: "AI AUTOMATION SERVICES",
  heroTitle: "Routine Work That",
  heroHighlight: "Runs Itself",
  heroSub:
    "Your team should not spend the week copying details between your CRM, inbox, invoices and spreadsheets. We build AI and workflow automations that move leads, documents, reminders and reports between the tools you already use, and ask a person only when a real decision is needed.",
  metaTitle: "AI Automation Services UK | Workflow Automation for Business",
  metaDescription:
    "AI automation services for USA, UK and Canada businesses. We connect your CRM, inbox, invoices and spreadsheets so routine work runs itself, with human approval where it matters.",
  serviceType: "AI Automation Services",
  deliverablesTitle: "What We Can Automate For You",
  packages: [
    {
      name: "First Workflow",
      price: "Custom quote",
      description: "Start with the one routine job that wastes the most time every week.",
      features: [
        "One workflow mapped and automated end to end",
        "Connected to the tools you already use",
        "Human approval before anything is sent",
        "Alerts when something needs a person",
        "Testing with your real examples",
        "Handover so your team can run it",
      ],
    },
    {
      name: "Business Automation",
      price: "Custom quote",
      popular: true,
      description: "Best choice for a team ready to automate leads, admin and reporting together.",
      features: [
        "Everything in First Workflow",
        "Lead capture, follow up and CRM updates",
        "Invoice, reminder and document workflows",
        "Scheduled reports and summaries",
        "Error alerts and activity logs",
        "Monthly review and improvements",
      ],
    },
    {
      name: "Custom Automation System",
      price: "Custom quote",
      description: "For operations that need automation joined across departments and systems.",
      features: [
        "Everything in Business Automation",
        "Custom API integrations with your systems",
        "AI steps for drafting, sorting and summarising",
        "Roles, permissions and approval chains",
        "Security review and access controls",
        "Priority support and a clear roadmap",
      ],
    },
  ],
  deliverables: [
    "A workflow map showing what is worth automating first",
    "Automations connected to your CRM, inbox and tools",
    "Lead follow up that does not depend on memory",
    "Invoice and reminder workflows with approval steps",
    "Reports prepared on a schedule, not by hand",
    "Clear logs of what ran, when and why",
    "Guardrails so nothing invents prices or promises",
    "Team training so staff trust and use the system",
  ],
  steps: [
    { n: "1", title: "Find The Time Drain", text: "We look at your week together and pick the routine jobs that cost the most time and are safe to automate first." },
    { n: "2", title: "Map The Workflow", text: "We agree exactly what the automation does, what it must never do, and where a person approves before anything goes out." },
    { n: "3", title: "Build and Test", text: "We connect your tools, build the workflow and test it on real examples with your team watching the results." },
    { n: "4", title: "Launch and Improve", text: "The automation goes live with logs and alerts, and we improve it from real results instead of guesses." },
  ],
  faqs: [
    { q: "What is the difference between AI automation and an AI agent?", a: "Workflow automation follows clear rules between your tools, such as moving a new lead into your CRM and sending a reminder. An AI agent can also judge, draft and decide the next step. Many businesses start with workflow automation and add agent steps where judgement helps." },
    { q: "Which tools can you connect?", a: "Common CRMs, inboxes, calendars, spreadsheets, invoicing tools and many systems with an API. Tell us the tools you use and we confirm exactly what can be connected before quoting." },
    { q: "Will automation send messages without asking?", a: "Only if you want it to. Most clients start with human approval on customer messages, then automate the safe parts once the workflow is proven." },
    { q: "Do we need to replace our current software?", a: "No. The point is to make the tools you already pay for work together, so your team stops copying the same details from one place to another." },
    { q: "How much does AI automation cost?", a: "It depends on the workflow and the integrations involved. Contact us for a clear custom quote, starting with the one job that saves your team the most time." },
  ],
};

export default function AiAutomationPage() {
  return (
    <>
      <ServiceDetailTemplate data={data} />
      <ServiceJsonLd slug={data.slug} metaTitle={data.metaTitle} metaDescription={data.metaDescription} serviceType={data.serviceType} faqs={data.faqs} />
    </>
  );
}
