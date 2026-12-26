import type { Metadata } from "next";
import Link from "next/link";
import AnimatedBackground from "@/components/background/AnimatedBackground";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactSection from "@/components/sections/ContactSection";
import RelatedLinks from "@/components/sections/RelatedLinks";
import { BLOG_RELATED_LINKS } from "@/lib/internal-links";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "How to Build an AI Chatbot for Your Business in 2026",
  description:
    "How to build an AI chatbot for your business: no-code vs custom, step by step, realistic costs and timelines, and the mistakes that kill most chatbots.",
  keywords: [
    "how to build an AI chatbot for your business",
    "build AI chatbot business",
    "AI chatbot for small business",
    "business chatbot 2026",
    "chatbot development cost",
  ],
  alternates: { canonical: "https://techcorestudio.com/blog/how-to-build-an-ai-chatbot-for-your-business" },
  openGraph: {
    title: "How to Build an AI Chatbot for Your Business in 2026",
    description:
      "How to build an AI chatbot for your business: no-code vs custom, step by step, realistic costs and timelines, and the mistakes that kill most chatbots.",
    url: "https://techcorestudio.com/blog/how-to-build-an-ai-chatbot-for-your-business",
    siteName: "TechCore Studio",
    type: "article",
    publishedTime: "2026-12-10T12:00:00+00:00",
    section: "AI Development",
    tags: ["how to build an AI chatbot for your business", "AI chatbot for small business", "chatbot development cost"],
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Build an AI Chatbot for Your Business in 2026",
    description:
      "How to build an AI chatbot for your business: no-code vs custom, step by step, realistic costs and timelines, and the mistakes that kill most chatbots.",
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "How to Build an AI Chatbot for Your Business in 2026",
  description:
    "How to build an AI chatbot for your business: no-code vs custom, step by step, realistic costs and timelines, and the mistakes that kill most chatbots.",
  url: "https://techcorestudio.com/blog/how-to-build-an-ai-chatbot-for-your-business",
  articleSection: "AI Development",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  author: {
    "@type": "Organization",
    name: "TechCore Studio",
    url: "https://techcorestudio.com",
  },
  publisher: {
    "@type": "Organization",
    name: "TechCore Studio",
    url: "https://techcorestudio.com",
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://techcorestudio.com/blog/how-to-build-an-ai-chatbot-for-your-business",
  },
};

const articleHtml: string = `<h1>How to Build an AI Chatbot for Your Business in 2026</h1>
<p>Chatbots are the most bought first AI project for small businesses, and the most commonly wasted one. The idea is sound: a customer asks a question at 9pm and gets a correct answer in seconds instead of waiting until morning. The execution is where it goes wrong, because most chatbots are built to answer everything and end up answering nothing well. This guide walks through how to build an AI chatbot for your business the way that actually works: no-code or custom, step by step, with realistic costs and timelines.</p>
<h2>No-Code, Low-Code, or Custom: Which Build Path Fits You</h2>
<p>There are three ways to build a chatbot, and the right one depends on what the bot has to do.</p>
<h3>No-code chatbot builders</h3>
<p>Tools from the big helpdesk and website platforms let you build a bot by typing in your questions and answers, no code at all. They are the right choice if your chatbot only needs to answer questions, take a booking, or collect a few details. You can be live in a week, for a monthly subscription in the tens of dollars. The limit is real: the bot only knows what you typed in.</p>
<h3>Low-code AI platforms</h3>
<p>Platforms that connect a language model to your website and documents sit in the middle. You still do not write much code, but the bot can search your real content and hand over to a person with the full history attached. This is the right choice for most small businesses in 2026. Expect a higher monthly subscription than a no-code builder, and a setup that takes a few weeks rather than a few days.</p>
<h3>Custom build</h3>
<p>A chatbot built for your business, connected to your systems and your customer records, and trained on your real conversations. It is the most capable and the most expensive, and it only makes sense when the bot needs to do real work, not just answer questions: checking an order, changing a booking, quoting a price. If your bot only needs to answer questions, custom is overkill.</p>
<h2>How to Build an AI Chatbot for Your Business, Step by Step</h2>
<p>Six steps, in order.</p>
<h3>1. Decide the one job it does</h3>
<p>A chatbot that does one job well beats one that tries to do ten. Pick the job from your real inbox: answering questions, taking bookings, or qualifying enquiries. Write it down in one sentence. If you cannot, the bot is not ready to be built.</p>
<h3>2. Gather your real answers</h3>
<p>Open your inbox and find the twenty questions customers actually ask, with the answers you give. This is your training data, and it matters more than the platform you choose. A bot trained on your real words sounds like your business. A bot trained on generic copy sounds like every other bot.</p>
<h3>3. Pick the platform</h3>
<p>Match the platform to the job from step one. Questions and bookings only: no-code. Real content search and handover: low-code AI platform. Real work inside your systems: custom. Do not pick the platform first and the job second.</p>
<h3>4. Build the conversation, not just the answers</h3>
<p>Write the paths a customer actually takes: the question, the follow up, the moment they need a human. Build the handover first, because it saves you when the bot does not know.</p>
<h3>5. Test it with real people</h3>
<p>Give it to five people who have never seen it and watch them use it. Not your team, real customers or friends. Everywhere they get stuck is a fix. Skip this step and your customers will do the testing for you, in public.</p>
<h3>6. Launch small and measure</h3>
<p>Put the bot on one page first. Watch three numbers: how many conversations it resolves, how many it hands to a person, and how many people leave mid conversation. Fix the top failure every week. A chatbot is never finished. It gets better, or it goes stale.</p>
<h2>What It Costs and How Long It Takes</h2>
<p>No-code builders are typically live within a week, with a monthly subscription in the tens of dollars and a few hours of your time writing the answers. A low-code AI platform usually takes two to four weeks to set up properly, with a higher monthly subscription and a one off setup cost in the low thousands with a specialist. A custom chatbot takes six to twelve weeks and costs several times more, because it is software built for your systems. The running costs are the subscription, plus the time to keep the answers current. Budget for that upkeep.</p>
<h2>The Mistakes That Kill Most Chatbots</h2>
<p>Trying to answer everything. A bot that guesses is worse than a bot that says it does not know and hands over to a person. Hiding the handover. If a customer cannot reach a human, they will leave. The handover button should be easy to find, not buried. Stale answers. Prices change, opening hours change, services change. If nobody owns the answers, the bot starts lying, politely. Pretending to be human. Customers can tell, and they resent being tricked. Say it is an automated assistant, answer fast, and hand over gracefully. Launching everywhere on day one. Start on one page, fix the failures, then expand. A bad bot on every page is a bad first impression, repeated.</p>
<h2>The Short Version</h2>
<p>How to build an AI chatbot for your business comes down to this: pick one job, gather your real questions and answers, match the platform to the job, test with real people, and launch small. Costs run from tens of dollars a month for a no-code builder to a proper custom build for bots that do real work. The chatbots that earn their keep are the honest, narrow, well maintained ones, not the ones that try to do everything. If you want a team to build it that way, our <a href="/services/custom-development">custom software development</a> team builds chatbots and AI assistants for businesses in the US and UK, and our guide to <a href="/blog/ai-agent-development">AI agent development</a> covers what happens when the bot needs to do real work.</p>
<p><strong>Frequently asked questions</strong></p>
<p><strong>How long does it take to build an AI chatbot?</strong> A no-code chatbot can be live in about a week. A low-code AI platform takes two to four weeks. A custom chatbot takes six to twelve weeks.</p>
<p><strong>How much does a business chatbot cost?</strong> No-code builders usually cost tens of dollars a month. Low-code platforms cost more per month plus a one off setup. Custom chatbots cost several times more.</p>
<p><strong>Do I need a developer to build a chatbot?</strong> Not for a no-code or low-code chatbot, which you can set up yourself or with a specialist. You only need a developer when the chatbot has to work inside your own systems.</p>
<p><strong>Will a chatbot replace my customer service team?</strong> No. A good chatbot handles the repeat questions and hands the real conversations to your team, with the history attached.</p>
<hr />
<p><strong>Thinking about a chatbot for your business?</strong> <a href="/contact">Book a free consultation with TechCore Studio</a> and we will tell you honestly which build path fits your business, what it should cost, and how fast it can pay for itself. No pressure, no jargon.</p>`;

const bodyHtml: string = articleHtml.replace(/^<h1>[\s\S]*?<\/h1>\s*/, "");

export default function HowToBuildAnAiChatbotForYourBusinessPage() {
  return (
    <div className="min-h-screen text-white selection:bg-[#5d67f2]/30 bg-[#08080e]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <AnimatedBackground />
      <Navbar />
      <section className="relative pt-40 pb-28 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[#7b85ff] font-semibold uppercase tracking-[0.2em] text-xs mb-4 block">
              AI Development · USA
            </span>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              How to Build an AI Chatbot for Your Business in 2026
            </h1>
            <p className="text-gray-400 text-lg">
              No-code vs custom, step by step, realistic costs and timelines, and the mistakes that kill most chatbots.
            </p>
            <p className="text-gray-500 text-sm mt-6">10 December 2026 · 6 min read</p>
          </div>

          <div
            className="blog-article [&>h2]:text-3xl [&>h2]:font-bold [&>h2]:text-white [&>h2]:mt-12 [&>h2]:mb-4 [&>h3]:text-xl [&>h3]:font-bold [&>h3]:text-white [&>h3]:mt-8 [&>h3]:mb-3 [&>p]:text-gray-400 [&>p]:leading-relaxed [&>p]:mb-6 [&_a]:text-[#7b85ff] [&_a]:font-semibold [&_a]:hover:underline [&_strong]:text-white [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-6 [&>ul]:space-y-2 [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-6 [&>ol]:space-y-2 [&_li]:text-gray-400 [&_li]:leading-relaxed [&>hr]:my-8 [&>hr]:border-white/10"
            dangerouslySetInnerHTML={{ __html: bodyHtml }}
          />

          <div className="relative bg-white/[0.03] p-6 rounded-2xl border border-white/10 mt-12">
            <div className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">
              Free Consultation
            </div>
            <div className="text-2xl font-bold text-white mb-4">
              Ready to build a chatbot that actually helps?
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              Book a free consultation and we will map out which build path fits your business, what it should cost, and how fast it can pay for itself. No pressure, no jargon.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-bold text-white hover:text-[#7b85ff] transition-colors w-fit"
            >
              Book Your Free Consultation <ArrowRight size={20} />
            </Link>
            <p className="mt-4 text-sm text-gray-500">
              Prefer to talk?{" "}
              <a href="mailto:davidanderson@techcorestudio.com" className="text-[#7b85ff] font-semibold">
                davidanderson@techcorestudio.com
              </a>{" "}
              ·{" "}
              <a href="tel:+447828704078" className="text-[#7b85ff] font-semibold">
                +44 7828 704078
              </a>
            </p>
          </div>

          <div className="text-center mt-12">
            <Link href="/blog" className="text-[#7b85ff] font-semibold hover:underline">
              Back to all guides
            </Link>
            <span className="text-gray-600 mx-3">·</span>
            <Link href="/blog/ai-agent-development" className="text-[#7b85ff] font-semibold hover:underline">
              AI Agent Development
            </Link>
          </div>
        </div>
      </section>
      <RelatedLinks title="Related Service and Guides" links={BLOG_RELATED_LINKS["how-to-build-an-ai-chatbot-for-your-business"]} />
      <ContactSection />
      <Footer />
    </div>
  );
}
