import type { Metadata } from "next";
import ServiceDetailTemplate, { ServiceDetailData } from "@/components/sections/ServiceDetailTemplate";
import ServiceJsonLd from "@/components/sections/ServiceJsonLd";

export const metadata: Metadata = {
  title: "MVP Development Company UK | Build Your First Product Version",
  description: "MVP development for USA, UK and Canada founders. We scope, design and build the smallest useful version of your app or platform so real users can test it before you invest further.",
  alternates: { canonical: "https://techcorestudio.com/services/mvp-development" },
  openGraph: {
    title: "MVP Development Company UK | Build Your First Product Version",
    description: "MVP development for USA, UK and Canada founders. We scope, design and build the smallest useful version of your app or platform so real users can test it before you invest further.",
    url: "https://techcorestudio.com/services/mvp-development",
    siteName: "TechCore Studio",
    type: "website",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "MVP Development Company UK | Build Your First Product Version",
    description: "MVP development for USA, UK and Canada founders. We scope, design and build the smallest useful version of your app or platform so real users can test it before you invest further.",
  },
};

const data: ServiceDetailData = {
  slug: "mvp-development",
  badge: "MVP DEVELOPMENT",
  heroTitle: "Launch The Smallest Version",
  heroHighlight: "Users Will Pay For",
  heroSub:
    "You do not need every feature on day one. You need the core job done well, in front of real users, so you learn what they actually want before spending on the rest. We help USA, UK and Canada founders scope, design and build that first version, then grow it from real feedback.",
  metaTitle: "MVP Development Company UK | Build Your First Product Version",
  metaDescription:
    "MVP development for USA, UK and Canada founders. We scope, design and build the smallest useful version of your app or platform so real users can test it before you invest further.",
  serviceType: "MVP Development",
  deliverablesTitle: "What Your MVP Includes",
  packages: [
    {
      name: "MVP Scope And Prototype",
      price: "Custom quote",
      description: "For founders who need the idea sharpened before building anything.",
      features: [
        "Core user journey mapped end to end",
        "Feature list split into now, next and later",
        "Clickable prototype you can show users",
        "Technical plan and honest build estimate",
        "Clear next step with no obligation to build",
      ],
    },
    {
      name: "MVP Build",
      price: "Custom quote",
      popular: true,
      description: "Best choice for launching a working first version to real users.",
      features: [
        "Everything in MVP Scope And Prototype",
        "Web app, mobile app or both, as agreed",
        "User accounts, core screens and database",
        "Payments or bookings if your model needs them",
        "Admin view so you can run the product",
        "Launch support and user feedback setup",
      ],
    },
    {
      name: "MVP To Product",
      price: "Custom quote",
      description: "For founders who already have users and need the product to grow up.",
      features: [
        "Everything in MVP Build",
        "New features prioritised from real usage",
        "Performance, security and reliability work",
        "Integrations with the tools your users expect",
        "Roadmap planning with regular releases",
        "Ongoing support as the product grows",
      ],
    },
  ],
  deliverables: [
    "A clear scope that protects your budget from feature creep",
    "Design your first users can understand without training",
    "Working software, not slides about software",
    "User accounts and an admin view from the start",
    "Analytics basics so you see what users really do",
    "A launch checklist for your first real users",
    "Full source code and ownership of your product",
    "A next step roadmap based on feedback, not guesses",
  ],
  steps: [
    { n: "1", title: "Sharpen The Idea", text: "We agree who the product is for, the one core job it must do, and what can wait until users ask for it." },
    { n: "2", title: "Design The Core Journey", text: "We design the main screens and flow so you can see and test the product before heavy building starts." },
    { n: "3", title: "Build In Small Releases", text: "We build the core version in stages you can try, so there are no big surprises at the end." },
    { n: "4", title: "Launch and Learn", text: "Your first users get a working product, and we help you read their feedback and decide what to build next." },
  ],
  faqs: [
    { q: "What exactly is an MVP?", a: "A minimum viable product is the smallest version of your idea that real users can use and pay for. It does the core job well and leaves secondary features for later, once you know users want them." },
    { q: "How long does MVP development take?", a: "It depends on the core journey and integrations. After the scoping step we give you a clear timeline for the agreed scope before you commit to the build." },
    { q: "Should my MVP be a web app or a mobile app?", a: "It depends on where your users are and what the product must do. We advise honestly during scoping, including when a web app first saves you money." },
    { q: "Who owns the code and the product?", a: "You do. The source code and product are yours, so you are never locked in if you later grow your own team." },
    { q: "How much does MVP development cost?", a: "It depends on scope, platforms and integrations. Contact us for a clear custom quote, starting with scoping if you want the numbers before committing to a build." },
  ],
};

export default function MvpDevelopmentPage() {
  return (
    <>
      <ServiceDetailTemplate data={data} />
      <ServiceJsonLd slug={data.slug} metaTitle={data.metaTitle} metaDescription={data.metaDescription} serviceType={data.serviceType} faqs={data.faqs} />
    </>
  );
}
