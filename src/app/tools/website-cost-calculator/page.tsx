import type { Metadata } from "next";
import WebsiteCostCalculator from "@/components/tools/WebsiteCostCalculator";
import ToolPageShell, { toolSchema, type ToolFaq } from "@/components/tools/ToolPageShell";

const url = "https://techcorestudio.com/tools/website-cost-calculator";
const description =
  "Free website cost calculator. Choose your website type, pages and features to see your project size and timeline. TechCore Studio websites start from $244.";

export const metadata: Metadata = {
  title: "Website Cost Calculator | Websites From $244",
  description,
  alternates: { canonical: url },
  openGraph: {
    title: "Website Cost Calculator | Websites From $244",
    description,
    url,
    siteName: "TechCore Studio",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Cost Calculator | Websites From $244",
    description,
  },
};

const faqs: ToolFaq[] = [
  {
    question: "How much does a website cost?",
    answer:
      "TechCore Studio websites start from $244 for a small business website. The exact fixed price depends on pages and features such as booking, payments, a chatbot or a dashboard. This calculator shows your project size, then we quote one fixed price for that scope free.",
  },
  {
    question: "What changes the price of a website most?",
    answer:
      "The biggest cost drivers are custom features: online payments, customer accounts, booking systems, CRM connections and multi-language content. Page count matters less than what each page has to do.",
  },
  {
    question: "How long does a website take to build?",
    answer:
      "A small website usually takes about 1 to 2 weeks once content is ready. A medium website with booking or payments is often 2 to 4 weeks. Larger platforms are planned in stages so you can launch the important part first.",
  },
  {
    question: "Is the quote really fixed?",
    answer:
      "Yes. After this calculator, you can optionally leave an email or phone and we send one fixed quote for the scope you selected. No work starts until you approve that price.",
  },
  {
    question: "Can I add a chatbot or booking later?",
    answer:
      "Yes. Many businesses start with the core website, then add an AI chatbot, booking or payments once enquiries grow. Building in stages keeps the first cost low.",
  },
];

export default function Page() {
  return (
    <ToolPageShell
      badge="Free Tool"
      title="Website Cost"
      highlight="Calculator"
      intro="Choose your website type, pages and features to see your project size and timeline. Websites start from $244, with one fixed quote before any work."
      howItWorks={[
        "Pick the type of website you need, from a landing page to an online store or custom platform.",
        "Set your page count and tap the features you need, such as booking, payments or an AI chatbot.",
        "See your project size and timeline instantly. Then get your exact fixed quote free.",
      ]}
      faqs={faqs}
      related={[
        { label: "AI Chatbot ROI Calculator", href: "/tools/ai-chatbot-roi-calculator" },
        { label: "Our Services", href: "/services" },
        { label: "Pricing", href: "/pricing" },
        { label: "All Free Tools", href: "/tools" },
      ]}
      schema={toolSchema({
        name: "Website Cost Calculator",
        url,
        description,
        faqs,
      })}
    >
      <WebsiteCostCalculator />
    </ToolPageShell>
  );
}
