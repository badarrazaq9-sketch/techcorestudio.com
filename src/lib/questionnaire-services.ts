/*
 * Service questionnaires — shared config.
 *
 * One questionnaire form with a service selector. Each service gets its
 * own set of questions; answers are stored on the questionnaire row as
 * `service` (the chosen service) and `service_details` (JSON of the
 * per-service answers). The admin panel and the Project PDF render them
 * from this same config, so labels stay consistent everywhere.
 */

export type ServiceValue =
  | "website"
  | "branding"
  | "logo"
  | "app"
  | "custom-dev"
  | "ecommerce"
  | "seo"
  | "social-media"
  | "video"
  | "lead-gen"
  | "ebook";

export type ServiceQuestion = {
  key: string;
  label: string;
  placeholder: string;
  type: "text" | "textarea" | "select";
  options?: { value: string; label: string }[];
};

export type ServiceDefinition = {
  value: ServiceValue;
  label: string;
  shortLabel: string;
  description: string;
  questions: ServiceQuestion[];
};

export const SERVICES: ServiceDefinition[] = [
  {
    value: "website",
    label: "Web Design",
    shortLabel: "Website",
    description:
      "A new website or a redesign, using the full Website Workbook below.",
    questions: [],
  },
  {
    value: "branding",
    label: "Branding",
    shortLabel: "Branding",
    description:
      "A complete brand identity — story, values, visuals and guidelines.",
    questions: [
      {
        key: "brand_story",
        label: "Tell us your brand story / mission",
        placeholder:
          "What does your business do, and why did you start it?",
        type: "textarea",
      },
      {
        key: "target_audience",
        label: "Who is your target audience?",
        placeholder:
          "e.g. Young families in Texas, small business owners...",
        type: "text",
      },
      {
        key: "brand_values",
        label: "What values should the brand express?",
        placeholder: "e.g. Trustworthy, playful, premium, friendly...",
        type: "text",
      },
      {
        key: "existing_assets",
        label: "Do you already have a logo, colors or brand guidelines?",
        placeholder: "Yes / No — and a link if you have one",
        type: "text",
      },
      {
        key: "branding_usage",
        label: "Where will the branding be used?",
        placeholder:
          "e.g. Website, social media, packaging, shop signage...",
        type: "text",
      },
    ],
  },
  {
    value: "logo",
    label: "Logo Design",
    shortLabel: "Logo",
    description:
      "A new logo — standard, 3D or mascot — or a redesign of your current one.",
    questions: [
      {
        key: "logo_type",
        label: "What kind of logo do you need?",
        placeholder: "",
        type: "select",
        options: [
          { value: "standard", label: "Standard logo" },
          { value: "3d", label: "3D logo" },
          { value: "mascot", label: "Mascot logo" },
          { value: "redesign", label: "Redesign of my current logo" },
        ],
      },
      {
        key: "logo_style",
        label: "What style do you like?",
        placeholder:
          "e.g. Modern and minimal, vintage, bold, playful...",
        type: "text",
      },
      {
        key: "existing_logo",
        label: "Do you already have a logo?",
        placeholder: "Yes / No — share a link if you have one",
        type: "text",
      },
      {
        key: "logo_usage",
        label: "Where will the logo be used?",
        placeholder:
          "e.g. Website, social media, business cards, signage...",
        type: "text",
      },
    ],
  },
  {
    value: "app",
    label: "Mobile App Development",
    shortLabel: "App",
    description:
      "A mobile app for your customers — iOS, Android or both.",
    questions: [
      {
        key: "app_platforms",
        label: "Which platforms should the app run on?",
        placeholder: "",
        type: "select",
        options: [
          { value: "ios", label: "iOS (iPhone / iPad)" },
          { value: "android", label: "Android" },
          { value: "both", label: "Both iOS and Android" },
          { value: "not-sure", label: "Not sure yet" },
        ],
      },
      {
        key: "app_purpose",
        label: "What should the app do?",
        placeholder:
          "e.g. Let customers book, order, pay, or follow their progress...",
        type: "textarea",
      },
      {
        key: "key_features",
        label: "What are the must-have features?",
        placeholder:
          "e.g. Login, payments, bookings, push notifications, chat...",
        type: "textarea",
      },
      {
        key: "existing_app",
        label: "Do you already have an app or a website?",
        placeholder: "Yes / No — share a link if you have one",
        type: "text",
      },
      {
        key: "app_users",
        label: "Who will use the app?",
        placeholder: "e.g. My customers, my staff, the public...",
        type: "text",
      },
    ],
  },
  {
    value: "custom-dev",
    label: "Custom Software Development",
    shortLabel: "Custom Dev",
    description:
      "Software built around your process — dashboards, portals, CRMs, automations.",
    questions: [
      {
        key: "software_type",
        label: "What kind of software do you need?",
        placeholder:
          "e.g. CRM, dashboard, customer portal, internal tool, automation...",
        type: "text",
      },
      {
        key: "main_users",
        label: "Who will use it?",
        placeholder: "e.g. My team of 5, my customers, the public...",
        type: "text",
      },
      {
        key: "integrations",
        label: "What tools should it connect to?",
        placeholder:
          "e.g. Stripe, QuickBooks, Google Sheets, my current website...",
        type: "text",
      },
      {
        key: "timeline",
        label: "When do you need it live?",
        placeholder: "e.g. Within a month, 2–3 months, no rush...",
        type: "text",
      },
    ],
  },
  {
    value: "ecommerce",
    label: "E-commerce Development",
    shortLabel: "E-commerce",
    description:
      "An online store that sells your products and takes payments.",
    questions: [
      {
        key: "product_types",
        label: "What will you sell?",
        placeholder: "e.g. Clothing, handmade goods, digital products...",
        type: "text",
      },
      {
        key: "product_count",
        label: "Roughly how many products?",
        placeholder: "e.g. Under 20, 50–100, hundreds...",
        type: "text",
      },
      {
        key: "platform_preference",
        label: "Do you have a platform in mind?",
        placeholder: "e.g. Shopify, WooCommerce, custom — or no preference",
        type: "text",
      },
      {
        key: "shipping",
        label: "How will orders be shipped?",
        placeholder: "e.g. US shipping, local delivery, digital delivery...",
        type: "text",
      },
    ],
  },
  {
    value: "seo",
    label: "SEO",
    shortLabel: "SEO",
    description:
      "Get found on Google — more traffic from people searching for what you do.",
    questions: [
      {
        key: "seo_goals",
        label: "What do you want SEO to achieve?",
        placeholder:
          "e.g. More calls, more online sales, rank in my city...",
        type: "textarea",
      },
      {
        key: "target_keywords",
        label: "What should people search to find you?",
        placeholder: "e.g. plumber in Dallas, kids toys online...",
        type: "text",
      },
      {
        key: "current_traffic",
        label: "Roughly how many visitors does your site get per month?",
        placeholder: "e.g. Under 100, a few hundred, thousands, not sure...",
        type: "text",
      },
    ],
  },
  {
    value: "social-media",
    label: "Social Media Marketing",
    shortLabel: "Social Media",
    description:
      "Content and ads on Facebook, Instagram and more that bring in customers.",
    questions: [
      {
        key: "sm_platforms",
        label: "Which platforms matter to you?",
        placeholder: "e.g. Facebook, Instagram, TikTok, LinkedIn...",
        type: "text",
      },
      {
        key: "sm_goals",
        label: "What should social media achieve?",
        placeholder:
          "e.g. More followers, more enquiries, more sales...",
        type: "textarea",
      },
      {
        key: "content_help",
        label: "Do you need content created (posts, photos, videos)?",
        placeholder: "Yes / No / Partly — tell us what you have",
        type: "text",
      },
    ],
  },
  {
    value: "video",
    label: "Video Editing",
    shortLabel: "Video",
    description:
      "Short-form ads, reels and product videos that get watched.",
    questions: [
      {
        key: "video_type",
        label: "What kind of video do you need?",
        placeholder: "e.g. Ad, reel, YouTube video, product demo...",
        type: "text",
      },
      {
        key: "video_length",
        label: "How long should it be?",
        placeholder: "e.g. Under 30 seconds, 1–2 minutes...",
        type: "text",
      },
      {
        key: "video_purpose",
        label: "What should the video make people do?",
        placeholder: "e.g. Visit my site, call me, buy the product...",
        type: "text",
      },
    ],
  },
  {
    value: "lead-gen",
    label: "Lead Generation",
    shortLabel: "Lead Gen",
    description:
      "Ready-to-buy customers delivered through ads and organic methods.",
    questions: [
      {
        key: "lg_audience",
        label: "Who is your ideal customer?",
        placeholder: "e.g. Homeowners in Chicago, parents of toddlers...",
        type: "text",
      },
      {
        key: "lg_channels",
        label: "Which channels interest you?",
        placeholder: "e.g. Meta ads, Google ads, organic, not sure...",
        type: "text",
      },
      {
        key: "monthly_budget",
        label: "What monthly budget do you have in mind?",
        placeholder: "e.g. $500, $1,000–2,000, not sure yet...",
        type: "text",
      },
    ],
  },
  {
    value: "ebook",
    label: "eBook Services",
    shortLabel: "eBook",
    description:
      "Cover design, formatting, publishing and marketing for your book.",
    questions: [
      {
        key: "book_type",
        label: "What kind of book is it?",
        placeholder:
          "e.g. Fiction novel, non-fiction guide, children's book...",
        type: "text",
      },
      {
        key: "manuscript_status",
        label: "Where is your manuscript?",
        placeholder: "",
        type: "select",
        options: [
          { value: "finished", label: "Finished draft" },
          { value: "in-progress", label: "Still writing it" },
          { value: "idea", label: "Just an idea so far" },
        ],
      },
      {
        key: "ebook_needs",
        label: "What do you need help with?",
        placeholder:
          "e.g. Cover design, formatting, publishing, marketing...",
        type: "text",
      },
    ],
  },
];

export function getService(
  value?: string | null
): ServiceDefinition {
  return (
    SERVICES.find((s) => s.value === value) ||
    SERVICES[0]
  );
}

export function serviceLabel(
  value?: string | null
): string {
  return getService(value).label;
}

/*
 * Parse the `service_details` column (JSON string) into
 * [label, value] pairs for display. Returns [] for old rows
 * (no service_details) or malformed data — never throws.
 */
export function parseServiceDetails(
  service: string | undefined | null,
  serviceDetails: string | undefined | null
): { label: string; value: string }[] {
  if (!serviceDetails) return [];

  try {
    const parsed: Record<string, unknown> = JSON.parse(
      serviceDetails
    );

    const definition = getService(service);

    return definition.questions
      .filter(
        (q) =>
          parsed[q.key] !== undefined &&
          parsed[q.key] !== null &&
          String(parsed[q.key]).trim() !== ""
      )
      .map((q) => ({
        label: q.label,
        value: String(parsed[q.key]),
      }));
  } catch {
    return [];
  }
}
