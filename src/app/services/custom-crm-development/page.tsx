import type { Metadata } from "next";
import ServiceDetailTemplate, { ServiceDetailData } from "@/components/sections/ServiceDetailTemplate";
import ServiceJsonLd from "@/components/sections/ServiceJsonLd";

export const metadata: Metadata = {
  title: "Custom CRM Development USA, UK and Canada | CRM Built Around Your Process",
  description: "Custom CRM development for USA, UK and Canada teams whose process does not fit off-the-shelf tools. Pipelines, roles, dashboards and integrations, scoped through discovery and quoted for your exact requirements.",
  alternates: { canonical: "https://techcorestudio.com/services/custom-crm-development" },
  openGraph: {
    title: "Custom CRM Development USA, UK and Canada | CRM Built Around Your Process",
    description: "Custom CRM development for USA, UK and Canada teams whose process does not fit off-the-shelf tools. Pipelines, roles, dashboards and integrations, scoped through discovery and quoted for your exact requirements.",
    url: "https://techcorestudio.com/services/custom-crm-development",
    siteName: "TechCore Studio",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom CRM Development USA, UK and Canada | CRM Built Around Your Process",
    description: "Custom CRM development for USA, UK and Canada teams whose process does not fit off-the-shelf tools. Pipelines, roles, dashboards and integrations, scoped through discovery and quoted for your exact requirements.",
  },
};

const data: ServiceDetailData = {
  slug: "custom-crm-development",
  badge: "CUSTOM CRM DEVELOPMENT",
  heroTitle: "A CRM Built Around",
  heroHighlight: "Your Exact Process",
  heroSub:
    "If your team is bending its process to fit a generic CRM, a custom build can match how you actually sell and serve customers: your pipeline stages, fields, roles and reports. Every CRM starts with a discovery call and a custom quote, not a starter package.",
  metaTitle: "Custom CRM Development USA, UK and Canada | CRM Built Around Your Process",
  metaDescription:
    "Custom CRM development for USA, UK and Canada teams whose process does not fit off-the-shelf tools. Pipelines, roles, dashboards and integrations, scoped through discovery and quoted for your exact requirements.",
  serviceType: "Custom CRM Development",
  deliverablesTitle: "What A Custom CRM Build Includes",
  packages: [],
  deliverables: [
    "Discovery: pipeline stages, fields and team roles mapped with you",
    "Architecture: data model and integration plan documented before build",
    "Contacts, companies, deals and activity history in one place",
    "Role-based access so each team sees only what it should",
    "Dashboards and reports for pipeline, activity and follow-up",
    "API integrations with email, invoicing and your existing tools",
    "Automation for reminders and follow-up, with human approval",
    "Security: secure sign-in, permissions and audit-friendly records",
    "QA: staging review and acceptance testing with your team",
    "Deployment, data import planning and team handover documentation",
    "Full source code ownership, agreed in writing before build",
    "Ongoing support options after launch, scoped to your needs",
  ],
  steps: [
    { n: "1", title: "Discovery Call", text: "We map your pipeline, fields, roles and reports, and agree what the first release must cover." },
    { n: "2", title: "Architecture And Quote", text: "You receive a proposed structure, integration plan, team roles and a custom quote for the agreed scope." },
    { n: "3", title: "Build, QA And Review", text: "We build in reviewed stages on staging, testing permissions and data flows with your team before launch." },
    { n: "4", title: "Deploy, Import, Support", text: "We deploy, plan your data import, hand over documentation and source code, and agree ongoing support." },
  ],
  faqs: [
    { q: "Custom CRM or an off-the-shelf CRM?", a: "Off-the-shelf suits standard sales processes. A custom CRM makes sense when your stages, fields, approvals or integrations do not fit generic tools, or per-seat licensing no longer works for your team size." },
    { q: "How is a custom CRM priced?", a: "By custom quote after discovery. Cost depends on modules, roles, integrations and data migration, so we scope first and quote the exact work." },
    { q: "Can you migrate our existing customer data?", a: "We plan the import with you during discovery, including field mapping and checks, so records move in a controlled way rather than a rushed copy." },
    { q: "Who owns the CRM and the customer data?", a: "You do. Source code ownership and data access are agreed in writing, and handover includes documentation for your team." },
    { q: "Can the CRM connect to our other tools?", a: "Yes, through APIs where your tools support them. We confirm each integration during discovery before it is included in the quote." },
    { q: "How do we start?", a: "Book a discovery call through our contact page, or send the project questionnaire. We will reply with next steps and what we need from your team." },
  ],
};

export default function CustomCrmDevelopmentPage() {
  return (
    <>
      <ServiceDetailTemplate data={data} />
      <ServiceJsonLd slug={data.slug} metaTitle={data.metaTitle} metaDescription={data.metaDescription} serviceType={data.serviceType} faqs={data.faqs} />
    </>
  );
}
