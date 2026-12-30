import type { Metadata } from "next";
import ServiceDetailTemplate, { ServiceDetailData } from "@/components/sections/ServiceDetailTemplate";
import ServiceJsonLd from "@/components/sections/ServiceJsonLd";

export const metadata: Metadata = {
  title: "AI Chatbot Development UK | Chatbots That Capture Leads",
  description: "AI chatbot development for USA, UK and Canada businesses. A website chatbot trained on your services that answers questions, captures leads and books calls day and night.",
  alternates: { canonical: "https://techcorestudio.com/services/ai-chatbot-development" },
  openGraph: {
    title: "AI Chatbot Development UK | Chatbots That Capture Leads",
    description: "AI chatbot development for USA, UK and Canada businesses. A website chatbot trained on your services that answers questions, captures leads and books calls day and night.",
    url: "https://techcorestudio.com/services/ai-chatbot-development",
    siteName: "TechCore Studio",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Chatbot Development UK | Chatbots That Capture Leads",
    description: "AI chatbot development for USA, UK and Canada businesses. A website chatbot trained on your services that answers questions, captures leads and books calls day and night.",
  },
};

const data: ServiceDetailData = {
  slug: "ai-chatbot-development",
  badge: "AI CHATBOT DEVELOPMENT",
  heroTitle: "An AI Chatbot That",
  heroHighlight: "Captures Leads",
  heroSub:
    "Visitors ask questions at all hours, and the first business to answer usually wins the job. We build an AI chatbot for your website that knows your services, answers in your tone, captures contact details and hands serious enquiries to your team.",
  metaTitle: "AI Chatbot Development UK | Chatbots That Capture Leads",
  metaDescription:
    "AI chatbot development for USA, UK and Canada businesses. A website chatbot trained on your services that answers questions, captures leads and books calls day and night.",
  serviceType: "AI Chatbot Development",
  deliverablesTitle: "What Your AI Chatbot Includes",
  packages: [
    {
      name: "Starter Chatbot",
      price: "Custom quote",
      description: "For a small business website that needs instant answers and lead capture.",
      features: [
        "Chatbot trained on your services and FAQs",
        "Lead capture with name, email and phone",
        "Instant alert when a serious enquiry arrives",
        "Matches your website colours and tone",
        "Human handover when a person is needed",
        "Setup and testing on your live website",
      ],
    },
    {
      name: "Growth Chatbot",
      price: "Custom quote",
      popular: true,
      description: "Best choice for businesses that want bookings and follow up built in.",
      features: [
        "Everything in Starter Chatbot",
        "Booking and quote request flow",
        "Connected to your inbox or CRM",
        "Answers from your documents and price lists",
        "Conversation history you can review",
        "Monthly tuning based on real chats",
      ],
    },
    {
      name: "Custom AI Assistant",
      price: "Custom quote",
      description: "For teams that need the chatbot joined up with their own systems.",
      features: [
        "Everything in Growth Chatbot",
        "API connections to your tools",
        "Order, stock or account lookups",
        "Multi language support",
        "Admin panel for chats and leads",
        "Priority support and improvements",
      ],
    },
  ],
  deliverables: [
    "A chatbot trained on your real services, prices and policies",
    "Lead capture that asks for email and phone at the right moment",
    "Instant notification to your team for serious enquiries",
    "Human takeover so your team can join any conversation",
    "Design matched to your website, fast on mobile",
    "Safe answers only, no made up prices or promises",
    "Testing with real questions before launch",
    "Support and tuning after launch",
  ],
  steps: [
    { n: "1", title: "Learn Your Business", text: "We collect your services, FAQs, prices and tone of voice, and agree what the chatbot should and should not say." },
    { n: "2", title: "Build and Train", text: "We build the chatbot, train it on your content and connect lead alerts to your inbox or CRM." },
    { n: "3", title: "Test With Real Questions", text: "We test the questions your customers actually ask and fix any weak answers before launch." },
    { n: "4", title: "Launch and Improve", text: "The chatbot goes live on your website and we review real conversations to keep improving it." },
  ],
  faqs: [
    { q: "Will the chatbot make up wrong answers?", a: "We train it only on your approved content and set clear limits. If it does not know, it says so and offers to take contact details for your team." },
    { q: "Can my team take over a chat?", a: "Yes. Your team can join a live conversation and reply as a person, then hand it back to the AI when finished." },
    { q: "Does it work on my current website?", a: "In most cases yes. We add it to your existing website without a redesign, and it works on phones, tablets and desktop." },
    { q: "How much does an AI chatbot cost?", a: "It depends on what it must do and which systems it connects to. Contact us for a clear custom quote before any work starts." },
  ],
};

export default function AiChatbotDevelopmentPage() {
  return (
    <>
      <ServiceDetailTemplate data={data} />
      <ServiceJsonLd slug={data.slug} metaTitle={data.metaTitle} metaDescription={data.metaDescription} serviceType={data.serviceType} faqs={data.faqs} />
    </>
  );
}
