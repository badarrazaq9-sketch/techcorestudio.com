import type { Metadata } from "next";
import ChatbotRoiCalculator from "@/components/tools/ChatbotRoiCalculator";
import ToolPageShell, { toolSchema, type ToolFaq } from "@/components/tools/ToolPageShell";

const url = "https://techcorestudio.com/tools/ai-chatbot-roi-calculator";
const description =
  "Free AI chatbot ROI calculator. Enter your monthly conversations, team time and staff cost to see hours saved, money saved and payback time.";

export const metadata: Metadata = {
  title: "AI Chatbot ROI Calculator | Free Savings Estimate",
  description,
  alternates: { canonical: url },
  openGraph: {
    title: "AI Chatbot ROI Calculator | Free Savings Estimate",
    description,
    url,
    siteName: "TechCore Studio",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Chatbot ROI Calculator | Free Savings Estimate",
    description,
  },
};

const faqs: ToolFaq[] = [
  {
    question: "How does the AI chatbot ROI calculator work?",
    answer:
      "It multiplies your monthly conversations by the share a chatbot can fully handle, then by the minutes each conversation takes and your staff cost per hour. That gives the staff time and money saved. Your chatbot monthly cost is subtracted to show net saving.",
  },
  {
    question: "What percentage of conversations can a chatbot handle?",
    answer:
      "For most small businesses, common questions about services, prices, opening hours and booking make up a large share of enquiries. A careful starting point is 30 to 50 percent. Complex or sensitive cases should always go to a person.",
  },
  {
    question: "Is this calculator free?",
    answer:
      "Yes. The result is free and shown instantly with no sign-up. If you want an exact quote for a chatbot built for your business, you can optionally leave an email or phone after seeing your result.",
  },
  {
    question: "Does the result include extra sales?",
    answer:
      "No. The calculator only counts saved staff time, so it stays careful. A chatbot also answers visitors outside working hours and captures leads you might otherwise miss, which can add value on top of the saving shown.",
  },
  {
    question: "How much does an AI chatbot cost?",
    answer:
      "It depends on your website, the questions it must answer and whether it connects to booking or a CRM. That is why we quote a fixed price after seeing your scope, instead of showing a made-up number here.",
  },
];

export default function Page() {
  return (
    <ToolPageShell
      badge="Free Tool"
      title="AI Chatbot"
      highlight="ROI Calculator"
      intro="See how much time and money an AI chatbot could save your team every month, using your own conversation numbers."
      howItWorks={[
        "Enter how many customer conversations your team answers each month and how long each one takes.",
        "Choose the share of common questions a chatbot could handle fully, and add your staff cost per hour.",
        "See hours saved, money saved and payback time instantly. Then get an exact fixed quote if you want one.",
      ]}
      faqs={faqs}
      related={[
        { label: "AI Chatbot Development", href: "/services/ai-chatbot-development" },
        { label: "Website Cost Calculator", href: "/tools/website-cost-calculator" },
        { label: "AI Chatbot Cost Guide", href: "/blog/ai-chatbot-development-cost-2026" },
        { label: "All Free Tools", href: "/tools" },
      ]}
      schema={toolSchema({
        name: "AI Chatbot ROI Calculator",
        url,
        description,
        faqs,
      })}
    >
      <ChatbotRoiCalculator />
    </ToolPageShell>
  );
}
