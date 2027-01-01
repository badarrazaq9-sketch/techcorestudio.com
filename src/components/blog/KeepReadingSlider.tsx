"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

export type KeepReadingPost = {
  slug: string;
  tag: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
};

// Keep reading as an equal-height card slider (2027-01-01). Fixed image
// aspect with a brand-gradient fallback behind every photo, no visible
// photo credit.
export default function KeepReadingSlider({ posts }: { posts: KeepReadingPost[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) =>
    ref.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
  if (posts.length === 0) return null;
  return (
    <section aria-label="Related guides" className="mt-14">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
          Keep reading
        </h2>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous guides"
            onClick={() => scroll(-1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white transition-colors hover:border-[#5d67f2]/60 hover:text-[#7b85ff]"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            aria-label="Next guides"
            onClick={() => scroll(1)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white transition-colors hover:border-[#5d67f2]/60 hover:text-[#7b85ff]"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
      <div
        ref={ref}
        className="flex snap-x snap-mandatory items-stretch gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {posts.map((post) => (
          <article
            key={post.slug}
            className="group w-[85%] shrink-0 snap-start overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-colors hover:border-[#5d67f2]/60 hover:bg-white/[0.05] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
          >
            <Link href={`/blog/${post.slug}`} className="flex h-full flex-col">
              <div className="relative aspect-[16/10] shrink-0 overflow-hidden bg-gradient-to-br from-[#141432] via-[#0d0d1f] to-[#062a33]">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 640px) 85vw, 340px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-[#7b85ff]">
                  {post.tag}
                </span>
                <h3 className="mb-3 line-clamp-3 min-h-[4.5rem] text-lg font-bold leading-snug text-white transition-colors group-hover:text-[#7b85ff]">
                  {post.title}
                </h3>
                <p className="line-clamp-3 text-sm leading-relaxed text-gray-400">
                  {post.excerpt}
                </p>
                <span className="mt-auto flex items-center justify-between pt-5 text-sm">
                  <span className="text-gray-500">
                    {post.date} · {post.readTime}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#7b85ff]">
                    Read <ArrowRight size={15} />
                  </span>
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>
      <p className="mt-2 font-medium text-gray-400">
        <Link href="/blog" className="font-semibold text-[#7b85ff] hover:underline">
          Browse all TechCore Studio guides
        </Link>
      </p>
    </section>
  );
}
