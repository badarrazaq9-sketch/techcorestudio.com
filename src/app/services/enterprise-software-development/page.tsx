import type { Metadata } from "next";
import ServiceDetailTemplate, { ServiceDetailData } from "@/components/sections/ServiceDetailTemplate";
import ServiceJsonLd from "@/components/sections/ServiceJsonLd";

export const metadata: Metadata = {
  title: "Enterprise Software Development USA, UK and Canada | Custom Systems For Teams",
  description: "Enterprise software development for growing and enterprise teams in the USA, UK and Canada. Custom software, portals, dashboards and API integrations, scoped through discovery and quoted for your exact requirements.",
  alternates: { canonical: "https://techcorestudio.com/services/enterprise-software-development" },
  openGraph: {
    title: "Enterprise Software Development USA, UK and Canada | Custom Systems For Teams",
    description: "Enterprise software development for growing and enterprise teams in the USA, UK and Canada. Custom software, portals, dashboards and API integrations, scoped through discovery and quoted for your exact requirements.",
    url: "https://techcorestudio.com/services/enterprise-software-development",
    siteName: "TechCore Studio",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "Enterprise Software Development USA, UK and Canada | Custom Systems For Teams",
    description: "Enterprise software development for growing and enterprise teams in the USA, UK and Canada. Custom software, portals, dashboards and API integrations, scoped through discovery and quoted for your exact requirements.",
  },
};

const data: ServiceDetailData = {
  slug: "enterprise-software-development",
  badge: "ENTERPRISE SOFTWARE DEVELOPMENT",
  heroTitle: "Custom Software For",
  heroHighlight: "Growing And Enterprise Teams",
  heroSub:
    "When off-the-shelf tools no longer fit your process, we design and build the system around how your team actually works: custom software, client and staff portals, dashboards and API integrations. Every engagement starts with a discovery call and a custom quote, not a starter package.",
  metaTitle: "Enterprise Software Development USA, UK and Canada | Custom Systems For Teams",
  metaDescription:
    "Enterprise software development for growing and enterprise teams in the USA, UK and Canada. Custom software, portals, dashboards and API integrations, scoped through discovery and quoted for your exact requirements.",
  serviceType: "Enterprise Software Development",
  deliverablesTitle: "What An Enterprise Build Includes",
  packages: [],
  deliverables: [
    "Discovery: process mapping, user roles and a written scope before build",
    "Architecture: data model, integrations and scaling decisions documented",
    "Security: authentication, role-based access and audit-friendly controls",
    "Portals and dashboards for staff, clients or partners",
    "API integrations with the tools your team already uses",
    "QA: tested releases, staging review and acceptance checks with your team",
    "Deployment: production setup, monitoring basics and rollback planning",
    "Documentation and handover so your team can run the system",
    "Full source code ownership, agreed in writing before build",
    "Ongoing support options after launch, scoped to your needs",
    "A named delivery team: project lead, designers, developers and QA",
    "AI agents and automation where they fit your workflow, with human approval",
  ],
  steps: [
    { n: "1", title: "Discovery Call", text: "We map your process, users, data and integrations, then agree what the first release must do and what can wait." },
    { n: "2", title: "Architecture And Quote", text: "You receive a proposed architecture, team roles, timeline shape and a custom quote for the agreed scope." },
    { n: "3", title: "Build, QA And Review", text: "We build in reviewed stages on staging, with security and access controls tested before anything reaches production." },
    { n: "4", title: "Deploy, Document, Support", text: "We deploy to production, hand over documentation and source code, and agree the support arrangement that fits your team." },
  ],
  faqs: [
    { q: "How is enterprise software priced?", a: "By custom quote after discovery. Cost depends on scope, integrations, user roles and security requirements, so we scope first and quote the exact work rather than selling a fixed starter package." },
    { q: "Can you work with our existing systems and team?", a: "Yes. We can integrate with your current tools through APIs and work alongside your in-house team, with shared staging, reviews and documentation." },
    { q: "Who owns the code and data?", a: "You do. Source code ownership and data access are agreed in writing as part of the engagement, and handover includes documentation for your team." },
    { q: "How do security and access control work?", a: "We design authentication and role-based permissions around your team structure, and test access rules as part of QA before deployment." },
    { q: "What happens after launch?", a: "We agree a support arrangement covering fixes, monitoring and further releases. The level is scoped to how critical the system is to your operation." },
    { q: "How do we start?", a: "Book a discovery call through our contact page, or send the project questionnaire. We will reply with the next steps and what we need from your team." },
  ],
};

export default function EnterpriseSoftwareDevelopmentPage() {
  return (
    <>
      <ServiceDetailTemplate data={data} />
      <ServiceJsonLd slug={data.slug} metaTitle={data.metaTitle} metaDescription={data.metaDescription} serviceType={data.serviceType} faqs={data.faqs} />
    </>
  );
}
