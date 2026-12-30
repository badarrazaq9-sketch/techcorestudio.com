import type { Metadata } from "next";
import ServiceDetailTemplate, { ServiceDetailData } from "@/components/sections/ServiceDetailTemplate";
import ServiceJsonLd from "@/components/sections/ServiceJsonLd";

export const metadata: Metadata = {
  title: "SaaS Development Company UK | Subscription Software Built For You",
  description: "SaaS development for USA, UK and Canada businesses. We build subscription software with user accounts, billing, dashboards and admin controls, ready for your first paying customers.",
  alternates: { canonical: "https://techcorestudio.com/services/saas-development" },
  openGraph: {
    title: "SaaS Development Company UK | Subscription Software Built For You",
    description: "SaaS development for USA, UK and Canada businesses. We build subscription software with user accounts, billing, dashboards and admin controls, ready for your first paying customers.",
    url: "https://techcorestudio.com/services/saas-development",
    siteName: "TechCore Studio",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "SaaS Development Company UK | Subscription Software Built For You",
    description: "SaaS development for USA, UK and Canada businesses. We build subscription software with user accounts, billing, dashboards and admin controls, ready for your first paying customers.",
  },
};

const data: ServiceDetailData = {
  slug: "saas-development",
  badge: "SAAS DEVELOPMENT",
  heroTitle: "Subscription Software",
  heroHighlight: "Ready To Sell",
  heroSub:
    "A SaaS product needs more than screens. It needs accounts, plans, billing, permissions and an admin view you can actually run. We build SaaS platforms for USA, UK and Canada businesses, from the first sellable version to the system your growing customer base relies on.",
  metaTitle: "SaaS Development Company UK | Subscription Software Built For You",
  metaDescription:
    "SaaS development for USA, UK and Canada businesses. We build subscription software with user accounts, billing, dashboards and admin controls, ready for your first paying customers.",
  serviceType: "SaaS Development",
  deliverablesTitle: "What Your SaaS Platform Includes",
  packages: [
    {
      name: "SaaS Launch Version",
      price: "Custom quote",
      description: "The first sellable version, scoped around your core customer job.",
      features: [
        "User accounts and secure sign in",
        "Core product screens and dashboard",
        "Subscription plans and billing setup",
        "Admin view to manage customers",
        "Launch support for first customers",
      ],
    },
    {
      name: "SaaS Growth Platform",
      price: "Custom quote",
      popular: true,
      description: "Best choice for a product adding customers, plans and integrations.",
      features: [
        "Everything in SaaS Launch Version",
        "Team accounts, roles and permissions",
        "Usage limits and plan upgrades",
        "Integrations your customers ask for",
        "Reporting for you and your customers",
        "Regular releases from real feedback",
      ],
    },
    {
      name: "Custom SaaS System",
      price: "Custom quote",
      description: "For platforms with complex workflows, data or compliance needs.",
      features: [
        "Everything in SaaS Growth Platform",
        "Custom workflows and automation",
        "API for partners and integrations",
        "Security review and access controls",
        "Performance work for larger usage",
        "Priority support and product roadmap",
      ],
    },
  ],
  deliverables: [
    "Accounts, plans and billing that work together cleanly",
    "A customer dashboard people understand quickly",
    "An admin view to manage users, plans and support",
    "Roles and permissions for teams and staff",
    "Email notifications for sign up, billing and activity",
    "Analytics basics so you see usage and churn signals",
    "Full source code and ownership of your platform",
    "A roadmap for features customers actually request",
  ],
  steps: [
    { n: "1", title: "Define The Product", text: "We agree who pays, what the core job is, and which plans and features the first version really needs." },
    { n: "2", title: "Design Accounts And Billing", text: "We design sign up, plans, permissions and the admin view before building, so the business side is not bolted on later." },
    { n: "3", title: "Build In Small Releases", text: "We build in stages you can test with real accounts, including billing and customer journeys end to end." },
    { n: "4", title: "Launch and Grow", text: "Your first customers get a working platform, and we help you improve it from usage and feedback." },
  ],
  faqs: [
    { q: "What is the difference between SaaS development and custom software?", a: "Custom software is usually built for one business to use internally. SaaS is software many customers subscribe to, so it also needs plans, billing, account separation and an admin view to run the service." },
    { q: "Can you add subscriptions to software we already have?", a: "Often yes. We first review your current system, then agree the safest way to add accounts, plans and billing without breaking what your users rely on." },
    { q: "Which payment provider will we use?", a: "We set up billing with a provider that fits your market and plans, and confirm the exact choice with you before building. Your customer payments go through that provider, not through us." },
    { q: "Who owns the platform and the customer data?", a: "You do. The source code and platform are yours, and we agree data access and security controls with you as part of the build." },
    { q: "How much does SaaS development cost?", a: "It depends on the product scope, billing model and integrations. Contact us for a clear custom quote, starting with the smallest sellable version if you want to test demand first." },
  ],
};

export default function SaasDevelopmentPage() {
  return (
    <>
      <ServiceDetailTemplate data={data} />
      <ServiceJsonLd slug={data.slug} metaTitle={data.metaTitle} metaDescription={data.metaDescription} serviceType={data.serviceType} faqs={data.faqs} />
    </>
  );
}
