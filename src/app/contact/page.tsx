"use client";

import React from "react";
import Head from "next/head";
import AnimatedBackground from "@/components/background/AnimatedBackground";
import Navbar from "@/components/layout/Navbar";
import ContactHero from "@/components/sections/ContactHero";
import ContactInfo from "@/components/sections/ContactInfo";
// import ContactForm from "@/components/sections/ContactForm";
import ContactCTA from "@/components/sections/ContactCTA";
import Footer from "@/components/layout/Footer";
import ContactSection from "@/components/sections/ContactSection";
import RelatedLinks from "@/components/sections/RelatedLinks";
import AboutSection from "@/components/sections/AboutSection";
const contactSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": "https://techcorestudio.com/contact#webpage",
      url: "https://techcorestudio.com/contact",
      name: "Contact Us | TechCore Studio - Software House for USA, UK and Canada",
      isPartOf: {
        "@id": "https://techcorestudio.com#website"
      },
      about: {
        "@id": "https://techcorestudio.com#organization"
      },
      description: "Get in touch with TechCore Studio. Let's discuss your next project.",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://techcorestudio.com/og-contact.jpg"
      },
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://techcorestudio.com"
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Contact Us",
            item: "https://techcorestudio.com/contact"
          }
        ]
      }
    },
    {
      "@type": "Organization",
      "@id": "https://techcorestudio.com#organization",
      name: "TechCore Studio",
      alternateName: "TechCore Studio - Software House for USA, UK and Canada",
      url: "https://techcorestudio.com",
      logo: {
        "@type": "ImageObject",
        url: "https://techcorestudio.com/techcore-studio-logo.png",
        width: 512,
        height: 512
      },
      description: "Premium software house serving clients in the USA, UK and Canada delivering enterprise-grade digital solutions.",
      foundingDate: "2014",
      address: {
        "@type": "PostalAddress",
        streetAddress: "82a James Carter Road",
        addressLocality: "Mildenhall",
        addressRegion: "Suffolk",
        postalCode: "IP28 7DE",
        addressCountry: "GB"
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+44-7828-704078",
          contactType: "customer service",
          availableLanguage: ["English"],
          areaServed: ["GB", "US"]
        }
      ],
      sameAs: [
        "https://www.linkedin.com/company/techcorestudio",
        "https://twitter.com/techcorestudio",
        "https://github.com/techcorestudio"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://techcorestudio.com#website",
      url: "https://techcorestudio.com",
      name: "TechCore Studio",
      publisher: {
        "@id": "https://techcorestudio.com#organization"
      }
    }
  ]
};

export default function ContactPage() {
  return (
    <div className="min-h-screen text-white selection:bg-[#5d67f2]/30 bg-[#08080e]">
      <Head>
        <title>Contact Us | TechCore Studio - Software House for USA, UK and Canada</title>
        <meta name="description" content="Get in touch with TechCore Studio. Offices in London and South Carolina. Let's discuss your next project." />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
        />
      </Head>

      <AnimatedBackground />
      <Navbar />
      <ContactHero />
      <ContactInfo />
       <ContactCTA />
       <AboutSection />
      <RelatedLinks
        title="Before You Write"
        links={[
          { href: "/services", label: "All Services" },
          { href: "/pricing", label: "Pricing" },
          { href: "/portfolio", label: "Portfolio" },
          { href: "/blog", label: "All Guides" },
          { href: "/questionnaire", label: "Project Questionnaire" },
        ]}
      />
          <ContactSection />
      <Footer />
    </div>
  );
}