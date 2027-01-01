import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { BLOG_CARDS, BLOG_CARD_BY_SLUG } from "@/lib/blog-cards";
import { BLOG_RELATED_LINKS } from "@/lib/internal-links";
import BlogEnhancements from "@/components/blog/BlogEnhancements";
import BlogServicesSlider from "@/components/blog/BlogServicesSlider";
import BlogPricingSlider from "@/components/blog/BlogPricingSlider";
import KeepReadingSlider from "@/components/blog/KeepReadingSlider";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import ContactSection from "@/components/sections/ContactSection";

// Shared blog article presentation. Article text itself stays in each page,
// untouched. 2027-01-01 presentation upgrade (adapted from DezignLoop to the
// TechCore dark navy/violet/cyan theme): meta + contents list, services and
// pricing sliders, existing homepage reviews, Keep reading slider, then the
// same Schedule/Get quote form component used on the homepage
// (ContactSection) — no extra Free Consultation CTA block, no visible photo
// credit.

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
            sizes="(max-width: 768px) 100vw, 1024px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08080e]/70 via-transparent to-transparent" />
        </div>
        <figcaption className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 text-xs text-gray-500">
          <span>
            {card.tag} · Serving businesses in the USA, UK and Canada
          </span>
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

      <BlogEnhancements date={card.date} readTime={card.readTime} />
    </>
  );
}

export function BlogArticleEnd({ slug }: { slug: string }) {
  const links = BLOG_RELATED_LINKS[slug] ?? [];
  const questionnaire = links.find((l) => l.href.startsWith("/questionnaire"));
  const relatedSlugs = links
    .filter((l) => l.href.startsWith("/blog/"))
    .map((l) => l.href.replace("/blog/", ""));
  // Top up to 9 related guides for the slider, same tag first, then newest.
  const current = BLOG_CARD_BY_SLUG[slug];
  const fillers = BLOG_CARDS.filter(
    (c) => c.slug !== slug && !relatedSlugs.includes(c.slug),
  ).sort((a, b) =>
    a.tag === current?.tag && b.tag !== current?.tag ? -1 : b.tag === current?.tag && a.tag !== current?.tag ? 1 : 0,
  );
  while (relatedSlugs.length < 9 && fillers.length) {
    relatedSlugs.push(fillers.shift()!.slug);
  }
  const related = relatedSlugs
    .slice(0, 9)
    .map((s) => BLOG_CARD_BY_SLUG[s])
    .filter(Boolean);

  return (
    <>
      <section className="relative px-6 pb-4 pt-4">
        <div className="mx-auto max-w-6xl">
          <div
            role="navigation"
            aria-label="Next steps"
            className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-white/10 pt-8 text-sm font-semibold"
          >
            <Link href="/services" className="text-[#7b85ff] hover:underline">
              All services
            </Link>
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

          <BlogServicesSlider slug={slug} />
          <BlogPricingSlider slug={slug} />
        </div>
      </section>

      {/* Existing homepage reviews, reused as-is on every blog. */}
      <TestimonialsSection />

      <section className="relative px-6">
        <div className="mx-auto max-w-6xl">
          <KeepReadingSlider posts={related} />
        </div>
      </section>

      {/* Schedule / Get quote: the same form component as the homepage,
          after Keep reading on every blog. */}
      <ContactSection />
    </>
  );
}
