import Link from "next/link";
import type { InternalLink } from "@/lib/internal-links";

// Same pill style as the Related Services row on service pages, so related
// internal links look identical wherever they appear.
export default function RelatedLinks({
  title,
  links,
}: {
  title: string;
  links: InternalLink[];
}) {
  if (!links.length) return null;
  return (
    <section className="relative py-12 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-6">{title}</h2>
        <nav aria-label={title} className="flex flex-wrap gap-3 justify-center">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-5 py-2.5 rounded-full border border-white/20 text-sm font-semibold hover:bg-white/5 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
