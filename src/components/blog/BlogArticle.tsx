import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { BLOG_CARDS, BLOG_CARD_BY_SLUG } from "@/lib/blog-cards";
import { BLOG_RELATED_LINKS } from "@/lib/internal-links";

// Shared blog article presentation: hero photo, key takeaways, related
// service cards, 3 related guide cards and the guaranteed internal links
// (service, pricing, contact, questionnaire, blog index) on every post.
// Article text itself stays in each page, untouched.

const SECOND_SERVICE: Record<string, { href: string; label: string }> = {
  "/services/ai-agent-development": { href: "/services/ai-chatbot-development", label: "AI Chatbot Development" },
  "/services/ai-chatbot-development": { href: "/services/ai-agent-development", label: "AI Agent Development" },
  "/services/ai-automation": { href: "/services/ai-agent-development", label: "AI Agent Development" },
  "/services/answer-engine-optimization": { href: "/services/seo", label: "SEO Services" },
  "/services/mobile-app-development": { href: "/services/mvp-development", label: "MVP Development" },
  "/services/custom-development": { href: "/services/saas-development", label: "SaaS Development" },
  "/services/saas-development": { href: "/services/custom-development", label: "Custom Development" },
  "/services/ecommerce-development": { href: "/services/mobile-app-development", label: "Mobile App Development" },
};

export function BlogArticleTop({ slug }: { slug: string }) {
  const card = BLOG_CARD_BY_SLUG[slug];
  if (!card) return null;
  return (
    <>
      <figure className="relative mb-10 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#141432] via-[#0d0d1f] to-[#062a33] shadow-[0_20px_60px_rgba(93,103,242,0.25)]">
        <div className="relative aspect-[16/8] w-full">
          <Image
            src={card.image}
            alt={card.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08080e]/70 via-transparent to-transparent" />
        </div>
        <figcaption className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 text-xs text-gray-500">
          <span>
            {card.tag} · Serving businesses in the USA, UK and Canada
          </span>
          <span>Photo: Pexels (free license)</span>
        </figcaption>
      </figure>

      {card.takeaways.length > 0 && (
        <aside className="mb-12 rounded-3xl border border-[#5d67f2]/30 bg-gradient-to-br from-[#5d67f2]/15 via-white/[0.03] to-[#06b6d4]/10 p-6 md:p-8">
          <h2 className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-[#7b85ff]">
            Key takeaways
          </h2>
          <ul className="space-y-3">
            {card.takeaways.map((item) => (
              <li key={item} className="flex items-start gap-3 text-gray-200 leading-relaxed">
                <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-[#06b6d4]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </>
  );
}

export function BlogArticleEnd({ slug }: { slug: string }) {
  const links = BLOG_RELATED_LINKS[slug] ?? [];
  const primaryService = links.find((l) => l.href.startsWith("/services/"));
  const questionnaire = links.find((l) => l.href.startsWith("/questionnaire"));
  const relatedSlugs = links
    .filter((l) => l.href.startsWith("/blog/"))
    .map((l) => l.href.replace("/blog/", ""));
  // Top up to 3 related guides from the same tag, then the newest guides.
  const current = BLOG_CARD_BY_SLUG[slug];
  const fillers = BLOG_CARDS.filter(
    (c) => c.slug !== slug && !relatedSlugs.includes(c.slug),
  ).sort((a, b) =>
    a.tag === current?.tag && b.tag !== current?.tag ? -1 : b.tag === current?.tag && a.tag !== current?.tag ? 1 : 0,
  );
  while (relatedSlugs.length < 3 && fillers.length) {
    relatedSlugs.push(fillers.shift()!.slug);
  }
  const related = relatedSlugs
    .slice(0, 3)
    .map((s) => BLOG_CARD_BY_SLUG[s])
    .filter(Boolean);

  const services = [
    primaryService,
    primaryService ? SECOND_SERVICE[primaryService.href] : undefined,
    { href: "/services", label: "All TechCore Services" },
  ].filter((s, i, arr) => s && arr.findIndex((x) => x?.href === s.href) === i) as {
    href: string;
    label: string;
  }[];

  return (
    <section className="relative px-6 pb-4 pt-4">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-2 text-center text-2xl font-bold md:text-3xl">
          Related services
        </h2>
        <p className="mx-auto mb-8 max-w-2xl text-center text-gray-400">
          TechCore Studio builds software, apps and AI systems for businesses
          in the USA, UK and Canada.
        </p>
        <div className="mb-14 grid gap-5 md:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-[#5d67f2]/60 hover:bg-white/[0.05]"
            >
              <span className="mb-3 block text-xs font-bold uppercase tracking-[0.2em] text-[#7b85ff]">
                Service
              </span>
              <span className="mb-4 block text-xl font-bold text-white group-hover:text-[#7b85ff] transition-colors">
                {service.label}
              </span>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#7b85ff]">
                Explore service <ArrowRight size={16} />
              </span>
            </Link>
          ))}
        </div>

        <h2 className="mb-8 text-center text-2xl font-bold md:text-3xl">
          Keep reading
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {related.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-colors hover:border-[#5d67f2]/60 hover:bg-white/[0.05]"
            >
              <div className="relative aspect-[16/9] w-full bg-gradient-to-br from-[#141432] to-[#062a33]">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 384px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-grow flex-col p-6">
                <span className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#7b85ff]">
                  {post.tag}
                </span>
                <span className="mb-3 block text-lg font-bold leading-snug text-white group-hover:text-[#7b85ff] transition-colors">
                  {post.title}
                </span>
                <span className="mb-5 block flex-grow text-sm leading-relaxed text-gray-400">
                  {post.excerpt}
                </span>
                <span className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">
                    {post.date} · {post.readTime}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#7b85ff]">
                    Read <ArrowRight size={15} />
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div
          role="navigation" aria-label="Next steps"
          className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-white/10 pt-8 text-sm font-semibold"
        >
          <Link href="/pricing" className="text-[#7b85ff] hover:underline">
            Pricing
          </Link>
          <Link href="/contact" className="text-[#7b85ff] hover:underline">
            Contact us
          </Link>
          {questionnaire && (
            <Link href={questionnaire.href} className="text-[#7b85ff] hover:underline">
              Project questionnaire
            </Link>
          )}
          <Link href="/blog" className="text-[#7b85ff] hover:underline">
            All guides
          </Link>
        </div>
      </div>
    </section>
  );
}
