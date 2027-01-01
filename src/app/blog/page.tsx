import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactSection from "@/components/sections/ContactSection";
import { ArrowRight } from "lucide-react";
import { BLOG_CARDS } from "@/lib/blog-cards";

export const metadata: Metadata = {
  title: "Blog | Software, SaaS and AI Guides for USA, UK and Canada Businesses",
  description:
    "Practical guides on custom software, SaaS, AI agents and app development from TechCore Studio, a software house serving businesses in the USA, UK and Canada.",
  alternates: { canonical: "https://techcorestudio.com/blog" },
  openGraph: {
    title: "Blog | TechCore Studio",
    description:
      "Practical guides on custom software, SaaS, AI agents and app development from TechCore Studio, a software house serving the USA, UK and Canada.",
    url: "https://techcorestudio.com/blog",
    siteName: "TechCore Studio",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | TechCore Studio",
    description:
      "Practical guides on custom software, SaaS, AI agents and app development from TechCore Studio.",
  },
};

const blogSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": "https://techcorestudio.com/blog#blog",
  name: "TechCore Studio Blog",
  url: "https://techcorestudio.com/blog",
  description:
    "Practical guides on custom software, SaaS, AI agents and app development from TechCore Studio.",
  publisher: {
    "@type": "Organization",
    name: "TechCore Studio",
    url: "https://techcorestudio.com",
  },
  blogPost: [
    {
      "@type": "BlogPosting",
      headline: "How Much Does It Cost to Build an MVP in 2026?",
      url: "https://techcorestudio.com/blog/how-much-does-it-cost-to-build-an-mvp-2026",
      datePublished: "2026-12-10",
    },
    {
      "@type": "BlogPosting",
      headline: "How Much Does It Cost to Maintain an App in 2026?",
      url: "https://techcorestudio.com/blog/how-much-does-it-cost-to-maintain-an-app-2026",
      datePublished: "2026-12-10",
    },
    {
      "@type": "BlogPosting",
      headline: "React Native vs Flutter in 2026: Which Should You Choose for Your App?",
      url: "https://techcorestudio.com/blog/react-native-vs-flutter-2026",
      datePublished: "2026-12-10",
    },
    {
      "@type": "BlogPosting",
      headline: "How Much Does It Cost to Hire an App Developer in 2026?",
      url: "https://techcorestudio.com/blog/how-much-does-it-cost-to-hire-an-app-developer-2026",
      datePublished: "2026-12-10",
    },
    {
      "@type": "BlogPosting",
      headline: "AI Automation for Small Business: What to Automate First in 2026",
      url: "https://techcorestudio.com/blog/ai-automation-for-small-business",
      datePublished: "2026-12-10",
    },
    {
      "@type": "BlogPosting",
      headline: "How to Build an AI Chatbot for Your Business in 2026",
      url: "https://techcorestudio.com/blog/how-to-build-an-ai-chatbot-for-your-business",
      datePublished: "2026-12-10",
    },
    {
      "@type": "BlogPosting",
      headline: "How Much Does It Cost to Build an App in 2026?",
      url: "https://techcorestudio.com/blog/how-much-does-it-cost-to-build-an-app-2026",
      datePublished: "2026-12-09",
    },
    {
      "@type": "BlogPosting",
      headline: "Custom Software Development Cost in 2026: What US and UK Buyers Pay",
      url: "https://techcorestudio.com/blog/custom-software-development-cost-2026",
      datePublished: "2026-12-09",
    },
    {
      "@type": "BlogPosting",
      headline: "AI Agent Development: What Your Business Should Build in 2026",
      url: "https://techcorestudio.com/blog/ai-agent-development",
      datePublished: "2026-12-07",
    },
    {
      "@type": "BlogPosting",
      headline: "Custom SaaS Development Cost Timeline and How to Choose a Partner",
      url: "https://techcorestudio.com/blog/custom-saas-development",
      datePublished: "2026-12-07",
    },
    {
      "@type": "BlogPosting",
      headline: "Bespoke Software Development in the UK: Costs Process and How to Choose a Partner",
      url: "https://techcorestudio.com/blog/bespoke-software-development-uk",
      datePublished: "2026-12-07",
    },
    {
      "@type": "BlogPosting",
      headline: "App Developers UK: How to Choose the Right Team for Your Mobile App",
      url: "https://techcorestudio.com/blog/app-developers-uk",
      datePublished: "2026-12-07",
    },
    {
      "@type": "BlogPosting",
      headline: "Mobile App Development Trends 2026: The AI Features Worth Building",
      url: "https://techcorestudio.com/blog/mobile-app-development-trends-2026",
      datePublished: "2026-12-08",
    },
  ],
};

export default function BlogIndexPage() {
  return (
    <div className="min-h-screen text-white selection:bg-[#5d67f2]/30 bg-transparent">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <section className="relative pt-44 pb-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-xs font-semibold uppercase tracking-widest mb-8">
            Blog
          </span>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Guides for Businesses{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5d67f2] to-[#8b5cf6]">
              Building Software
            </span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Honest, practical guides on custom software, SaaS, AI and apps, written by the team that builds them for clients in the USA, UK and Canada.
          </p>
        </div>
      </section>

      <section className="relative pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BLOG_CARDS.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] hover:border-[#5d67f2]/50 hover:bg-white/[0.05] transition-colors"
              >
                <div className="relative aspect-[16/9] w-full bg-gradient-to-br from-[#141432] to-[#062a33]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 384px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08080e]/60 via-transparent to-transparent" />
                </div>
                <div className="flex flex-grow flex-col p-7">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-[#7b85ff] font-semibold uppercase tracking-[0.2em] text-xs">
                      {post.tag}
                    </span>
                    <span className="text-gray-500 text-xs">|</span>
                    <span className="text-gray-500 text-xs">{post.market}</span>
                  </div>
                  <h2 className="text-xl font-bold leading-snug mb-3 group-hover:text-[#7b85ff] transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-gray-400 leading-relaxed mb-6 flex-grow">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 text-sm">
                      {post.date} · {post.readTime}
                    </span>
                    <span className="inline-flex items-center gap-2 text-[#7b85ff] font-semibold text-sm">
                      Read guide <ArrowRight size={16} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
