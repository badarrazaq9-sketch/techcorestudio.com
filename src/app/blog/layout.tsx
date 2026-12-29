import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

/**
 * Shared blog shell: every blog page (index + all articles) gets the same
 * navbar as the homepage at the top and the same footer last, exactly once,
 * from here. Individual blog pages must NOT add their own Navbar or Footer.
 * New blogs only write the article plus <BlogArticleTop slug="..." /> above
 * the body and <BlogArticleEnd slug="..." /> below it (hero photo, key
 * takeaways, related services/guides, CTA and internal links).
 */
export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
