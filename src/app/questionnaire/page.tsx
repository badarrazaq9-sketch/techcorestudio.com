'use client';

// TechCore Studio service questionnaire.
// One form for every service: pick a service (or arrive with
// ?service=<slug> preselected, e.g. /questionnaire?service=ai-chatbot),
// answer that service's questions plus the common ones, and the
// submission goes through the existing contact/lead API (/api/contact),
// so it lands in Supabase contact_messages and the leads dashboard
// exactly like a contact-form lead. Service + every answer are sent as
// a clearly labelled message. Honeypot + rate protection are the
// existing pattern (company_website honeypot here, guardPublicApi +
// honeypotResponse in the API route).

import { useEffect, useState } from 'react';
import Head from 'next/head';
import {
  CheckCircle,
  User,
  Mail,
  Phone,
  Building2,
  Briefcase,
  MessageSquare,
  Send,
  Link2,
  Wallet,
  Clock,
  Megaphone,
} from 'lucide-react';

import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';
import { collectSourceInfo } from '@/lib/source-tracking';

type Question = { id: string; label: string; placeholder: string };
type Service = { slug: string; label: string; questions: Question[] };

const q = (id: string, label: string, placeholder: string): Question => ({
  id,
  label,
  placeholder,
});

export const SERVICES: Service[] = [
  {
    slug: 'website',
    label: 'Website / Web App',
    questions: [
      q('demands', 'What do you need the website or web app to do?', 'Main goal: generate leads, sell products, bookings, showcase work...'),
      q('current', 'Do you have an existing website? Share the URL and what is not working.', 'Current website URL, or "starting from scratch"'),
      q('pages', 'Which pages or features do you need?', 'e.g. Home, Services, Pricing, Blog, Contact, login, dashboard...'),
      q('reference', 'Any reference websites you like, or competitors we should look at?', 'Paste links and say what you like about each'),
      q('integrations', 'Any integrations needed (payments, CRM, booking, chat, analytics)? Do you already have a domain, hosting and logo?', 'e.g. Stripe, PayPal, HubSpot... Domain/hosting/logo: yes or no'),
    ],
  },
  {
    slug: 'mobile-app',
    label: 'Mobile App',
    questions: [
      q('demands', 'What should the app do, and who will use it?', 'Core idea, target users, main screens...'),
      q('platform', 'Which platforms: iOS, Android, or both?', 'iOS / Android / both, and any tablet support'),
      q('current', 'Do you have an existing app, website or system it must connect to?', 'Current app/website URL or backend, or "starting from scratch"'),
      q('reference', 'Any reference apps you like, or competitors?', 'App names or store links, and what you like about them'),
      q('integrations', 'Any integrations needed (payments, maps, push notifications, login, APIs)?', 'List the services the app must connect to'),
    ],
  },
  {
    slug: 'custom-software',
    label: 'Custom Software',
    questions: [
      q('demands', 'What problem should this software solve for your business?', 'The process or pain point today, in your own words'),
      q('users', 'Who will use it, and how many users roughly?', 'Roles (admin, staff, customers) and approximate numbers'),
      q('current', 'What do you use today (spreadsheets, another tool, manual process)?', 'Current system and what is not working with it'),
      q('reference', 'Any reference software or example of how you want it to work?', 'Links or product names, and what to copy or avoid'),
      q('integrations', 'Which existing tools must it integrate with?', 'e.g. accounting, CRM, email, payment, internal APIs...'),
    ],
  },
  {
    slug: 'saas',
    label: 'SaaS Development',
    questions: [
      q('demands', 'What is the SaaS product, and who pays for it?', 'Product idea, target customers, pricing model you have in mind'),
      q('features', 'What are the must-have features for launch?', 'Core features, user roles, admin panel needs...'),
      q('current', 'Do you have anything already (prototype, designs, existing code, waitlist)?', 'What exists today, with links if any'),
      q('reference', 'Any reference SaaS products or competitors?', 'Links, and what you like or want to do differently'),
      q('integrations', 'Any integrations needed (subscription billing, email, APIs, single sign-on)?', 'e.g. Stripe subscriptions, SendGrid, public API...'),
    ],
  },
  {
    slug: 'mvp',
    label: 'MVP Development',
    questions: [
      q('demands', 'What is the idea, and what do you want to prove with the MVP?', 'The one core problem and who it is for'),
      q('scope', 'What is the smallest version that would be useful?', 'Must-have features only; what can wait for later'),
      q('current', 'Do you have designs, a prototype, or an audience already?', 'Figma links, landing page, waitlist, existing users...'),
      q('reference', 'Any reference products that show the idea well?', 'Links, and the part you want to match'),
      q('goal', 'What happens after the MVP (fundraising, first customers, internal use)? Any integrations needed from day one?', 'Your goal after launch, plus must-have integrations'),
    ],
  },
  {
    slug: 'ai-chatbot',
    label: 'AI Chatbot',
    questions: [
      q('demands', 'What should the chatbot do (answer questions, book, sell, support)?', 'Main job of the chatbot and where it will live (website, WhatsApp...)'),
      q('current', 'How do you handle these conversations today?', 'Current support/sales process and common questions you get'),
      q('knowledge', 'What should it learn from (website, documents, FAQs, product data)?', 'Links or describe the documents/data available'),
      q('reference', 'Any reference chatbot or example conversation you like?', 'Links or describe the tone and style you want'),
      q('integrations', 'Any integrations needed (CRM, calendar, orders, handover to a human)?', 'Tools it must connect to, and when a human should take over'),
    ],
  },
  {
    slug: 'ai-agent',
    label: 'AI Agent',
    questions: [
      q('demands', 'What tasks should the AI agent handle on its own?', 'The workflow you want it to run, step by step if you can'),
      q('current', 'How is this done today, and how much time does it take?', 'Current process, tools used, volume per day/week'),
      q('data', 'What data or systems will the agent need access to?', 'Databases, documents, inboxes, internal tools...'),
      q('reference', 'Any reference example of an agent doing something similar?', 'Links or describe the behaviour you expect'),
      q('integrations', 'Which tools must it integrate with, and where must a human approve?', 'APIs/tools to connect, plus approval or safety limits'),
    ],
  },
  {
    slug: 'ai-automation',
    label: 'AI Automation',
    questions: [
      q('demands', 'Which repetitive work do you want to automate?', 'The tasks eating your team\'s time today'),
      q('current', 'How does the process work today, step by step?', 'Current tools and manual steps'),
      q('volume', 'How often does this happen, and what does it cost you in time?', 'Times per day/week, hours spent, errors it causes'),
      q('reference', 'Any example automation you have seen that you want?', 'Links or describe the end result you expect'),
      q('integrations', 'Which tools must the automation connect?', 'e.g. Gmail, Sheets, CRM, Slack, your website...'),
    ],
  },
  {
    slug: 'aeo-geo',
    label: 'AEO / GEO (AI Search Visibility)',
    questions: [
      q('demands', 'What do you want to be found for in AI search (ChatGPT, Gemini, AI Overviews)?', 'Services, topics and questions customers ask'),
      q('current', 'Share your website. Do you know if AI tools mention you today?', 'Website URL and anything you have noticed'),
      q('audience', 'Who are your customers and where are they (country/city)?', 'Target audience and locations you serve'),
      q('reference', 'Which competitors show up in AI answers that you want to match?', 'Competitor names or websites'),
      q('goal', 'What is the goal (more enquiries, calls, sales) and do you have content we can build on?', 'Goal, plus existing blogs/pages/content available'),
    ],
  },
  {
    slug: 'seo',
    label: 'SEO',
    questions: [
      q('demands', 'What do you want SEO to achieve for the business?', 'More calls, enquiries, online sales... and for which services'),
      q('current', 'Share your website. Has any SEO been done before?', 'Website URL, previous SEO work, current traffic if known'),
      q('keywords', 'Which keywords or services matter most, and in which locations?', 'Main services, towns/cities/countries you target'),
      q('reference', 'Which competitors rank above you that you want to catch?', 'Competitor websites'),
      q('integrations', 'Do you have Google Search Console / Analytics access, and who updates the website?', 'Access available, platform (WordPress, Shopify...), content help needed'),
    ],
  },
  {
    slug: 'logo-branding',
    label: 'Logo / Branding',
    questions: [
      q('demands', 'What do you need: a logo, a full brand identity, or a refresh?', 'Logo only, logo + colours/fonts, full branding, rebrand...'),
      q('business', 'Tell us about the business and who it serves.', 'What you sell, your audience, the feeling the brand should give'),
      q('current', 'Do you have an existing logo or brand we should keep or move away from?', 'Describe it, or say "starting from scratch"'),
      q('reference', 'Any reference logos or brands whose style you like?', 'Links or brand names, and what you like about them'),
      q('usage', 'Where will it be used (website, social, print, signage, packaging)? Any colours to use or avoid?', 'Main uses, plus colour preferences'),
    ],
  },
  {
    slug: 'enterprise-software-development',
    label: 'Enterprise Software Development',
    questions: [
      q('demands', 'What system do you need, and what problem should it solve?', 'The process, users and outcome you need'),
      q('users', 'Who will use it, and how many users roughly?', 'Roles (admin, staff, clients, partners) and approximate numbers'),
      q('current', 'What do you use today, and what is not working?', 'Current tools, spreadsheets or legacy system'),
      q('integrations', 'Which existing tools must it integrate with?', 'e.g. CRM, accounting, email, payments, internal APIs...'),
      q('security', 'Any security, access-control or compliance requirements?', 'Roles, approvals, audit needs, data sensitivity...'),
    ],
  },
  {
    slug: 'custom-crm-development',
    label: 'Custom CRM Development',
    questions: [
      q('demands', 'What should the CRM manage for your team?', 'Sales pipeline, service process, bookings, follow-up...'),
      q('users', 'Who will use it, and how many users roughly?', 'Roles (admin, sales, support) and approximate numbers'),
      q('current', 'What do you use today, and where does it not fit?', 'Current CRM/spreadsheets and the gaps'),
      q('pipeline', 'What are your pipeline stages and key fields?', 'Stages, custom fields, reports you need...'),
      q('integrations', 'Which tools must it integrate with? Any data to migrate?', 'e.g. email, calendar, payments, website forms... Data source and volume'),
    ],
  },
  {
    slug: 'something-else',
    label: 'Something Else',
    questions: [
      q('demands', 'What do you need help with?', 'Describe the project or problem in your own words'),
      q('goal', 'What does a good result look like for you?', 'The outcome you are hoping for'),
      q('current', 'What do you have in place today?', 'Existing website, tools, or process'),
      q('reference', 'Any reference examples of what you want?', 'Links and what you like about them'),
      q('integrations', 'Any tools or systems it needs to work with?', 'List anything it must connect to'),
    ],
  },
];

// Accept friendly aliases in ?service= so service-page links keep working.
const SERVICE_ALIASES: Record<string, string> = {
  web: 'website',
  'web-app': 'website',
  'web-development': 'website',
  'website-development': 'website',
  ecommerce: 'website',
  'e-commerce': 'website',
  app: 'mobile-app',
  'mobile-app-development': 'mobile-app',
  software: 'custom-software',
  'custom-development': 'custom-software',
  'saas-development': 'saas',
  'mvp-development': 'mvp',
  chatbot: 'ai-chatbot',
  'ai-chatbot-development': 'ai-chatbot',
  agent: 'ai-agent',
  'ai-agent-development': 'ai-agent',
  automation: 'ai-automation',
  aeo: 'aeo-geo',
  geo: 'aeo-geo',
  'answer-engine-optimization': 'aeo-geo',
  logo: 'logo-branding',
  branding: 'logo-branding',
  'logo-design': 'logo-branding',
  '3d-logo-design': 'logo-branding',
  'mascot-logo-design': 'logo-branding',
  'ecommerce-development': 'website',
  'ebook-services': 'something-else',
  'lead-generation': 'something-else',
  'social-media-marketing': 'something-else',
  'video-editing': 'something-else',
  enterprise: 'enterprise-software-development',
  crm: 'custom-crm-development',
  other: 'something-else',
};

function resolveServiceSlug(raw: string | null): string {
  if (!raw) return '';
  const key = raw.trim().toLowerCase();
  if (SERVICES.some((s) => s.slug === key)) return key;
  return SERVICE_ALIASES[key] || '';
}

// Budget ranges follow the existing contact-form pattern, plus a smaller
// band for logo/SEO-sized work. Ranges only — no prices are promised.
const BUDGET_OPTIONS = [
  'Under £5k',
  '£5k - £15k',
  '£15k - £50k',
  '£50k - £100k',
  '£100k+',
  'Not sure yet',
];

const TIMELINE_OPTIONS = [
  'As soon as possible',
  'Within 1 month',
  '1 - 3 months',
  '3 - 6 months',
  'Flexible / not sure yet',
];

const HEAR_OPTIONS = [
  'Google',
  'ChatGPT / AI search',
  'LinkedIn',
  'Facebook',
  'Referral',
  'Other',
];

const inputClass =
  'w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white focus:border-[#5d67f2] focus:ring-2 focus:ring-[#5d67f2]/20 outline-none font-medium placeholder:text-white/30';
const selectClass =
  'w-full px-4 py-3 rounded-xl border border-white/10 bg-[#0a0a14] text-white focus:border-[#5d67f2] focus:ring-2 focus:ring-[#5d67f2]/20 outline-none font-medium';
const labelClass = 'text-sm font-bold text-white/90 flex items-center gap-2 mb-2';

function Section({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="glass rounded-2xl p-6">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
        <div className="w-10 h-10 bg-[#5d67f2]/20 rounded-xl flex items-center justify-center">
          <Icon className="w-5 h-5 text-[#5d67f2]" />
        </div>
        <h2 className="text-xl font-black text-white">{title}</h2>
      </div>
      {children}
    </div>
  );
}

export default function QuestionnairePage() {
  const [honeypot, setHoneypot] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [recordId, setRecordId] = useState<string>('');

  const [serviceSlug, setServiceSlug] = useState('');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [common, setCommon] = useState({
    name: '',
    email: '',
    phone: '',
    business: '',
    budget: '',
    timeline: '',
    hearAbout: '',
    referralName: '',
    referenceLinks: '',
    notes: '',
  });

  // ?service= preselect (read from the URL on mount so this stays a
  // plain client page with no Suspense boundary needed).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const slug = resolveServiceSlug(params.get('service'));
    if (slug) setServiceSlug(slug);
  }, []);

  const service = SERVICES.find((s) => s.slug === serviceSlug);

  const updateCommon = (k: string, v: string) =>
    setCommon((p) => ({ ...p, [k]: v }));

  const answerKey = (questionId: string) => `${serviceSlug}:${questionId}`;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!service) {
      alert('Please choose the service you need first.');
      return;
    }
    setLoading(true);
    try {
      const lines: string[] = [
        `Questionnaire submission — ${service.label}`,
        '',
        `Service: ${service.label}`,
        `Name: ${common.name}`,
        `Email: ${common.email}`,
        `Phone: ${common.phone || 'Not provided'}`,
        `Business: ${common.business || 'Not provided'}`,
        `Budget: ${common.budget || 'Not provided'}`,
        `Timeline: ${common.timeline || 'Not provided'}`,
        `How did you hear about us: ${common.hearAbout || 'Not provided'}${
          common.hearAbout === 'Referral' && common.referralName
            ? ` (referred by: ${common.referralName})`
            : ''
        }`,
        '',
        `${service.label} questions:`,
      ];
      service.questions.forEach((question, i) => {
        const value = (answers[answerKey(question.id)] || '').trim();
        lines.push(`${i + 1}. ${question.label}`);
        lines.push(value || 'Not answered');
        lines.push('');
      });
      if (common.referenceLinks.trim()) {
        lines.push('Reference links:');
        lines.push(common.referenceLinks.trim());
        lines.push('');
      }
      if (common.notes.trim()) {
        lines.push('Anything else:');
        lines.push(common.notes.trim());
      }

      // Same lead API as the contact form: saves to Supabase
      // contact_messages and shows in the leads dashboard, with the
      // service + labelled answers in the message.
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: common.name,
          email: common.email,
          company: common.business,
          budget: common.budget,
          service: service.label,
          message: lines.join('\n'),
          company_website: honeypot,
          ...collectSourceInfo(),
        }),
      });
      const data = await res.json();
      if (data.success) {
        if (data.recordId) setRecordId(String(data.recordId));
        setDone(true);
      } else {
        alert(data.error || 'Something went wrong while submitting the questionnaire.');
      }
    } catch {
      alert('Unable to submit the questionnaire. Please try again.');
    }
    setLoading(false);
  };

  if (done) {
    return (
      <>
        <Head>
          <title>Thank You - TechCore Studio</title>
          <link rel="icon" href="/favicon.ico" />
        </Head>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center px-4 pt-24 pb-8 relative z-10">
          <div className="glass rounded-3xl p-10 max-w-md w-full text-center">
            <div className="w-20 h-20 bg-[#5d67f2] rounded-full flex items-center justify-center mx-auto mb-6 glow-blue">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-black text-white mb-3">Thank You!</h2>
            <p className="text-white/60 mb-6">
              We received your questionnaire. Our team will review it and
              get back to you.
            </p>
            {recordId && (
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <p className="text-xs text-white/40 uppercase tracking-wide">
                  Reference ID
                </p>
                <p className="font-mono font-bold text-white text-lg mt-1">
                  {recordId}
                </p>
              </div>
            )}
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Head>
        <title>Project Questionnaire - TechCore Studio</title>
        <meta
          name="description"
          content="Tell TechCore Studio about your project: website, mobile app, custom software, SaaS, MVP, AI chatbot, AI agent, AI automation, AEO/GEO, SEO or branding."
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar />

      <div className="min-h-screen px-4 pt-24 pb-8 relative z-10">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-black gradient-text mb-2">
              Project Questionnaire
            </h1>
            <p className="text-white/60 font-medium">
              Choose your service and answer a few questions. The more
              detail you share, the better we can help.
            </p>
          </div>

          <form onSubmit={submit} className="space-y-6">
            <input
              type="text"
              name="company_website"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
            />

            <Section icon={Briefcase} title="What do you need?">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {SERVICES.map((s) => (
                  <button
                    key={s.slug}
                    type="button"
                    onClick={() => setServiceSlug(s.slug)}
                    className={`py-3 px-2 rounded-xl border-2 font-bold text-sm transition-all ${
                      serviceSlug === s.slug
                        ? 'border-[#5d67f2] bg-[#5d67f2] text-white shadow-lg shadow-[#5d67f2]/25'
                        : 'border-white/10 bg-white/5 text-white/70 hover:border-[#5d67f2]/50'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
              {!service && (
                <p className="text-white/50 text-sm mt-4">
                  Pick a service above and its questions will appear here.
                </p>
              )}
            </Section>

            {service && (
              <Section icon={MessageSquare} title={`${service.label} Questions`}>
                <div className="space-y-6">
                  {service.questions.map((question, i) => (
                    <div key={question.id}>
                      <label className={labelClass}>
                        {i + 1}. {question.label}
                      </label>
                      <textarea
                        rows={3}
                        placeholder={question.placeholder}
                        value={answers[answerKey(question.id)] || ''}
                        onChange={(e) =>
                          setAnswers((p) => ({
                            ...p,
                            [answerKey(question.id)]: e.target.value,
                          }))
                        }
                        required={i === 0}
                        className={`${inputClass} resize-none`}
                      />
                    </div>
                  ))}
                </div>
              </Section>
            )}

            <Section icon={User} title="Your Details">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>
                    <User className="w-4 h-4 text-[#5d67f2]" /> Your Name
                  </label>
                  <input
                    placeholder="Enter your full name"
                    value={common.name}
                    onChange={(e) => updateCommon('name', e.target.value)}
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    <Mail className="w-4 h-4 text-[#5d67f2]" /> Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={common.email}
                    onChange={(e) => updateCommon('email', e.target.value)}
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    <Phone className="w-4 h-4 text-[#5d67f2]" /> Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="Your phone number"
                    value={common.phone}
                    onChange={(e) => updateCommon('phone', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    <Building2 className="w-4 h-4 text-[#5d67f2]" /> Business Name
                  </label>
                  <input
                    placeholder="Enter your business or brand name"
                    value={common.business}
                    onChange={(e) => updateCommon('business', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>
                    <Wallet className="w-4 h-4 text-[#5d67f2]" /> Budget
                  </label>
                  <select
                    value={common.budget}
                    onChange={(e) => updateCommon('budget', e.target.value)}
                    className={selectClass}
                  >
                    <option value="">Select budget range</option>
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>
                    <Clock className="w-4 h-4 text-[#5d67f2]" /> Timeline
                  </label>
                  <select
                    value={common.timeline}
                    onChange={(e) => updateCommon('timeline', e.target.value)}
                    className={selectClass}
                  >
                    <option value="">Select timeline</option>
                    {TIMELINE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>
                    <Megaphone className="w-4 h-4 text-[#5d67f2]" /> How did you hear about us?
                  </label>
                  <select
                    value={common.hearAbout}
                    onChange={(e) => updateCommon('hearAbout', e.target.value)}
                    className={selectClass}
                  >
                    <option value="">Select an option</option>
                    {HEAR_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
                {common.hearAbout === 'Referral' && (
                  <div>
                    <label className={labelClass}>
                      <User className="w-4 h-4 text-[#5d67f2]" /> Who referred you?
                    </label>
                    <input
                      placeholder="Referral name"
                      value={common.referralName}
                      onChange={(e) => updateCommon('referralName', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                )}
              </div>
              <div className="mt-4">
                <label className={labelClass}>
                  <Link2 className="w-4 h-4 text-[#5d67f2]" /> Reference Links
                </label>
                <textarea
                  rows={3}
                  placeholder="Paste any links that help explain what you want (one per line)"
                  value={common.referenceLinks}
                  onChange={(e) => updateCommon('referenceLinks', e.target.value)}
                  className={`${inputClass} resize-none`}
                />
              </div>
              <div className="mt-4">
                <label className={labelClass}>
                  <MessageSquare className="w-4 h-4 text-[#5d67f2]" /> Anything Else?
                </label>
                <textarea
                  rows={3}
                  placeholder="Any extra notes, questions, or details..."
                  value={common.notes}
                  onChange={(e) => updateCommon('notes', e.target.value)}
                  className={`${inputClass} resize-none`}
                />
              </div>
            </Section>

            <button
              type="submit"
              disabled={loading || !service}
              className="w-full py-4 bg-[#5d67f2] hover:bg-[#4c55d6] text-white rounded-2xl font-black text-lg transition-all shadow-lg shadow-[#5d67f2]/25 disabled:opacity-50 flex items-center justify-center gap-3"
            >
              {loading ? (
                <>
                  <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-6 h-6" />
                  Submit Questionnaire
                </>
              )}
            </button>

            <p className="text-center text-white/40 text-xs font-medium pb-4">
              © 2026 TechCore Studio. All information is strictly confidential.
            </p>
          </form>
        </div>
      </div>

      <Footer />
    </>
  );
}
