import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export interface ToolFaq {
  question: string;
  answer: string;
}

interface Props {
  badge: string;
  title: string;
  highlight: string;
  intro: string;
  children: React.ReactNode;
  howItWorks: string[];
  faqs: ToolFaq[];
  related: { label: string; href: string }[];
  schema: Record<string, unknown>;
}

export default function ToolPageShell({
  badge,
  title,
  highlight,
  intro,
  children,
  howItWorks,
  faqs,
  related,
  schema,
}: Props) {
  return (
    <>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <main className="bg-[#08080e] text-white">
        <section className="relative overflow-hidden px-6 pb-14 pt-36">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(93,103,242,0.22),transparent_55%)]" />
          <div className="relative mx-auto max-w-5xl text-center">
            <span className="inline-flex rounded-full border border-[#5d67f2]/30 bg-[#5d67f2]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#8b9dff]">
              {badge}
            </span>
            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              {title}{" "}
              <span className="bg-gradient-to-r from-[#5d67f2] via-[#8b5cf6] to-[#ec4899] bg-clip-text text-transparent">
                {highlight}
              </span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-gray-400">
              {intro}
            </p>
            <p className="mt-4 text-sm text-gray-500">
              Free tool. No sign-up needed to see your result.
            </p>
          </div>
        </section>

        <section className="px-6 pb-16">
          <div className="mx-auto max-w-6xl">{children}</div>
        </section>

        <section className="px-6 pb-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold">How it works</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {howItWorks.map((step, index) => (
                <div
                  key={step}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <p className="text-sm font-bold text-[#8b9dff]">
                    Step {index + 1}
                  </p>
                  <p className="mt-2 leading-relaxed text-gray-300">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 pb-16">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold">Common questions</h2>
            <div className="mt-6 space-y-3">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                >
                  <summary className="cursor-pointer font-semibold text-white">
                    {faq.question}
                  </summary>
                  <p className="mt-3 leading-relaxed text-gray-400">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 pb-20">
          <div className="mx-auto max-w-4xl rounded-3xl border border-[#5d67f2]/30 bg-gradient-to-r from-[#5d67f2]/15 to-[#8b5cf6]/15 p-8 text-center">
            <h2 className="text-3xl font-bold">Want this built for your business?</h2>
            <p className="mx-auto mt-3 max-w-xl text-gray-300">
              Get a free fixed quote first. No obligation, and no work starts
              until you approve the price.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex rounded-full bg-gradient-to-r from-[#5d67f2] to-[#8b5cf6] px-8 py-3.5 font-semibold text-white transition hover:from-[#4f57d9] hover:to-[#7c4ce6]"
            >
              Get a Free Quote
            </Link>
            <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
              {related.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[#8b9dff] underline-offset-4 hover:underline"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export function toolSchema({
  name,
  url,
  description,
  faqs,
}: {
  name: string;
  url: string;
  description: string;
  faqs: ToolFaq[];
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name,
        url,
        description,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        provider: {
          "@type": "Organization",
          name: "TechCore Studio",
          url: "https://techcorestudio.com",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };
}
