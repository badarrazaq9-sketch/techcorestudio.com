"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, MapPin } from "lucide-react";
import Link from "next/link"; // ← ADD THIS IMPORT

const footerLinks = {
  Services: [
    { name: "Web Development", href: "/services" },
    { name: "Mobile Apps", href: "/services" },
    { name: "UI/UX Design", href: "/services" },
    { name: "Cloud Solutions", href: "/services" },
    { name: "AI Integration", href: "/services" },
    { name: "eBook Services", href: "/services/ebook-services" },
  ],
  Company: [
    { name: "About Us", href: "/about" },
    { name: "Questionnaire", href: "/questionnaire" },
  ],
  Legal: [
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Terms of Service", href: "/terms-of-service" },
    { name: "Cookie Policy", href: "/cookie-policy" },
    { name: "Licenses", href: "/licenses" },
    { name: "GDPR", href: "/gdpr" },
  ],
};

const socialLinks = [
  {
    icon: <Mail size={18} />,
    href: "mailto:info@techcorestudio.com",
    label: "Email",
    color: "hover:bg-[#06b6d4]/20 hover:text-[#06b6d4]",
  },
];

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative border-t border-white/[0.06] pt-6 pb-6 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(93,103,242,0.06),transparent_50%)]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10  ">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mb-2">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-4 self-start"
          >
            <Link href="/" className="block mb-4">
              <div className="relative w-44 h-44">
                <img
                  src="/techcore-studio-logo.png"
                  alt="TechCore Studio"
                  className="w-full h-full object-contain"
                />
              </div>
            
            </Link>
            <p className="text-gray-400 mb-1 leading-relaxed text-sm">
              Premium software house with offices in London, UK and South Carolina,
              USA.
            </p>
            <p className="text-gray-500 mb-3 leading-relaxed text-sm">
              Crafting digital excellence through innovative design and
              cutting-edge technology.
            </p>

            <div className="flex items-center gap-2 mb-4">
              <MapPin size={14} className="text-[#5d67f2]" />
              <span className="text-sm text-gray-400">
                London, UK • South Carolina, USA
              </span>
            </div>
          </motion.div>

          {/* Links Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
            {Object.entries(footerLinks).map(([category, links], idx) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
              >
                <h4 className="text-white font-semibold mb-5 text-sm tracking-wide">
                  {category}
                </h4>
                <ul className="space-y-3.5">
                  {links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-gray-500 hover:text-[#5d67f2] transition-colors duration-300 text-sm flex items-center gap-1 group"
                      >
                        <span className="w-0 group-hover:w-2 h-px bg-[#5d67f2] transition-all duration-300" />
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/[0.06] pt-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <p className="text-gray-600 text-sm">
              © 2026 TechCore Studio. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-xs text-gray-600">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                All systems operational
              </span>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                whileHover={{ y: -3, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`w-10 h-10 rounded-full bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-gray-500 ${social.color} transition-all duration-300`}
                aria-label={social.label}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}