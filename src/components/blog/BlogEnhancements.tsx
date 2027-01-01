"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarDays, Clock, ListOrdered, UserRound } from "lucide-react";

// Blog presentation meta + table of contents (2027-01-01, adapted from the
// DezignLoop blog upgrade to the TechCore dark navy/violet/cyan theme).
// Reads the article's own h2 headings from the DOM, so every existing post
// gets a contents list without editing article text.
export default function BlogEnhancements({
  date,
  readTime,
}: {
  date?: string;
  readTime?: string;
}) {
  const [toc, setToc] = useState<{ id: string; text: string }[]>([]);
  const [minutes, setMinutes] = useState<number | null>(null);
  useEffect(() => {
    const article = document.querySelector(".blog-article");
    if (!article) return;
    const words = (article.textContent || "").trim().split(/\s+/).length;
    setMinutes(Math.max(1, Math.round(words / 200)));
    const heads = Array.from(article.querySelectorAll(":scope > h2"));
    const items = heads.map((h, i) => {
      const id = `section-${i + 1}`;
      (h as HTMLElement).id = id;
      (h as HTMLElement).style.scrollMarginTop = "9rem";
      return { id, text: h.textContent || "" };
    });
    setToc(items.slice(0, 12));
  }, []);
  return (
    <div className="mb-12">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-white/10 py-4 text-sm font-semibold text-gray-400">
        <span className="inline-flex items-center gap-2">
          <UserRound size={16} className="text-[#06b6d4]" /> TechCore Studio Team
        </span>
        {date && (
          <span className="inline-flex items-center gap-2">
            <CalendarDays size={16} className="text-[#06b6d4]" /> {date}
          </span>
        )}
        {(minutes || readTime) && (
          <span className="inline-flex items-center gap-2">
            <Clock size={16} className="text-[#06b6d4]" />{" "}
            {minutes ? `${minutes} min read` : readTime}
          </span>
        )}
        <Link href="/services" className="text-[#7b85ff] hover:underline">
          Our services
        </Link>
      </div>
      {toc.length > 2 && (
        <nav
          aria-label="Table of contents"
          className="mt-8 rounded-3xl border border-[#5d67f2]/30 bg-gradient-to-br from-[#5d67f2]/10 via-white/[0.03] to-[#06b6d4]/10 p-6 md:p-8"
        >
          <p className="mb-4 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-white">
            <ListOrdered size={18} className="text-[#06b6d4]" /> In this guide
          </p>
          <ol className="grid gap-2.5 sm:grid-cols-2">
            {toc.map((item, i) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="font-medium text-gray-300 hover:text-[#7b85ff]"
                >
                  <span className="mr-2 font-bold text-[#06b6d4]">{i + 1}.</span>
                  {item.text}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}
    </div>
  );
}
