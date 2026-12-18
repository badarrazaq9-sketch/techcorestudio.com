// app/sitemap.ts
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://techcorestudio.com";

  // lastModified is a fixed date per route: the date that route's content
  // last changed (2026-11-13 = this SEO rebuild for the service and pricing
  // pages). It must not be new Date(): that changed every day with no
  // content change at all.
  const routes: { path: string; lastModified: string; changeFrequency: "daily" | "weekly" | "monthly"; priority: number }[] = [
    { path: "", lastModified: "2026-10-06", changeFrequency: "daily", priority: 1.0 },
    { path: "/about", lastModified: "2026-06-02", changeFrequency: "monthly", priority: 0.7 },
    { path: "/services", lastModified: "2026-11-13", changeFrequency: "weekly", priority: 0.9 },
    { path: "/blog", lastModified: "2026-12-17", changeFrequency: "weekly", priority: 0.8 },
    { path: "/blog/how-much-does-it-cost-to-build-a-marketplace-app-2026", lastModified: "2026-12-18", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/how-much-does-it-cost-to-build-an-on-demand-app-2026", lastModified: "2026-12-18", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/how-much-does-it-cost-to-build-a-saas-product-2026", lastModified: "2026-12-17", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/ai-voice-agent-development-cost-2026", lastModified: "2026-12-17", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/ai-chatbot-development-cost-2026", lastModified: "2026-12-16", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/ai-agent-development-cost-2026", lastModified: "2026-12-16", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/how-much-does-it-cost-to-hire-an-ai-developer-2026", lastModified: "2026-12-15", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/how-much-does-ai-automation-cost-2026", lastModified: "2026-12-15", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/how-much-does-it-cost-to-build-a-fintech-app-2026", lastModified: "2026-12-14", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/how-much-does-it-cost-to-build-an-education-app-2026", lastModified: "2026-12-14", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/how-much-does-it-cost-to-build-a-travel-app-2026", lastModified: "2026-12-14", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/how-much-does-it-cost-to-build-a-social-media-app-2026", lastModified: "2026-12-14", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/dune-part-three-lessons-for-app-development", lastModified: "2026-12-14", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/how-much-does-it-cost-to-build-a-real-estate-app-2026", lastModified: "2026-12-14", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/how-much-does-it-cost-to-build-an-ecommerce-app-2026", lastModified: "2026-12-14", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/how-much-does-it-cost-to-build-a-healthcare-app-2026", lastModified: "2026-12-14", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/how-much-does-it-cost-to-build-a-dating-app-2026", lastModified: "2026-12-11", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/app-development-trends-2027", lastModified: "2026-12-11", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/how-much-does-it-cost-to-build-a-fitness-app-2026", lastModified: "2026-12-11", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/mobile-app-security-best-practices-2026", lastModified: "2026-12-11", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/grand-theft-auto-vi-lessons-for-app-development", lastModified: "2026-12-11", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/how-much-does-it-cost-to-build-a-booking-app-2026", lastModified: "2026-12-11", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/how-much-does-it-cost-to-build-a-food-delivery-app-2026", lastModified: "2026-12-11", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/progressive-web-app-vs-native-app-2026", lastModified: "2026-12-11", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/ai-automation-for-small-business", lastModified: "2026-12-10", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/how-to-build-an-ai-chatbot-for-your-business", lastModified: "2026-12-10", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/react-native-vs-flutter-2026", lastModified: "2026-12-10", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/how-much-does-it-cost-to-hire-an-app-developer-2026", lastModified: "2026-12-10", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/how-much-does-it-cost-to-build-an-mvp-2026", lastModified: "2026-12-10", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/how-much-does-it-cost-to-maintain-an-app-2026", lastModified: "2026-12-10", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/how-long-does-it-take-to-build-an-app-2026", lastModified: "2026-12-10", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/custom-crm-development-cost-2026", lastModified: "2026-12-10", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/ai-agent-development", lastModified: "2026-12-07", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/custom-saas-development", lastModified: "2026-12-07", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/bespoke-software-development-uk", lastModified: "2026-12-07", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/how-much-does-it-cost-to-build-an-app-2026", lastModified: "2026-12-09", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/custom-software-development-cost-2026", lastModified: "2026-12-09", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/app-developers-uk", lastModified: "2026-12-07", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/mobile-app-development-trends-2026", lastModified: "2026-12-08", changeFrequency: "monthly", priority: 0.7 },
    { path: "/services/ebook-services", lastModified: "2026-11-13", changeFrequency: "monthly", priority: 0.8 },
    { path: "/services/logo-design", lastModified: "2026-11-13", changeFrequency: "monthly", priority: 0.8 },
    { path: "/services/3d-logo-design", lastModified: "2026-11-13", changeFrequency: "monthly", priority: 0.8 },
    { path: "/services/mascot-logo-design", lastModified: "2026-11-13", changeFrequency: "monthly", priority: 0.8 },
    { path: "/services/branding", lastModified: "2026-11-13", changeFrequency: "monthly", priority: 0.8 },
    { path: "/services/ecommerce-development", lastModified: "2026-11-13", changeFrequency: "monthly", priority: 0.8 },
    { path: "/services/mobile-app-development", lastModified: "2026-11-13", changeFrequency: "monthly", priority: 0.8 },
    { path: "/services/custom-development", lastModified: "2026-11-13", changeFrequency: "monthly", priority: 0.8 },
    { path: "/services/social-media-marketing", lastModified: "2026-11-13", changeFrequency: "monthly", priority: 0.8 },
    { path: "/services/lead-generation", lastModified: "2026-11-13", changeFrequency: "monthly", priority: 0.8 },
    { path: "/services/seo", lastModified: "2026-11-13", changeFrequency: "monthly", priority: 0.8 },
    { path: "/services/video-editing", lastModified: "2026-11-13", changeFrequency: "monthly", priority: 0.8 },
    { path: "/pricing", lastModified: "2026-11-13", changeFrequency: "weekly", priority: 0.9 },
    { path: "/portfolio", lastModified: "2026-06-02", changeFrequency: "monthly", priority: 0.7 },
    { path: "/contact", lastModified: "2026-07-18", changeFrequency: "monthly", priority: 0.7 },
    { path: "/privacy-policy", lastModified: "2026-07-18", changeFrequency: "monthly", priority: 0.3 },
    { path: "/terms-of-service", lastModified: "2026-07-18", changeFrequency: "monthly", priority: 0.3 },
    { path: "/cookie-policy", lastModified: "2026-10-06", changeFrequency: "monthly", priority: 0.3 },
    { path: "/gdpr", lastModified: "2026-10-06", changeFrequency: "monthly", priority: 0.3 },
    { path: "/licenses", lastModified: "2026-06-02", changeFrequency: "monthly", priority: 0.3 },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: route.lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
