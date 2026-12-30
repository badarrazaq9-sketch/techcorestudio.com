import type { Metadata } from "next";
import ServiceDetailTemplate, { ServiceDetailData } from "@/components/sections/ServiceDetailTemplate";
import ServiceJsonLd from "@/components/sections/ServiceJsonLd";

export const metadata: Metadata = {
  title: "Answer Engine Optimization Service UK | AEO and GEO",
  description: "Answer engine optimization service for USA, UK and Canada businesses. Get your business named in AI answers from ChatGPT, Gemini and Google AI, alongside classic SEO.",
  alternates: { canonical: "https://techcorestudio.com/services/answer-engine-optimization" },
  openGraph: {
    title: "Answer Engine Optimization Service UK | AEO and GEO",
    description: "Answer engine optimization service for USA, UK and Canada businesses. Get your business named in AI answers from ChatGPT, Gemini and Google AI, alongside classic SEO.",
    url: "https://techcorestudio.com/services/answer-engine-optimization",
    siteName: "TechCore Studio",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "Answer Engine Optimization Service UK | AEO and GEO",
    description: "Answer engine optimization service for USA, UK and Canada businesses. Get your business named in AI answers from ChatGPT, Gemini and Google AI, alongside classic SEO.",
  },
};

const data: ServiceDetailData = {
  slug: "answer-engine-optimization",
  badge: "AEO AND GEO SERVICES",
  heroTitle: "Get Named In",
  heroHighlight: "AI Answers",
  heroSub:
    "Customers now ask ChatGPT, Gemini and Google AI who to hire, and those answers name only a few businesses. Answer engine optimization, also called AEO or GEO, makes your business easy for AI tools to find, understand and recommend, alongside your normal SEO.",
  metaTitle: "Answer Engine Optimization Service UK | AEO and GEO",
  metaDescription:
    "Answer engine optimization service for USA, UK and Canada businesses. Get your business named in AI answers from ChatGPT, Gemini and Google AI, alongside classic SEO.",
  serviceType: "Answer Engine Optimization",
  deliverablesTitle: "What Your AEO Service Includes",
  packages: [
    {
      name: "AI Visibility Audit",
      price: "Custom quote",
      description: "See how AI tools describe your business today and what to fix first.",
      features: [
        "Checks across major AI answer tools",
        "How rivals are being recommended",
        "Website and content gap report",
        "Structured data and entity check",
        "Clear priority fix list",
        "Walkthrough call with our team",
      ],
    },
    {
      name: "AEO Growth",
      price: "Custom quote",
      popular: true,
      description: "Best choice for businesses that want AI answers and Google working together.",
      features: [
        "Everything in AI Visibility Audit",
        "Service pages rewritten for AI answers",
        "FAQ content based on real buyer questions",
        "Schema and structured data setup",
        "Reviews and profile consistency fixes",
        "Monthly AI visibility report",
      ],
    },
    {
      name: "AEO and SEO Partner",
      price: "Custom quote",
      description: "Ongoing AEO, GEO and SEO handled as one growth programme.",
      features: [
        "Everything in AEO Growth",
        "Ongoing content for buyer questions",
        "Digital PR and mention building",
        "Local SEO and Google profile work",
        "Competitor tracking in AI answers",
        "Monthly strategy call and report",
      ],
    },
  ],
  deliverables: [
    "A clear picture of how AI tools answer questions in your market",
    "Service pages structured so AI can quote them with confidence",
    "FAQ content that matches how buyers actually ask",
    "Schema markup for your business, services and reviews",
    "Consistent name, address and service details everywhere",
    "Content that earns mentions on trusted websites",
    "Tracking of AI mentions, clicks and enquiries",
    "Honest reporting, no guaranteed AI rankings promised",
  ],
  steps: [
    { n: "1", title: "Check AI Answers", text: "We ask the questions your buyers ask and record which businesses AI tools recommend today." },
    { n: "2", title: "Fix The Foundations", text: "We clean up your business details, schema and service pages so AI can understand exactly what you do." },
    { n: "3", title: "Publish Answer Content", text: "We create clear, useful content that answers buyer questions better than your rivals." },
    { n: "4", title: "Track and Improve", text: "We monitor AI mentions and enquiries each month and keep improving what works." },
  ],
  faqs: [
    { q: "What is answer engine optimization?", a: "It is the work of making your business easy for AI tools to find, understand and recommend when customers ask who to hire. It is also called AEO or GEO." },
    { q: "Does AEO replace SEO?", a: "No. Google search still matters. AEO builds on good SEO, and the strongest results come from doing both together." },
    { q: "Can you guarantee ChatGPT will recommend us?", a: "No one can honestly guarantee that. We improve the signals AI tools use and report your visibility clearly each month." },
    { q: "How much does AEO cost?", a: "It depends on your market and website. Contact us for a clear custom quote after a short visibility check." },
  ],
};

export default function AnswerEngineOptimizationPage() {
  return (
    <>
      <ServiceDetailTemplate data={data} />
      <ServiceJsonLd slug={data.slug} metaTitle={data.metaTitle} metaDescription={data.metaDescription} serviceType={data.serviceType} faqs={data.faqs} />
    </>
  );
}
